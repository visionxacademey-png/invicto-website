import Link from "next/link";
import { ArrowRight, Cloud, Code2, Cpu, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { GROWTH_PILLARS } from "@/data/siteData";

const ICON_MAP = {
  sparkles: Cpu,
  shield: ShieldCheck,
  code: Code2,
  cloud: Cloud,
};

export default function GrowthPillarsSection() {
  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Sticky Headline */}
        <Reveal variant="slide-left" className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <h2 className="text-3xl sm:text-[36px] font-semibold leading-[1.18] tracking-tight text-slate-900">
            Driving Your Growth:
            <br />
            Technology is Our Engine,
            <br />
            Innovation Our Fuel
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-md">
            Whether you are building custom software products, scaling cloud infrastructure, hardening cybersecurity defenses, or deploying AI-led automation, our engineering practices are built to take you further, faster.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link href="/services" className="btn-enterprise-dark">
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/ai-solutions" className="btn-enterprise-dark">
              <span>AI Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* Right Stacked Pillar Cards */}
        <div className="lg:col-span-7 space-y-4">
          {GROWTH_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon as keyof typeof ICON_MAP] || Code2;
            return (
              <Reveal key={pillar.id} variant="flip-up" delay={idx * 95}>
                <Link
                  href={pillar.href}
                  className="group bg-white border border-slate-200/80 rounded-[4px] p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-indigo-300 card-interactive flex items-center gap-5"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-[4px] bg-gradient-to-br from-[#0a1842] via-[#1b2b6b] to-[#4f46e5] text-white flex items-center justify-center shrink-0 shadow-inner relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.25),transparent_65%)]" />
                    <Icon className="w-8 h-8 relative z-10 stroke-[1.75]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-700 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
