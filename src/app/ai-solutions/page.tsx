import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, DatabaseZap, ShieldCheck, Workflow } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { AI_SERVICES, getWhatsAppUrl } from "@/data/siteData";

const AI_ICONS = [Bot, DatabaseZap, Workflow, ShieldCheck];

export default function AISolutionsPage() {
  return (
    <div className="w-full">
      <PageBanner
        eyebrow="INVICTO AI Practice"
        title="Applied AI Systems, Agents & Enterprise Automation"
        subtitle="Move beyond prototypes. INVICTO engineers private RAG knowledge search, custom AI copilots, automated operational workflows, and LLM security guardrails."
        ctaLabel="Discuss an AI Project"
        ctaHref="/contact"
      />

      {/* AI Capabilities Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal variant="clip-reveal">
          <div className="max-w-xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Production AI Engineering
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1">
              AI Capabilities Built for Real Enterprises
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Every AI system we deliver is paired with strict access control, evaluation benchmarks, and reliable integration into your software stack.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AI_SERVICES.map((service, idx) => {
            const Icon = AI_ICONS[idx % AI_ICONS.length];
            return (
              <Reveal key={service.id} variant={idx % 2 === 0 ? "flip-up" : "zoom-in"} delay={idx * 90}>
                <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-indigo-300 card-interactive flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-11 h-11 rounded-[4px] bg-gradient-to-br from-[#0a1842] to-[#4f46e5] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-[3px] bg-indigo-50 text-indigo-700">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100">
                    <a
                      href={getWhatsAppUrl(
                        `Hi INVICTO, I would like to discuss ${service.title} for our organization.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-enterprise-dark"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Security + AI Architecture Banner */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal variant="zoom-in">
          <div className="rounded-md bg-hero-obsidian text-white p-8 sm:p-12 relative overflow-hidden border border-indigo-500/20 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="pointer-events-none absolute inset-0 hero-beams-layer opacity-60 animate-beam-drift" />
            <div className="relative z-10 max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                AI + Cybersecurity Together
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Need AI Deployed Inside a Hardened Security Perimeter?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Unlike standalone AI agencies, INVICTO pairs full-stack engineering with offensive cybersecurity testing—protecting prompts, APIs, vector stores, and user permissions end to end.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3 shrink-0">
              <Link href="/services#cybersecurity" className="btn-enterprise-light">
                <span>Explore AI &amp; Cyber Security</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
