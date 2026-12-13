import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cloud,
  Code2,
  DatabaseZap,
  Lock,
  ShieldAlert,
  Smartphone,
  Terminal,
} from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import {
  AI_SERVICES,
  CYBERSECURITY_SERVICES,
  SOFTWARE_SERVICES,
  getWhatsAppUrl,
} from "@/data/siteData";

const SW_ICONS = [Code2, Smartphone, Terminal, Cloud];
const SEC_ICONS = [Terminal, ShieldAlert, Lock, CheckCircle2];
const AI_ICONS = [Bot, DatabaseZap, Terminal, ShieldAlert];

export default function ServicesPage() {
  return (
    <div className="w-full">
      <PageBanner
        eyebrow="What We Do"
        title="Software Engineering, Cybersecurity & AI Services"
        subtitle="We deliver scalable web, mobile, and cloud platforms alongside comprehensive cybersecurity audits and production-grade AI systems for modern enterprises."
        ctaLabel="Request a Consultation"
        ctaHref="/contact"
      />

      {/* Software Development */}
      <section id="software" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal variant="clip-reveal">
          <div className="max-w-xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Engineering Practice
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1">
              Software &amp; Cloud Engineering
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Modern digital products built with clean architecture, high performance, and long-term maintainability.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SOFTWARE_SERVICES.map((service, idx) => {
            const Icon = SW_ICONS[idx % SW_ICONS.length];
            return (
              <Reveal key={service.title} variant={idx % 2 === 0 ? "slide-left" : "slide-right"} delay={idx * 85}>
                <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-6 shadow-sm hover:shadow-md hover:border-indigo-300 card-interactive flex flex-col justify-between group">
                  <div>
                    <div className="w-12 h-12 rounded-[4px] bg-gradient-to-br from-[#0a1842] to-[#4f46e5] text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a
                      href={getWhatsAppUrl(
                        `Hi INVICTO, I am interested in your ${service.title} service.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 group/link"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Cybersecurity Services (Dark Obsidian Band) */}
      <section id="cybersecurity" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal variant="zoom-in">
          <div className="rounded-md bg-hero-obsidian text-white p-8 sm:p-12 relative overflow-hidden border border-indigo-500/20 shadow-xl">
            <div className="pointer-events-none absolute inset-0 hero-beams-layer opacity-60 animate-beam-drift" />
            <div className="relative z-10">
              <Reveal variant="clip-reveal">
                <div className="max-w-xl mb-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                    Security Practice
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mt-1">
                    Cybersecurity Services
                  </h2>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    Protect applications, networks, and sensitive data with proactive vulnerability testing and structured security hardening.
                  </p>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {CYBERSECURITY_SERVICES.map((service, idx) => {
                  const Icon = SEC_ICONS[idx % SEC_ICONS.length];
                  return (
                    <Reveal key={service.title} variant="flip-up" delay={idx * 90}>
                      <div className="h-full bg-white/5 backdrop-blur-md border border-white/15 rounded-[4px] p-6 hover:border-indigo-400/50 card-interactive group">
                        <div className="w-11 h-11 rounded-[4px] bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 flex items-center justify-center mb-4 group-hover:bg-indigo-500/40 transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                          {service.description}
                        </p>
                        <ul className="mt-4 space-y-1.5">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-2 text-xs text-indigo-100">
                              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* AI Services */}
      <section id="ai" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                AI Practice
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1">
                AI &amp; Intelligent Systems
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Practical AI agents, private RAG search, workflow automation, and LLM security governance tailored to your operations.
              </p>
            </div>
            <Link href="/ai-solutions" className="btn-enterprise-dark shrink-0">
              <span>Full AI Practice Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {AI_SERVICES.map((service, idx) => {
            const Icon = AI_ICONS[idx % AI_ICONS.length];
            return (
              <Reveal key={service.id} variant="zoom-in" delay={idx * 85}>
                <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-6 shadow-sm hover:shadow-md hover:border-indigo-300 card-interactive flex flex-col justify-between group">
                  <div>
                    <div className="w-12 h-12 rounded-[4px] bg-gradient-to-br from-[#0a1842] to-[#6d28d9] text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a
                      href={getWhatsAppUrl(
                        `Hi INVICTO, I am interested in your ${service.title} service.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 group/link"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal variant="fade-up">
          <div className="bg-white border border-slate-200/80 rounded-[4px] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm card-interactive">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Need a Custom Software, Security, or AI Solution?
              </h2>
              <p className="text-sm text-slate-600 mt-1.5">
                Let&apos;s build something intelligent, secure, and scalable together.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl("Hi INVICTO, I need a custom software, cybersecurity, or AI solution.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-enterprise-dark bg-[#0f172a] text-white hover:bg-indigo-700 border-transparent"
              >
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/contact" className="btn-enterprise-dark">
                <span>Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
