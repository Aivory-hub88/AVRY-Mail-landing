import {
  Archive,
  ArrowRight,
  Box,
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock,
  FileText,
  Fingerprint,
  Globe,
  Inbox,
  Lock,
  Pencil,
  Plus,
  RefreshCw,
  Reply,
  Search,
  Send,
  Settings,
  ShieldAlert,
  Sparkles,
  Star,
  Trash2,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { type FormEvent, useRef, useState } from 'react';
import { FLORA_PALETTES } from '../lib/glitchFloraGenerator';
import {
  APPLE_DARK_PILL_BTN,
  LIQUID_GLASS_WINDOW,
  MIST_CARD,
  MIST_TONE,
} from '../lib/liquidGlass';
import { GlitchFloraScene } from './GlitchFloraScene';

interface HeroSectionProps {
  onClaimDomain: (domain: string) => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

type PreviewTab = 'inbox' | 'ai' | 'byoa';

const DOMAIN_PATTERN = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/;

const HIGHLIGHT_CARDS = [
  {
    id: 'bulk',
    tone: MIST_TONE.indigo,
    icon: Users,
    accentText: 'text-[#7c5ce6]',
    before: 'Start with ',
    highlight: '15 business mailboxes',
    after: ' for $15 a year',
    detail:
      'Give everyone on your team a @yourdomain address from day one ($1/mailbox/year). Add more anytime in simple annual blocks: +1 for $0.50, +5 for $2, or +10 for $5.',
  },
  {
    id: 'ai',
    tone: MIST_TONE.peach,
    icon: Zap,
    accentText: 'text-[#d96518]',
    before: 'Unlock ',
    highlight: '$5/month smart AI',
    after: ' for your entire company',
    detail:
      'No $20-per-person add-ons. One flat $5/month subscription gives every mailbox instant thread summaries, smart triage, and polite reply drafts.',
  },
  {
    id: 'byoa',
    tone: MIST_TONE.teal,
    icon: Box,
    accentText: 'text-[#0e8a92]',
    before: 'Connect ',
    highlight: 'your own AI agent',
    after: ' whenever you’re ready',
    detail:
      'Prefer your own AI stack? Plug in your MCP server, OpenAI or Claude key, or private local model at $0 extra cost—with approval controls built in.',
  },
] as const;

export function HeroSection({ onClaimDomain, onOpenAuth }: HeroSectionProps) {
  const [domain, setDomain] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [paletteKey, setPaletteKey] = useState<string>('porcelain');
  const [seedOffset, setSeedOffset] = useState(0);
  const [activeTab, setActiveTab] = useState<PreviewTab>('inbox');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateDomain = (val: string): string => {
    const trimmed = val.trim().replace(/^@/, '');
    if (!trimmed) return 'Please enter your domain name (for example, yourcompany.com).';
    if (!DOMAIN_PATTERN.test(trimmed)) {
      return 'Enter a valid domain format such as studio.co.uk or tokokopi.id.';
    }
    return '';
  };

  const handleBlur = () => {
    if (!domain.trim()) return;
    setTouched(true);
    setError(validateDomain(domain));
  };

  const handleChange = (val: string) => {
    setDomain(val);
    if (error && !validateDomain(val)) {
      setError('');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const validationError = validateDomain(domain);
    if (validationError) {
      setError(validationError);
      inputRef.current?.focus();
      return;
    }
    setError('');
    onClaimDomain(domain.trim().replace(/^@/, '').toLowerCase());
  };

  return (
    <>
      <section
        className="relative overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-24"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.14) 38%, rgba(255, 255, 255, 0.72) 82%, #ffffff 100%), url('/hero-mail-bg.jpeg') center center / cover no-repeat, #ffffff",
        }}
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="flex justify-center">
            <img
              src="/aivory-mail.svg"
              alt="Aivory Mail"
              width={84}
              height={84}
              className="h-[72px] w-[72px] object-contain drop-shadow-[0_12px_28px_rgba(15,23,42,0.12)] sm:h-[84px] sm:w-[84px]"
            />
          </div>

          <h1
            id="hero-domain-heading"
            className="mt-4 text-[32px] font-normal tracking-[-0.03em] leading-[1.08] text-[#111214] sm:text-[60px] lg:text-[68px]"
          >
            Smart business email
            <span className="block font-light text-[#111214]/85">Without the per-seat tax</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[17px] font-light leading-[1.45] tracking-[-0.012em] text-[#111214]/70 sm:mt-5 sm:text-[22px]">
            <span className="font-normal text-[#111214]">
              15 smart, private mailboxes for $15 a year
            </span>{' '}
            give your company @yourdomain email without per-person fees, with{' '}
            <span className="font-normal text-[#111214]">
              effortless setup and $5/month shared AI
            </span>
          </p>

          {/* Clean Apple Pill Input Form */}
          <form
            action="/signup"
            method="POST"
            aria-labelledby="hero-domain-heading"
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-7 max-w-lg sm:mt-9"
          >
            <label htmlFor="hero-domain-input" className="sr-only">
              Your custom domain name
            </label>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-white/75 sm:bg-white/80 sm:p-1.5 sm:shadow-[0_14px_40px_-14px_rgba(15,23,42,0.18)] sm:backdrop-blur-xl sm:focus-within:border-[#0066cc] sm:focus-within:bg-white">
              <div className="relative flex flex-1 items-center rounded-full border border-white/75 bg-white/85 backdrop-blur-xl focus-within:border-[#0066cc] focus-within:bg-white sm:border-0 sm:bg-transparent sm:backdrop-blur-none">
                <span
                  aria-hidden="true"
                  className="pointer-events-none pl-4 font-mono text-sm font-light text-[#6e6e73]"
                >
                  team@
                </span>
                <input
                  ref={inputRef}
                  id="hero-domain-input"
                  name="domain"
                  type="text"
                  value={domain}
                  onChange={(e) => handleChange(e.target.value)}
                  onBlur={handleBlur}
                  placeholder="yourcompany.com"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="done"
                  aria-invalid={touched && Boolean(error)}
                  aria-describedby="hero-domain-hint"
                  className="min-h-12 w-full bg-transparent px-2 py-2.5 pr-4 text-base text-[#1d1d1f] placeholder:text-[#86868b] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066cc] ${APPLE_DARK_PILL_BTN}`}
              >
                Claim 15 Accounts
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p
              id="hero-domain-hint"
              role="status"
              aria-live="polite"
              className={`mt-3 text-xs ${
                error ? 'font-medium text-[#d96518]' : 'text-[#86868b]'
              }`}
            >
              {error
                ? error
                : '$15/year includes 15 accounts. Add +1 ($0.50), +5 ($2), or +10 ($5) per year.'}
            </p>
          </form>

          {/* Apple Signature #0066cc Action Links */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[14px] sm:gap-7 sm:text-[15px]">
            <button
              type="button"
              onClick={() => onOpenAuth('signin')}
              className="inline-flex items-center gap-1 font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066cc]"
            >
              <Fingerprint className="mr-0.5 h-4 w-4" aria-hidden="true" />
              Sign in with passkey
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <a
              href="#pricing"
              className="inline-flex items-center gap-0.5 font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066cc]"
            >
              Calculate your team bundle
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Unified Apple-Style Bento Showcase: Interactive Liquid Glass Stage + Flow Envelope Still + 3 Highlight Cards */}
      <section className="bg-white pb-20 pt-6 sm:pb-24 sm:pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
            <h2 className="text-[34px] font-normal tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[44px]">
              Modern business email, at a glance
            </h2>
            <a
              href="#pricing"
              className="inline-flex items-center gap-1 text-sm font-normal text-[#0066cc] [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
            >
              Compare full annual savings
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {/* Bento Cell 1 (7 cols): Interactive macOS Frosted Liquid Glass Mail Window */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-black/[0.08] p-5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.1)] sm:p-7 lg:col-span-7">
              <GlitchFloraScene
                paletteKey={paletteKey}
                seedOffset={seedOffset}
                className="absolute inset-0 h-full w-full"
              />

              <div className="relative z-10 mb-5 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-white/75 bg-white/65 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#1d1d1f]/80 backdrop-blur-xl">
                  Aivory Mail · Signature Inbox
                </span>

                <div className="flex items-center gap-1 rounded-full border border-white/75 bg-white/65 p-1 backdrop-blur-xl">
                  {Object.values(FLORA_PALETTES).map((p) => {
                    const active = paletteKey === p.name;
                    return (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => setPaletteKey(p.name)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition-colors duration-150 ${
                          active
                            ? 'bg-[#1d1d1f] text-white'
                            : 'text-[#1d1d1f]/70 [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]'
                        } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]`}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setSeedOffset((s) => s + 7)}
                    aria-label="Refresh floral composition"
                    title="Refresh floral composition"
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#1d1d1f]/75 transition-transform duration-150 ease-out-expo active:scale-90 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-black/[0.06]"
                  >
                    <RefreshCw className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* macOS Frosted Liquid Glass Aivory Mail App Window */}
              <div
                className={`relative z-10 flex flex-1 flex-col overflow-hidden rounded-[22px] ${LIQUID_GLASS_WINDOW}`}
              >
                {/* App Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.07] px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-black/[0.16]" />
                      <span className="h-2 w-2 rounded-full bg-black/[0.16]" />
                      <span className="h-2 w-2 rounded-full bg-black/[0.16]" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-black/[0.08] bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-[#1d1d1f]">
                      ops@studioaivory.uk
                      <ChevronDown className="h-2.5 w-2.5 text-[#6e6e73]" aria-hidden="true" />
                    </span>
                    <span className="hidden items-center gap-1 rounded-full border border-black/[0.07] bg-white/55 px-2.5 py-0.5 text-[10px] text-[#6e6e73] sm:inline-flex">
                      <Search className="h-2.5 w-2.5" aria-hidden="true" />
                      Search mail
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="hidden items-center gap-1 rounded-full border border-black/[0.07] bg-white/60 px-2 py-0.5 font-mono text-[9px] font-medium text-[#6e6e73] sm:inline-flex">
                      <Lock className="h-2.5 w-2.5 text-[#0e8a92]" aria-hidden="true" />
                      ⌘K
                    </span>
                    <div
                      role="tablist"
                      aria-label="Mailbox views"
                      className="flex rounded-full border border-black/[0.08] bg-black/[0.04] p-0.5"
                    >
                      {(
                        [
                          ['inbox', 'Inbox'],
                          ['ai', 'AI Triage'],
                          ['byoa', 'API & MCP'],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={activeTab === id}
                          onClick={() => setActiveTab(id)}
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors duration-150 ${
                            activeTab === id
                              ? 'bg-white text-[#1d1d1f] shadow-sm'
                              : 'text-[#6e6e73] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]'
                          } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* App Body: Sidebar + Message List */}
                <div className="flex flex-1 min-h-0">
                  {/* Compact Left Sidebar */}
                  <aside
                    aria-label="Mail folders"
                    className="hidden w-[148px] shrink-0 flex-col justify-between border-r border-black/[0.06] bg-white/30 p-2.5 sm:flex"
                  >
                    <div>
                      <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1d1d1f] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">
                        <Pencil className="h-3 w-3" aria-hidden="true" />
                        Compose
                      </div>

                      <ul className="mt-2.5 space-y-0.5 text-[11px]">
                        {[
                          { icon: Inbox, label: 'Inbox', count: '8', active: activeTab === 'inbox', tab: 'inbox' as const },
                          { icon: Send, label: 'Sent', count: '56' },
                          { icon: FileText, label: 'Drafts', count: '1' },
                          { icon: Clock, label: 'Snoozed' },
                          { icon: Archive, label: 'Archive' },
                          { icon: ShieldAlert, label: 'Spam' },
                          { icon: Trash2, label: 'Trash', count: '7' },
                        ].map((item) => {
                          const NavIcon = item.icon;
                          return (
                            <li key={item.label}>
                              <button
                                type="button"
                                onClick={() => item.tab && setActiveTab(item.tab)}
                                className={`flex w-full items-center justify-between rounded-lg px-2 py-1 text-left transition-colors ${
                                  item.active
                                    ? 'bg-white/85 font-semibold text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.05)]'
                                    : 'text-[#424245] hover:bg-white/45'
                                }`}
                              >
                                <span className="inline-flex items-center gap-1.5">
                                  <NavIcon className="h-3 w-3 text-[#6e6e73]" aria-hidden="true" />
                                  {item.label}
                                </span>
                                {item.count && (
                                  <span className="rounded-full bg-black/[0.06] px-1.5 py-px font-mono text-[9px] text-[#6e6e73]">
                                    {item.count}
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>

                      <p className="mt-3 px-2 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#86868b]">
                        Manage
                      </p>
                      <ul className="mt-1 space-y-0.5 text-[11px] text-[#424245]">
                        <li>
                          <button
                            type="button"
                            onClick={() => setActiveTab('byoa')}
                            className={`flex w-full items-center justify-between rounded-lg px-2 py-1 text-left transition-colors ${
                              activeTab === 'byoa'
                                ? 'bg-white/85 font-semibold text-[#1d1d1f] shadow-[0_1px_4px_rgba(0,0,0,0.05)]'
                                : 'hover:bg-white/45'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Box className="h-3 w-3 text-[#0e8a92]" aria-hidden="true" />
                              API &amp; MCP
                            </span>
                            <span className="text-[10px] text-[#86868b]">→</span>
                          </button>
                        </li>
                        <li className="flex items-center justify-between rounded-lg px-2 py-1">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3 w-3 text-[#6e6e73]" aria-hidden="true" />
                            Calendar
                          </span>
                          <span className="text-[10px] text-[#86868b]">↗</span>
                        </li>
                        <li className="flex items-center justify-between rounded-lg px-2 py-1">
                          <span className="inline-flex items-center gap-1.5">
                            <Globe className="h-3 w-3 text-[#6e6e73]" aria-hidden="true" />
                            Domains
                          </span>
                          <span className="truncate font-mono text-[9px] text-[#0e8a92]">
                            .uk
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* AI Triage Status Card */}
                    <button
                      type="button"
                      onClick={() => setActiveTab('ai')}
                      className={`mt-2.5 w-full rounded-xl border p-2 text-left transition-colors ${
                        activeTab === 'ai'
                          ? 'border-[#d96518]/35 bg-white/85 shadow-sm'
                          : 'border-black/[0.07] bg-white/55 hover:bg-white/75'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-[#1d1d1f]">AI Triage</span>
                        <Sparkles className="h-2.5 w-2.5 text-[#d96518]" aria-hidden="true" />
                      </div>
                      <p className="mt-0.5 text-[9px] leading-tight text-[#6e6e73]">
                        Email → Intelligence → Action
                      </p>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-black/[0.08]">
                        <div className="h-full w-3/4 rounded-full bg-[#1d1d1f]" />
                      </div>
                    </button>
                  </aside>

                  {/* Main Message Pane */}
                  <div className="relative flex min-w-0 flex-1 flex-col">
                    {/* Toolbar + Category Pills */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.06] px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-[#1d1d1f] shadow-sm">
                          Primary <span className="text-[#6e6e73]">9</span>
                        </span>
                        <span className="rounded-md px-2 py-0.5 text-[10px] text-[#6e6e73]">
                          Promotions
                        </span>
                        <span className="rounded-md px-2 py-0.5 text-[10px] text-[#6e6e73]">
                          Social
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[#6e6e73]">
                        <Reply className="h-3 w-3" aria-hidden="true" />
                        <Archive className="h-3 w-3" aria-hidden="true" />
                        <Star className="h-3 w-3" aria-hidden="true" />
                        <Settings className="h-3 w-3" aria-hidden="true" />
                      </div>
                    </div>

                    {activeTab === 'inbox' && (
                      <div className="flex-1 px-3.5 py-2">
                        <div className="flex items-center justify-between py-1">
                          <span className="text-[11px] font-semibold text-[#1d1d1f]">
                            Inbox — 50 conversations
                          </span>
                          <span className="rounded-full bg-[#1d1d1f] px-2 py-0.5 text-[9px] font-semibold text-white">
                            8 new
                          </span>
                        </div>

                        <div className="mt-1 divide-y divide-black/[0.06]">
                          {[
                            {
                              sender: 'elena@meridian.co.uk',
                              subj: 'Executed shareholder agreement',
                              snippet: '— Signed PDF attached for your records…',
                              time: '01:39 PM',
                              unread: true,
                            },
                            {
                              sender: 'concierge@aivory.uk',
                              subj: 'Domain studioaivory.uk verified',
                              snippet: '— 15 mailboxes active with zero DNS edits…',
                              time: '11:20 AM',
                              unread: true,
                            },
                            {
                              sender: 'billing@aivory.uk',
                              subj: 'Annual workspace receipt ($15.00)',
                              snippet: '— 15 custom-domain seats active until Nov 2027…',
                              time: 'Nov 26',
                              unread: false,
                            },
                            {
                              sender: 'notifications@github.com',
                              subj: 'MCP Bridge PR #42 merged',
                              snippet: '— Scoped draft-only agent permissions enabled…',
                              time: 'Nov 25',
                              unread: false,
                            },
                            {
                              sender: 'finance@velvetroast.uk',
                              subj: 'Q4 supplier invoice approval',
                              snippet: '— Cleanest net-30 terms attached for review…',
                              time: 'Nov 24',
                              unread: false,
                            },
                          ].map((row) => (
                            <div
                              key={row.subj}
                              className="flex items-center justify-between gap-2 py-2"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <span
                                  aria-hidden="true"
                                  className={`h-2.5 w-2.5 shrink-0 rounded-[3px] border ${
                                    row.unread
                                      ? 'border-[#1d1d1f] bg-[#1d1d1f]'
                                      : 'border-black/[0.2] bg-white/60'
                                  }`}
                                />
                                <div className="min-w-0">
                                  <p className="truncate text-[10px] font-medium text-[#6e6e73]">
                                    {row.sender}
                                  </p>
                                  <p className="truncate text-[11px] text-[#1d1d1f]">
                                    <span className={row.unread ? 'font-semibold' : 'font-medium'}>
                                      {row.subj}
                                    </span>{' '}
                                    <span className="text-[#6e6e73]">{row.snippet}</span>
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 font-mono text-[9px] text-[#86868b]">
                                {row.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'ai' && (
                      <div className="m-3.5 rounded-2xl border border-black/[0.06] bg-white/70 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#1d1d1f]">
                            AI Triage · Shared across all 15 accounts
                          </p>
                          <span className="rounded-full bg-[#1d1d1f] px-2.5 py-0.5 text-[10px] font-medium text-white">
                            $5 / month total
                          </span>
                        </div>
                        <p className="mt-2.5 text-[12px] leading-relaxed text-[#424245]">
                          Three supplier quotes arrived across{' '}
                          <strong className="font-semibold text-[#1d1d1f]">ops@</strong> and{' '}
                          <strong className="font-semibold text-[#1d1d1f]">finance@</strong>.
                          Meridian Studio offers the cleanest net-30 terms at £4,200. Draft a
                          concise summary reply for approval?
                        </p>
                      </div>
                    )}

                    {activeTab === 'byoa' && (
                      <div className="m-3.5 rounded-2xl border border-black/[0.06] bg-white/70 p-4 font-mono text-[11px] text-[#1d1d1f]">
                        <div className="flex items-center justify-between text-[#6e6e73]">
                          <span>mcp_agent_bridge.json</span>
                          <span className="text-[#0e8a92]">Connected · $0 BYOA</span>
                        </div>
                        <p className="mt-2.5">
                          endpoint: &quot;mcp://internal-agent.company.uk:8443&quot;
                        </p>
                        <p className="text-[#6e6e73]">
                          scope: [&quot;support@:read&quot;, &quot;billing@:draft_only&quot;]
                        </p>
                      </div>
                    )}

                    {/* Floating Quick Action Button matching Aivory Mail */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 hidden h-7 w-7 items-center justify-center rounded-full bg-[#d96518] text-white shadow-md sm:inline-flex"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Cell 2 (5 cols): Editorial Frosted Glass Envelope Still */}
            <figure className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#ececef] shadow-[0_2px_14px_rgba(0,0,0,0.03)] lg:col-span-5">
              <img
                src="/visuals/hero-glass-envelope.jpg"
                alt="A frosted glass and porcelain envelope floating above a soft light-gray surface, glowing gently from within."
                width={2000}
                height={1116}
                fetchPriority="high"
                decoding="async"
                className="h-full min-h-[280px] w-full object-cover"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/[0.08] via-black/[0.02] to-transparent px-6 pb-5 pt-10">
                <span className="text-xs font-semibold tracking-[-0.01em] text-[#1d1d1f]">
                  Private Inbox
                </span>
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1d1d1f]/80 backdrop-blur-md">
                  Your Own Domain
                </span>
              </figcaption>
            </figure>

            {/* Bento Row 2 (3 x 4 cols): Highlight Cards */}
            {HIGHLIGHT_CARDS.map((card) => {
              const Icon = card.icon;
              const isExpanded = expandedCard === card.id;
              return (
                <article
                  key={card.id}
                  className={`flex min-h-[240px] flex-col justify-between p-7 sm:p-8 lg:col-span-4 ${MIST_CARD} ${card.tone}`}
                >
                  <div>
                    <Icon
                      className={`h-9 w-9 stroke-[1.75] ${card.accentText}`}
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 pr-6 text-[21px] font-normal leading-[1.24] tracking-[-0.02em] text-[#1d1d1f] sm:text-[23px]">
                      {card.before}
                      <span className={card.accentText}>{card.highlight}</span>
                      {card.after}
                    </h3>

                    {isExpanded && (
                      <p className="mt-3.5 pr-8 text-sm leading-relaxed text-[#6e6e73]">
                        {card.detail}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : card.id)}
                      aria-expanded={isExpanded}
                      aria-label={
                        isExpanded ? `Collapse ${card.highlight}` : `More about ${card.highlight}`
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e8e8ed] text-[#1d1d1f]/80 transition-[transform,background-color,color] duration-150 ease-out-expo active:scale-95 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#d2d2d7] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]"
                    >
                      {isExpanded ? (
                        <X className="h-4 w-4 stroke-[2.2]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[2.2]" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
