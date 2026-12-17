# Plan: Add-on storage +50 GB dan penegakan kuota storage Aivory Mail

Dokumen handoff untuk agent yang akan mengerjakan. Ditulis 17 Des 2026 dari pembacaan kode di keempat repo dan kondisi VPS hari itu. Path, nama fungsi, dan nomor baris bisa sudah bergeser: **cek ulang sebelum mengubah.**

---

## 0. Ringkasan

Tujuannya:
1. Pelanggan bisa **membeli add-on storage +50 GB ($12/tahun) secara terpisah**, lewat halaman checkout yang sama dengan add-on mailbox.
2. **Kuota storage benar-benar ditegakkan** di AVRY-Mail: pemakaian diukur per akun, ditampilkan ke pelanggan, dan dibatasi kalau penuh.

Keputusan bisnis yang sudah final (jangan diubah tanpa tanya owner):

| Hal | Keputusan |
|---|---|
| Kuota dasar | **2 GB per mailbox, pooled per akun** (satu kolam dipakai bareng semua mailbox di akun itu). Paket 5/10/15 mailbox = 10/20/30 GB. Mailbox tambahan (`mail_extra_*`) masing-masing menambah 2 GB. |
| Add-on | **`mail_storage_50`: +50 GB, $12/tahun.** Bisa dibeli berkali-kali dan ditumpuk. |
| Harga di landing | Dolar. Payments menagih Rupiah = USD × kurs live × 1,02 (`FX_MARGIN_PERCENT=2.0`). Jangan tampilkan fee sebagai baris terpisah. |
| Penyimpanan | Keputusan jangka panjang: blob di Cloudflare R2. **Hari ini prod masih `STORAGE_BACKEND=local`** (sekitar 384 MB di `/app/data/mail-storage`). Migrasi ke R2 **bukan** bagian dari plan ini, dan kuota harus jalan di backend mana pun. |
| Enkripsi | Email di-seal (zero-access PGP), jadi nggak ada dedup lampiran antar user. Hitung byte yang benar-benar disimpan. |

Sudah live (jangan dikerjakan ulang):
- Landing menampilkan "N GB pooled storage · 2 GB per mailbox" dan kalkulator "+50 GB Storage" (PR AVRY-Mail-landing #27). **Kalkulatornya belum terhubung ke checkout.**
- Tampilan checkout add-on ("Plan Add-on", "+5 Seats") sudah live (commit `5f466a7`).

---

## 1. Peta sistem (bagaimana add-on mailbox bekerja hari ini)

```
Landing (aivorymail.com/checkout?product=mail_extra_5)
  └─ src/checkout/api.ts → POST {PAYMENTS}/api/v1/payments/midtrans/charge {product}
avry-payments (AVRY-V2-Main/services/avry-payments, repo Aivory-hub88/avry-payments)
  ├─ app/services/pricing.py       : harga USD dari server (FIXED_PRICES_USD, MAIL_EXTRA_MAILBOXES, PRODUCT_NAMES, is_mail_product)
  ├─ app/services/payment_gateway.py: verifikasi Midtrans → apply_entitlement() sekali per order (granted_at)
  └─ app/services/entitlements.py  : POST {avry_backend}/api/v1/entitlements/internal/grant (X-Internal-Token)
avry-backend (AVRY-V2-Main/backend/avry-backend, submodule Aivory-hub88/avry-backend)
  ├─ app/routes/entitlements.py    : MAIL_PRODUCTS, MAIL_EXTRA_MAILBOXES, tabel billing.mail_entitlements,
  │                                   _grant_mail() → hitung max_mailboxes = 15 + extra → mail_sync.put_account()
  └─ app/services/mail_sync.py     : PUT {mail}/v1/internal/accounts/{user_id} {owner_email, max_mailboxes, status, expires_at}
AVRY-Mail (repo Aivory-hub88/AVRY-Mail, Rust/axum, VPS /home/ubuntu/AVRY-Mail)
  ├─ src/api/accounts.rs::internal_upsert  → mail/accounts.rs::upsert_account_patch → tabel mail_accounts
  ├─ mail_accounts(id, external_ref=user_id, owner_email, max_mailboxes, status, expires_at)
  └─ mailboxes.account_id / domains.account_id → akun (NULL = mailbox lama/operator, tanpa akun)
```

Link pembelian add-on yang sudah ada:
- Webmail `web/components/TeamSettings.tsx` (baris ~22–24, ~226) → `https://aivorymail.com/checkout?product=${pack.id}`
- Webmail admin `web/app/admin/page.tsx` (~745, ~886)
- Dashboard `Aivory V2/frontend/avry-user-dashboard/lib/tiers.ts` (~102–113). **Catatan:** di file ini `mail_extra_10` masih berharga 10, padahal payments menagih 9. Betulkan sekalian.

Checkout landing untuk produk non-dasar otomatis masuk mode "Manage My Plan" (sign-in), lihat `initialAuthModeFromUrl()` di `src/components/checkout/CheckoutPage.tsx` (~53–58). Produk storage akan ikut alur ini tanpa kode baru.

---

## 2. Cara AVRY-Mail menyimpan email (penting untuk mengukur pemakaian)

- **Postgres adalah sumber kebenaran.** Tabel `messages` menyimpan `body_text`, `body_html`, `size_bytes`, `raw_r2_key`, dan `has_attachments`. Tabel `attachments` menyimpan `size_bytes` dan `r2_key`.
- **Object store** (`crates/aivory-mail-storage/src/object_store.rs`, `LocalStore` atau `S3Store`): raw MIME email masuk dan file lampirannya (`src/mail/inbound.rs` ~1051, ~1080).
- **Maildir mirror untuk Dovecot** (`src/mail/maildir.rs`, `/data/maildir`, sekitar 25 MB), best-effort. Ini salinan, jadi **jangan dihitung dua kali.**

Masalah yang harus dibereskan sebelum kuota bisa dipercaya:
1. **`size_bytes` cuma benar untuk email masuk** (`inbound.rs`, nilainya `raw.len()` dari MIME mentah, sudah termasuk lampiran). Semua insert lain menulis **0**:
   - `src/mail/outbound.rs` ~961/965 (salinan lokal ke Inbox penerima satu server) dan ~1077/1092 (Sent)
   - `src/mcp.rs` ~1281/1285 (draft dari MCP)
   - `src/api/share.rs` ~166/170, ~339/344 (draft)
2. **Hapus email nggak membersihkan lampiran dan blob.** `src/api/messages.rs` ~347/370 (hapus satu) dan ~427/445 (kosongkan folder) cuma `DELETE FROM messages`. Baris `attachments` dan file di object store tertinggal, sedangkan `inbound.rs` ~1263 sudah benar (hapus attachments lalu messages).
3. **Belum ada pembersihan otomatis Trash/Spam.**

---

## 3. Desain

### 3.1 Apa yang dihitung
`used_bytes` sebuah akun = jumlah, untuk semua mailbox dengan `account_id` = akun itu:
- `messages.size_bytes` semua folder, **termasuk Trash dan Spam** (keduanya memakan ruang; dibersihkan otomatis, lihat 3.6).
- Lampiran sudah termasuk di `size_bytes` email masuk (MIME mentah), jadi **jangan tambahkan `attachments.size_bytes` lagi**, kecuali untuk baris yang `size_bytes`-nya bukan MIME mentah (lihat 3.2).
- Maildir mirror **tidak dihitung.**

Mailbox tanpa `account_id` (milik operator atau data lama) **tidak dikenai kuota.**

### 3.2 Membetulkan `size_bytes`
Di setiap insert yang sekarang menulis 0, isi dengan ukuran yang benar-benar disimpan:
- **Sent dan salinan lokal:** panjang MIME yang dikirim, kalau tersedia di `outbound.rs`. Kalau nggak ada, pakai `len(body_text) + len(body_html)` ditambah ukuran lampiran yang ikut disimpan. Pakai ukuran **setelah sealing** (yang benar-benar ditulis) bila datanya terenkripsi (`enc`).
- **Draft:** `len(body_text) + len(body_html)` (setelah seal).
- Buat satu helper, misalnya `mail::quota::stored_size(...)`, supaya semua jalur menghitung dengan cara yang sama.

**Backfill** untuk baris lama yang `size_bytes = 0`: jalankan `UPDATE` sekali, isi dengan `octet_length(body_text) + octet_length(body_html)` ditambah jumlah `attachments.size_bytes` email itu. Bikin sebagai migration berikutnya (nomor terakhir sekarang `053_push_devices.sql`), atau sebagai bin terpisah di `src/bin/` kalau terlalu berat untuk startup. Harus aman dijalankan ulang (idempotent).

### 3.3 Skema baru di AVRY-Mail
```sql
-- migrations/054_storage_quota.sql (dan versi SQLite di main.rs, ikuti pola dual DB yang sudah ada)
ALTER TABLE mail_accounts ADD COLUMN max_storage_bytes BIGINT;          -- NULL = turunan dari seat
ALTER TABLE mail_accounts ADD COLUMN used_bytes BIGINT NOT NULL DEFAULT 0;
ALTER TABLE mail_accounts ADD COLUMN usage_recomputed_at TIMESTAMPTZ;
ALTER TABLE mail_accounts ADD COLUMN quota_notified_level SMALLINT NOT NULL DEFAULT 0; -- 0/80/90/95/100, supaya peringatan nggak dikirim berulang
```
**Batas efektif** = `max_storage_bytes` kalau terisi, kalau NULL `max_mailboxes × 2 GiB`. Taruh `GB_PER_MAILBOX` sebagai konstanta (2 GiB = 2 147 483 648) di `mail/accounts.rs` atau modul baru `mail/quota.rs`.

### 3.4 Menjaga `used_bytes`
- **Tambah dan kurangi secara inkremental** di jalur yang menulis atau menghapus email: insert inbound, Sent, salinan lokal, draft, hapus, kosongkan folder. Lakukan dalam transaksi yang sama dengan insert/delete, atau langsung sesudahnya. Pakai `UPDATE ... SET used_bytes = used_bytes + $n` yang atomik.
- **Hitung ulang penuh secara berkala** (job tokio, misalnya tiap 6 jam, plus endpoint internal untuk memicu manual) dengan `SUM(size_bytes)` per akun. Hasilnya menimpa `used_bytes`, jadi selisih karena bug inkremental terkoreksi sendiri. Catat selisih yang besar ke log.
- Cari pola job berkala yang sudah ada (misalnya calendar reminders atau account expiry) dan ikuti caranya.

### 3.5 Titik penegakan

| Level pemakaian | Perilaku |
|---|---|
| < 80% | Normal. |
| ≥ 80%, ≥ 90%, dan ≥ 95% | Banner di webmail dan email peringatan ke `owner_email` (sekali per level, pakai `quota_notified_level`; level 95% sebagai peringatan terakhir sebelum penuh). |
| ≥ 100% (**hard limit, tanpa grace**) | **Kirim, simpan draft, dan upload lampiran ditolak** dengan error `storage_full` (HTTP 409 atau 413, ikuti konvensi error yang ada; pesannya mengarahkan ke pembelian storage). **Email masuk langsung ditunda**: SMTP `452 4.2.2 Mailbox full` (tanpa grace 110%). Kode 4xx membuat pengirim mencoba lagi nanti, jadi email nggak hilang kalau pelanggan beli storage atau menghapus email dalam beberapa hari. Jangan pakai 552 (permanen). |

Jalur yang harus dicek:
1. **Email masuk:**
   - `GET /v1/internal/resolve-recipient` (`src/api/internal.rs`): kalau akun penerima di atas hard limit, balas `{"accept": false, "defer": true, "reason": "mailbox_full"}`. Field `defer` sudah ada untuk kasus lain (~baris 32).
   - Relay SMTP `crates/aivory-mail-smtp/src/main.rs` (~72–123) sekarang cuma membaca `accept` (true/false → 550). Ubah `recipient_accepted` supaya mengembalikan tiga keadaan: accept, reject (550 5.1.1), atau defer (`452 4.2.2`).
   - `/v1/webhooks/inbound` (`src/api/webhooks.rs`): cek lagi sebelum insert, karena ada jalur masuk lain (misalnya `worker/worker.js` Cloudflare Email Routing, cek apakah masih dipakai). Kalau penuh, balas error yang membuat pemanggil tahu harus retry atau reject. Untuk worker Cloudflare, `message.setReject("Mailbox full")` itu permanen, jadi tulis keputusannya di PR.
2. **Kirim:** `POST /v1/send` (`src/api/send.rs`), kirim lewat MCP (`src/mcp.rs`, `src/mcp_reply.rs`), dan reply/forward. Cek sebelum mengirim, bukan sesudahnya.
3. **Draft dan lampiran:** `src/api/share.rs`, draft MCP, dan endpoint upload lampiran.
4. **Jangan memblokir:** login, membaca, **menghapus**, mengosongkan Trash, dan export. Pelanggan harus selalu bisa membebaskan ruang.

Pastikan cek kuota memakai **satu fungsi** (`quota::check(account_id, incoming_bytes) -> QuotaState`) yang dipakai semua jalur.

### 3.6 Pembersihan otomatis
Trash dan Spam dihapus permanen setelah **30 hari**: job harian, pakai jalur hapus yang benar (attachments, messages, lalu blob di object store, dan kurangi `used_bytes`). Tampilkan info ini di UI folder Trash/Spam.

### 3.7 API untuk UI
- `GET /v1/account/storage` (atau tambahkan ke endpoint team/account yang sudah ada di `src/api/team.rs`; ikuti auth yang ada): `{used_bytes, limit_bytes, base_bytes, addon_bytes, level, per_mailbox: [{mailbox_id, address, used_bytes}]}`.
- Pastikan cuma anggota akun itu yang bisa membaca. Ingat §6 di `AIVORY_MAIL_CURRENT_STATE.md`: pemeriksaan kepemilikan JWT belum menyeluruh, jadi jangan menambah celah baru.

---

## 4. Perubahan per repo

### 4.1 AVRY-Mail (Rust): pekerjaan terbesar
1. Migration dan dual-DB schema (3.3).
2. `mail/quota.rs`: konstanta, `effective_limit()`, `stored_size()`, `check()`, `add_usage()` / `sub_usage()`, `recompute_all()`.
3. Betulkan `size_bytes` di semua insert (3.2), lalu backfill.
4. Betulkan jalur hapus supaya membersihkan attachments dan blob, dan mengurangi `used_bytes` (§2 poin 2).
5. `internal_upsert` (`src/api/accounts.rs` ~97–137): terima field opsional `max_storage_bytes` (integer ≥ 0 atau null; field yang nggak dikirim jangan mengubah nilai yang ada, ikuti cara `expires_at` ditangani). Teruskan ke `upsert_account_patch`, dan ikutkan di respons serta struct akun (`accounts.rs` ~111, ~298–359).
6. Penegakan (3.5), termasuk relay SMTP (crate `aivory-mail-smtp`, image terpisah `Dockerfile.smtp`).
7. Job berkala: hitung ulang dan bersihkan Trash/Spam (3.4, 3.6).
8. Endpoint storage (3.7).
9. Email peringatan 80/90/100% ke `owner_email` lewat jalur kirim sistem yang sudah ada. Cari bagaimana email sistem (misalnya undangan domain) dikirim.
10. Webmail:
    - `web/components/TeamSettings.tsx`: bar pemakaian (terpakai / total, rincian per mailbox), dan pilihan "+50 GB storage ($12/yr)" di samping paket seat, link ke `https://aivorymail.com/checkout?product=mail_storage_50`.
    - Banner global di 80/90/95/100% (ikuti gaya banner/toast yang sudah ada; jangan bikin gaya baru).
    - Tampilkan error `storage_full` dengan jelas waktu kirim atau simpan draft.
    - Admin `web/app/admin/page.tsx`: tampilkan pemakaian dan batas per akun.
    - Aturan app Mac/iOS: link pembelian hanya di webmail (lihat komentar `TeamSettings.tsx` ~111).
11. Tes, mengikuti pola dual SQLite + Postgres di `crates/aivory-mail-api/tests/` (contoh: `mail_accounts.rs` dan `mail_accounts_postgres.rs`):
    - batas efektif (NULL → seat × 2 GiB; nilai eksplisit menang)
    - `size_bytes` terisi di inbound, Sent, salinan lokal, dan draft
    - inkremental sama dengan hasil hitung ulang setelah rangkaian insert dan hapus
    - limit 100% memblokir kirim dan draft (tapi tidak membaca atau menghapus), serta membuat resolve-recipient membalas `defer` dan relay menjawab `452 4.2.2` (tanpa grace 110%)
    - mailbox tanpa akun tidak pernah diblokir
    - `internal_upsert` dengan dan tanpa `max_storage_bytes`
    - pembersihan Trash/Spam mengurangi `used_bytes` dan menghapus blob

### 4.2 avry-backend (Python)
File: `app/routes/entitlements.py`, `app/services/mail_sync.py`, `tests/test_mail_entitlements.py`, `tests/test_mail_entitlements_db.py`.
1. `MAIL_PRODUCTS` tambah `mail_storage_50`; buat `MAIL_STORAGE_PACKS = {"mail_storage_50": 50}` (GB). Update docstring modul (~baris 26–29).
2. Skema: `ALTER TABLE billing.mail_entitlements ADD COLUMN IF NOT EXISTS extra_storage_gb INTEGER NOT NULL DEFAULT 0` di `_ensure_schema`.
3. `_grant_mail`: cabang baru untuk storage, mirip `_MAIL_UPSERT_EXTRA`. **Ikuti persis semantik `extra_mailboxes`**: apakah ikut reset atau dipertahankan saat paket diperpanjang (lihat `_MAIL_UPSERT_PLAN` yang memakai `GREATEST`). Tulis keputusan itu di komentar dan tes.
4. Hitung `max_storage_bytes = (max_mailboxes × 2 + extra_storage_gb) × 2^30`. "GB" di semua UI berarti GiB (2^30 byte); pakai satuan yang sama persis dengan konstanta di AVRY-Mail. Kirim lewat `mail_sync.put_account(..., max_storage_bytes=...)`.
5. `put_account`: tambah parameter `max_storage_bytes`, kirim di body. **Kirim juga waktu membeli mailbox tambahan atau memperpanjang paket**, supaya batasnya selalu benar.
6. Pembelian storage tanpa paket aktif: ikuti perilaku `mail_extra_*` (tercatat tapi belum di-sync sampai paket aktif). Tes.
7. `list_grants` / respons akses: sertakan `extra_storage_gb` kalau endpoint itu menampilkan entitlement mail.

### 4.3 avry-payments (Python)
File: `app/services/pricing.py`, `tests/test_mail_products.py`.
1. `MAIL_STORAGE_PACKS: Dict[str, int] = {"mail_storage_50": 50}`.
2. `FIXED_PRICES_USD["mail_storage_50"] = 12.0`.
3. `PRODUCT_NAMES["mail_storage_50"] = "Aivory Mail +50 GB storage (Annual)"`.
4. `is_mail_product()`: ikutkan `MAIL_STORAGE_PACKS`.
5. Tes: harga, nama, `is_mail_product`, konversi IDR di atas batas Midtrans Rp1.000, dan validasi pembayaran (`payment_validation.py` ~230) memperlakukannya sebagai produk mail.
6. Cek `notifications.py` (email kuitansi) dan `promo.py` (apakah promo boleh untuk add-on storage; default ikuti `mail_extra_*`).

### 4.4 AVRY-Mail-landing (Vite/React)
1. `src/checkout/rules.ts`: `mail_storage_50: { name: '+50 GB storage', note: 'One year · shared by every mailbox', usd: 12, seats: 0 }`. Ganti `seats` dengan cara yang lebih jelas kalau perlu (misalnya field `storageGb`).
2. `src/components/checkout/OrderSummarySidebar.tsx`: untuk produk storage, badge "+50 GB" (bukan "Team Add-on"), dan daftar keuntungan "Storage added as soon as payment arrives" / "Shared by every mailbox on your plan".
3. `src/components/PricingBuilder.tsx`: di grup "Need more storage?", tambahkan **tombol beli terpisah** untuk pelanggan yang sudah punya paket ("Already a customer? Add storage" → `/checkout?product=mail_storage_50`), dengan gaya yang **sama persis** dengan elemen yang ada (`LiquidGlassActionButton` atau link biru `text-[#0071e3]` seperti tombol Reset). Kalkulator tetap jadi estimasi untuk pembeli baru.
4. FAQ (`src/components/FaqSection.tsx`): pertanyaan "How much storage do I get?" (2 GB per mailbox, pooled, +50 GB $12/yr, apa yang terjadi kalau penuh: warning di 80/90/95%, di 100% kirim diblokir dan email masuk ditunda sementara dengan 452, Trash/Spam dibersihkan setelah 30 hari).
5. **Aturan UI:** ikuti gaya terbaru di `main` (sama dengan yang live). Jangan bikin warna, radius, atau ukuran baru; pakai class dari elemen di sebelahnya.

### 4.5 avry-user-dashboard
`lib/tiers.ts` (~102–113): tambah `mail_storage_50` kalau dashboard menawarkan add-on mail, dan betulkan harga `mail_extra_10` jadi 9.

---

## 5. Urutan rollout (aman)

Setiap langkah dideploy dan diamati dulu sebelum lanjut.

1. **AVRY-Mail, mode bayangan (shadow).** Migration, `size_bytes` yang benar, backfill, `used_bytes` inkremental + hitung ulang, endpoint storage, `internal_upsert` menerima `max_storage_bytes`. **Penegakan dimatikan** lewat env `STORAGE_QUOTA_ENFORCE=off` (nilai: `off` | `warn` | `soft` | `hard`). Bandingkan `used_bytes` dengan `du` di VPS, dan pastikan nggak ada selisih besar antara inkremental dan hitung ulang.
2. **Cek akun yang sudah melewati batas** (query: `used_bytes` > batas efektif). Kalau ada, laporkan ke owner sebelum menyalakan penegakan. Kemungkinan perlu grandfather (isi `max_storage_bytes` sementara).
3. **avry-payments dan avry-backend.** Produk, entitlement, sync `max_storage_bytes`. Uji end-to-end di **Midtrans sandbox** (jangan transaksi asli). Pastikan setelah bayar `mail_accounts.max_storage_bytes` bertambah 50 GiB.
4. **Landing dan webmail.** Tombol dan halaman beli storage, bar pemakaian, FAQ.
5. **Nyalakan penegakan bertahap:** `warn` (banner dan email saja) selama beberapa hari, lalu `soft`, lalu `hard`.

---

## 6. Jebakan deploy di VPS (WAJIB dibaca)

VPS: `ubuntu@tencent-vps`. Ketiga backend punya **perubahan yang belum di-commit tapi sudah live.** Jangan `git pull`, `reset`, atau `checkout` sembarangan.

| Komponen | Folder VPS | Kondisi 17 Des 2026 |
|---|---|---|
| AVRY-Mail | `/home/ubuntu/AVRY-Mail` (compose `docker-compose.mail-prod.yml`, gitignored) | **Abaikan git di VPS.** HEAD `d1f75fb` (17 Nov, cuma ubah healthcheck compose) sudah basi, karena kode disalin manual. Yang benar-benar jalan (dicek 17 Des; image `avry-mail` dan `avry-mail-web` di-build 17 Des 13:05Z, sesudah file terakhir diubah) = **GitHub `main` `4385348`** + **perubahan yang belum di-commit di `~/Documents/AVRY-Mail`** (`authz.rs`, `calendar_google.rs`, `webhooks.rs`, beberapa komponen web desktop/Tauri, `ComposeModal.tsx`, `MailboxPicker.tsx` baru). Pengecualian: `web/components/MailBody.tsx` di VPS diedit langsung 11 Des dan **nggak cocok dengan commit mana pun**, serta `Dockerfile.smtp` di VPS masih versi lama (`rust:bookworm`, belum di-pin 1.98). **Sudah dibereskan:** PR Aivory-hub88/AVRY-Mail#149 (`chore/sync-github-with-production`) menyamakan `main` dengan production, termasuk `MailBody.tsx` versi VPS (pilihan owner). **Mulai kerja dari `main` setelah PR itu di-merge.** Checkout `~/Documents/AVRY-Mail` masih punya perubahan lokal yang belum di-commit (sebagian sudah masuk lewat PR itu, sebagian lagi WIP lain seperti `apps/desktop`); jangan ditimpa. Deploy dengan cara menyalin file seperti biasa, bukan `git pull`. |
| avry-payments | `/home/ubuntu/AVRY-V2-Main/services/avry-payments` | `pricing.py` dan `tests/test_mail_products.py` termodifikasi (harga `mail_annual_5/_10`, `mail_extra_10` = 9) dan **sudah live.** Tambahkan perubahan di atasnya, jangan ditimpa. |
| avry-backend | `/home/ubuntu/AVRY-V2-Main/backend/avry-backend` | `entitlements.py` dan tes termodifikasi (paket 5/10) dan sudah live, plus beberapa file `.bak`. |
| Landing | `/home/ubuntu/AVRY-Mail-Landing` (**bukan git**, file disalin manual) | Sama dengan `main` per 17 Des. |

Cara deploy yang aman (sudah dipakai untuk landing dan aivory.uk):
1. Bandingkan file VPS dengan versi repo (md5) untuk file yang akan diganti.
2. Backup file lama (`/home/ubuntu/<service>-backup-<tanggal>/`) dan `.env` kalau disentuh.
3. `docker tag <image yang jalan> <service>:pre-<perubahan>` supaya bisa rollback.
4. Ganti **hanya baris atau file yang perlu**. Beberapa file milik root, jadi perlu `sudo`.
5. `docker compose -f <compose> build <service>`, lalu `up -d --no-deps --force-recreate <service>`, lalu cek healthy dan endpoint health.
6. Rollback: kembalikan file dari backup dan jalankan image tag `pre-...`.

Nama container: `avry-mail`, `avry-mail-web`, `avry-mail-smtp`, `avry-payments`, `avry-backend`, `avry-mail-landing`, `avry-user-dashboard`. Database: `avry-postgres` (DB `aivory_mail` untuk Mail).

---

## 7. Definisi selesai

- [ ] Pelanggan dengan paket aktif bisa membeli `mail_storage_50` di `aivorymail.com/checkout?product=mail_storage_50` (sandbox), dan batasnya naik 50 GiB di Mail dalam satu alur.
- [ ] `used_bytes` per akun cocok (selisih kurang dari 1%) dengan hitung ulang penuh, dan masuk akal dibanding `du` object store.
- [ ] Webmail menampilkan pemakaian, rincian per mailbox, dan tombol beli storage.
- [ ] Banner dan email di 80/90/95/100% terkirim sekali per level.
- [ ] Di 100% kirim dan draft diblokir dengan pesan yang jelas, relay menjawab `452 4.2.2` (tanpa grace), membaca dan menghapus tetap jalan, dan email masuk kembali diterima begitu ruang tersedia.
- [ ] Mailbox tanpa akun nggak pernah diblokir.
- [ ] Trash/Spam lebih dari 30 hari terhapus otomatis, termasuk blob-nya.
- [ ] Semua tes baru lolos di SQLite dan Postgres (Rust) serta pytest (payments, backend).
- [ ] Setiap PR mencatat apa yang di-deploy, backup, dan tag rollback-nya.

## 8. Pertanyaan yang perlu dikonfirmasi ke owner sebelum mulai

1. ~~Grace hard limit 10% (110%)~~ **Diputuskan owner (17 Des):** tanpa grace 110%; warning di 80/90/95%, dan pada **100%** kirim/draft ditolak serta email masuk ditunda (`452 4.2.2` 4xx).
2. ~~Trash/Spam dihapus otomatis setelah 30 hari~~ **Diputuskan owner (17 Des):** Setuju — dihapus permanen beserta blob setelah 30 hari.
3. Akun yang sekarang sudah melewati batas: cek di rollout step 2 (saat `STORAGE_QUOTA_ENFORCE=off`), lalu konfirmasi durasi grandfather ke owner sebelum menyalakan enforcement.
4. ~~Add-on storage ikut kedaluwarsa bersama paket~~ **Diputuskan owner (17 Des):** Setuju — ikut kedaluwarsa bersama paket utama (perpanjang tahunan), sama seperti `mail_extra_*`.
5. ~~Versi AVRY-Mail mana yang benar~~ Sudah diputuskan: production (termasuk `MailBody.tsx` versi VPS), disinkronkan lewat PR AVRY-Mail#149.
