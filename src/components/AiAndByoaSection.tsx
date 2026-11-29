import { Box, Check, Zap } from 'lucide-react';
import { useState } from 'react';
import { MIST_CARD, MIST_SHEET, MIST_TONE } from '../lib/liquidGlass';

type AgentPreset = 'mcp' | 'api' | 'local';

export function AiAndByoaSection() {
  const [preset, setPreset] = useState<AgentPreset>('mcp');

  return (
    <section id="ai-agents" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[19px] font-semibold tracking-[-0.012em] text-[#1d1d1f] sm:text-[21px]">
            Smart Workspace AI
          </p>
          <h2 className="mt-2 text-[36px] font-semibold tracking-[-0.028em] leading-[1.08] text-[#1d1d1f] sm:text-[52px]">
            One $5/mo smart assistant
            <span className="block">Or bring your own agent</span>
          </h2>
          <p className="mt-4 text-[17px] font-normal leading-[1.4] tracking-[-0.012em] text-[#6e6e73] sm:text-[21px]">
            <span className="font-medium text-[#1d1d1f]">Aivory Mail Assistant</span> helps every
            person on your domain triage faster for one flat monthly fee, while{' '}
            <span className="font-medium text-[#1d1d1f]">open BYOA support</span> connects your own AI at no extra charge
          </p>
        </div>

        {/* Wide Editorial Still: Connected Intelligence (Generated with Google Flow) */}
        <figure className="mt-14 overflow-hidden rounded-[28px] bg-[#ececef]">
          <img
            src="/visuals/ai-glass-orbs.jpg"
            alt="Frosted glass orbs linked by luminous threads around a central sphere glowing with a soft violet core."
            width={2000}
            height={1493}
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] h-auto w-full object-cover sm:aspect-[21/9]"
          />
        </figure>

        <div className="mt-7 grid gap-7 lg:grid-cols-2">
          {/* Tile 1: Shared Team AI (Naked Top Icon + Matched Accent Phrase) */}
          <div className={`flex flex-col justify-between p-8 sm:p-10 ${MIST_CARD} ${MIST_TONE.peach}`}>
            <div>
              <Zap className="h-9 w-9 stroke-[1.75] text-[#d96518]" aria-hidden="true" />

              <h3 className="mt-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.022em] text-[#1d1d1f] sm:text-[26px]">
                Activate <span className="text-[#d96518]">$5/month shared AI</span> across every
                account
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
                Enable once and every teammate gets calm, private assistance—whether your workspace
                has 15 mailboxes or 50.
              </p>

              <ul className="mt-7 space-y-3 text-[15px] text-[#1d1d1f]">
                {[
                  'Concise thread summaries across long client conversations',
                  'Natural reply drafting in Indonesian, English, Japanese, and more',
                  'Invoice and action-item extraction across shared team addresses',
                  'Zero model training: private mail is never used to train external AI',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#d96518]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`mt-9 rounded-2xl p-5 ${MIST_SHEET}`}>
              <div className="flex items-center justify-between text-xs text-[#515154]">
                <span>Effective rate across 15 teammates</span>
                <span className="font-bold text-[#1d1d1f]">$0.33 / user / month</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                <div className="h-full w-[8%] rounded-full bg-[#d96518]" />
              </div>
            </div>
          </div>

          {/* Tile 2: Bring Your Own Agent (Naked Top Icon + Matched Accent Phrase) */}
          <div className={`flex flex-col justify-between p-8 sm:p-10 ${MIST_CARD} ${MIST_TONE.teal}`}>
            <div>
              <Box className="h-9 w-9 stroke-[1.75] text-[#0e8a92]" aria-hidden="true" />

              <h3 className="mt-5 text-[22px] font-semibold leading-[1.2] tracking-[-0.022em] text-[#1d1d1f] sm:text-[26px]">
                Connect <span className="text-[#0e8a92]">your own AI agent</span> for $0
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
                Plug in your own MCP server, OpenAI or Anthropic API key, or self-hosted local
                models with granular mailbox permissions and human-in-the-loop safety.
              </p>

              <div className="mt-6 inline-flex flex-wrap gap-1.5 rounded-full border border-white/70 bg-white/45 p-1">
                {(
                  [
                    ['mcp', 'MCP Bridge'],
                    ['api', 'Own API Key'],
                    ['local', 'Private Model'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPreset(id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                      preset === id
                        ? 'bg-white text-[#1d1d1f] shadow-sm'
                        : 'text-[#515154] [@media(hover:hover)_and_(pointer:fine)]:hover:text-[#1d1d1f]'
                    } focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0066cc]`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className={`mt-5 rounded-2xl p-5 font-mono text-xs leading-relaxed text-[#1d1d1f] ${MIST_SHEET}`}>
                {preset === 'mcp' && (
                  <div className="space-y-1">
                    <p className="text-[#515154]">// Model Context Protocol</p>
                    <p>server: &quot;https://agents.yourcompany.uk/mcp&quot;</p>
                    <p>permissions: [&quot;support@:read&quot;, &quot;support@:draft&quot;]</p>
                    <p className="text-[#0e8a92]">require_human_send_approval: true</p>
                  </div>
                )}
                {preset === 'api' && (
                  <div className="space-y-1">
                    <p className="text-[#515154]">// Your Own Provider Key</p>
                    <p>provider: &quot;anthropic&quot; | &quot;openai&quot; | &quot;gemini&quot;</p>
                    <p>billing: &quot;your_provider_account&quot;</p>
                    <p className="text-[#0e8a92]">seat_limit: &quot;unlimited_team_accounts&quot;</p>
                  </div>
                )}
                {preset === 'local' && (
                  <div className="space-y-1">
                    <p className="text-[#515154]">// Private Self-Hosted Inference</p>
                    <p>endpoint: &quot;https://llm.internal.corp/v1&quot;</p>
                    <p>transport: &quot;mutual_tls_verified&quot;</p>
                    <p className="text-[#0e8a92]">external_data_egress: &quot;none&quot;</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-black/[0.06] pt-4 text-xs text-[#515154]">
              <span>Per-mailbox scoped tokens &amp; instant revoke</span>
              <span className="font-semibold text-[#0e8a92]">Open Standard</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
