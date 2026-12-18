import { Check } from 'lucide-react';
import { useState } from 'react';
import { AgentNodeIcon, AiSparkleIcon } from './AivoryMailIcons';
import { LiquidGlassTabs } from './LiquidGlassButton';

type AgentPreset = 'mcp' | 'api' | 'local' | 'relay';

export function AiAndByoaSection() {
  const [preset, setPreset] = useState<AgentPreset>('mcp');

  return (
    <section id="ai-agents" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-2 text-[19px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[21px]">
            <AiSparkleIcon className="h-6 w-6 shrink-0" />
            <span>Smart Workspace AI</span>
          </div>
          <h2 className="mt-2 text-[36px] font-normal tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            Your AI agents have a place here.
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.4] tracking-[-0.012em] text-[#6e6e73] sm:text-[21px]">
            <span className="font-medium text-[#1d1d1f]">One inbox for communication. A new interface for automation.</span>{' '}
            Activate <strong className="font-bold text-[#1d1d1f]">$5/mo</strong> shared AI (<strong className="font-bold text-[#1d1d1f]">$8/mo</strong> from Feb 2027) or connect your own agent free.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          {/* Tile 1: Shared Team AI (Obsidian Dark Card) */}
          <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[30px] bg-[#111214] p-8 text-white shadow-[0_24px_54px_-18px_rgba(15,23,42,0.38),inset_0_1px_0_rgba(255,255,255,0.14)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-[#d96518]/20 blur-3xl"
            />
            <div>
              <AiSparkleIcon className="h-10 w-10" aria-hidden="true" />

              <h3 className="mt-5 text-[22px] font-normal leading-[1.2] tracking-[-0.022em] text-white sm:text-[26px]">
                More than an inbox: <span className="font-semibold text-[#ff9f5a]">$5/mo shared AI</span>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                Less time managing email, more time moving business forward. Enable once for <strong className="font-bold text-white">$5/mo</strong> Early Access (<strong className="font-bold text-white">$8/mo</strong> starting Feb 2027) across your whole workspace.
              </p>

              <ul className="mt-7 space-y-3 text-[15px] text-white/90">
                {[
                  'Concise thread summaries across long client conversations',
                  'Natural reply drafting in Indonesian, English, Japanese, and more',
                  'Invoice and action-item extraction across shared team addresses',
                  'Zero model training: private mail is never used to train external AI',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#ff9f5a]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 rounded-2xl bg-white/[0.07] p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs text-white/65">
                <span>Effective rate across 15 teammates</span>
                <span className="font-bold text-white">$0.33 / user / month</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.12]">
                <div className="h-full w-[8%] rounded-full bg-[#ff9f5a]" />
              </div>
            </div>
          </div>

          {/* Tile 2: Bring Your Own Agent (Ambient Mist + Liquid Glass) */}
          <div className="relative isolate flex flex-col justify-between overflow-hidden rounded-[30px] bg-[#eef2f7] p-8 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(45,212,191,0.20),transparent_55%),radial-gradient(circle_at_20%_85%,rgba(120,175,255,0.22),transparent_55%)] blur-2xl"
            />
            <div>
              <AgentNodeIcon className="h-10 w-10" aria-hidden="true" />

              <h3 className="mt-5 text-[22px] font-normal leading-[1.2] tracking-[-0.022em] text-[#1d1d1f] sm:text-[26px]">
                Connect <span className="text-[#0e8a92]">your own AI agent</span> for $0
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
                Dedicated agent mailboxes, MCP-based connectivity, scoped access and permissions, and
                human-controlled sending workflows, ready for your own AI stack.
              </p>

              <div className="mt-6">
                <LiquidGlassTabs
                  ariaLabel="BYOA connection mode"
                  value={preset}
                  onChange={setPreset}
                  options={[
                    { id: 'mcp', label: 'MCP Bridge' },
                    { id: 'api', label: 'Own API Key' },
                    { id: 'local', label: 'Private Model' },
                    { id: 'relay', label: 'BYO Relay' },
                  ]}
                />
              </div>

              <div className="mt-5 rounded-2xl border border-white/85 bg-white/80 p-5 font-mono text-xs leading-relaxed text-[#1d1d1f] backdrop-blur-2xl shadow-[0_12px_32px_-12px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.95)]">
                {preset === 'mcp' && (
                  <div className="space-y-1">
                    <p className="text-[#6e6e73]">// Model Context Protocol</p>
                    <p>server: &quot;https://agents.yourcompany.uk/mcp&quot;</p>
                    <p>permissions: [&quot;support@:read&quot;, &quot;support@:draft&quot;]</p>
                    <p className="text-[#0e8a92]">require_human_send_approval: true</p>
                  </div>
                )}
                {preset === 'api' && (
                  <div className="space-y-1">
                    <p className="text-[#6e6e73]">// Client-Encrypted Provider Key</p>
                    <p>provider: &quot;anthropic&quot; | &quot;openai&quot; | &quot;gemini&quot;</p>
                    <p>storage: &quot;zero_knowledge_keychain&quot;</p>
                    <p className="text-[#0e8a92]">seat_limit: &quot;unlimited_team_accounts&quot;</p>
                  </div>
                )}
                {preset === 'local' && (
                  <div className="space-y-1">
                    <p className="text-[#6e6e73]">// Private Self-Hosted Inference</p>
                    <p>endpoint: &quot;https://llm.internal.corp/v1&quot;</p>
                    <p>transport: &quot;mutual_tls_verified&quot;</p>
                    <p className="text-[#0e8a92]">external_data_egress: &quot;none&quot;</p>
                  </div>
                )}
                {preset === 'relay' && (
                  <div className="space-y-1">
                    <p className="text-[#6e6e73]">// Bring Your Own Outbound SMTP Relay (Webmail)</p>
                    <p>host: &quot;smtp.yourdomain.com:587&quot;</p>
                    <p>security: &quot;STARTTLS | Implicit TLS&quot;</p>
                    <p className="text-[#0e8a92]">reputation: &quot;isolated_per_workspace&quot;</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-[#6e6e73]">
              <span>Per-mailbox scoped tokens &amp; instant revoke</span>
              <span className="font-semibold text-[#0e8a92]">Open Standard</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
