import { Bot, Cpu, Lock, ShieldCheck, Terminal } from "lucide-react";
import Reveal from "@/components/Reveal";

interface ArchitectureVisualProps {
  compact?: boolean;
}

export default function ArchitectureVisual({ compact = false }: ArchitectureVisualProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[4px] border border-indigo-200/70 bg-gradient-to-br from-[#07163d] via-[#171d5c] to-[#4c1d95] text-white shadow-xl ${
        compact ? "h-[270px] p-5" : "h-[360px] sm:h-[400px] p-6 sm:p-8"
      } flex flex-col justify-between`}
    >
      {/* Ambient magenta/cyan/indigo glow matching reference palette */}
      <div className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-fuchsia-500/25 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-sky-400/25 blur-3xl animate-pulse" />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top Header Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[3px] bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wider uppercase text-indigo-100">
          <Terminal className="w-3.5 h-3.5 text-sky-300" />
          <span>INVICTO Core Stack</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[11px] text-emerald-200 font-medium">Zero-Trust Ready</span>
        </div>
      </div>

      {/* Center Interactive-Style Architecture Layers */}
      <div className="relative z-10 space-y-3 my-auto">
        <Reveal variant="slide-right" delay={80}>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[4px] p-3.5 flex items-center justify-between gap-3 card-interactive">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[3px] bg-indigo-500/35 border border-indigo-300/30 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-sky-200" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold">Applied AI &amp; RAG Engine</div>
                <div className="text-[11px] text-indigo-200/80">
                  Agents, semantic retrieval &amp; workflow guardrails
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-400/20 text-sky-200 border border-sky-300/30">
              AI Layer
            </span>
          </div>
        </Reveal>

        <Reveal variant="slide-right" delay={180}>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[4px] p-3.5 flex items-center justify-between gap-3 card-interactive">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[3px] bg-fuchsia-500/30 border border-fuchsia-300/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-fuchsia-200" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold">Cybersecurity &amp; OffSec</div>
                <div className="text-[11px] text-indigo-200/80">
                  Penetration testing, network defense &amp; audits
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-fuchsia-400/20 text-fuchsia-200 border border-fuchsia-300/30">
              Security
            </span>
          </div>
        </Reveal>

        <Reveal variant="slide-right" delay={280}>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[4px] p-3.5 flex items-center justify-between gap-3 card-interactive">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[3px] bg-emerald-500/25 border border-emerald-300/30 flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold">Software &amp; Cloud Systems</div>
                <div className="text-[11px] text-indigo-200/80">
                  Next.js platforms, mobile apps &amp; CI/CD pipelines
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-200 border border-emerald-300/30">
              Scale
            </span>
          </div>
        </Reveal>
      </div>

      {/* Footer Strip */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-indigo-200/90 pt-2 border-t border-white/15">
        <span className="inline-flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-sky-300" />
          <span>Encrypted • Audited • Resilient</span>
        </span>
        <span className="font-mono text-sky-200">v2026.1</span>
      </div>
    </div>
  );
}
