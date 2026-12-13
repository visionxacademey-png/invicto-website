import { ArrowRight, Code2, Cpu, ShieldCheck, Zap } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { CAREER_OPENINGS, getWhatsAppUrl } from "@/data/siteData";

const CULTURE_PILLARS = [
  {
    icon: Code2,
    title: "Production Ownership",
    desc: "Ship real client software, cloud infrastructure, and enterprise platforms from day one.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Mindset",
    desc: "Build alongside offensive security engineers who care deeply about resilient architecture.",
  },
  {
    icon: Cpu,
    title: "Applied AI Innovation",
    desc: "Work directly with LLM orchestration, RAG pipelines, and intelligent automation.",
  },
  {
    icon: Zap,
    title: "High-Growth Environment",
    desc: "Collaborate in a fast-moving engineering team based in Kozhikode, Kerala.",
  },
];

export default function CareersPage() {
  return (
    <div className="w-full">
      <PageBanner
        eyebrow="Careers at INVICTO"
        title="Build Software, Cyber Defense & AI Systems That Matter"
        subtitle="Join our engineering, cybersecurity, and applied AI teams in Kozhikode to solve real technical challenges for modern enterprises."
      />

      {/* Open Roles */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal variant="clip-reveal">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              Open Engineering &amp; Security Roles
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Explore current roles across our Software, Cybersecurity, AI, and Cloud practices.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CAREER_OPENINGS.map((role, idx) => (
            <Reveal key={role.title} variant={idx % 2 === 0 ? "slide-left" : "slide-right"} delay={idx * 85}>
              <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-6 shadow-sm hover:shadow-md hover:border-indigo-300 card-interactive flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-[3px]">
                    {role.department}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {role.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <a
                    href={getWhatsAppUrl(`Hi INVICTO, I am interested in applying for the ${role.title} position.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-enterprise-dark"
                  >
                    <span>Apply via WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why Build With Us */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal variant="clip-reveal">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mb-7">
            Why Build With INVICTO?
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CULTURE_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="flip-up" delay={idx * 80}>
                <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-5 shadow-sm card-interactive group">
                  <div className="w-10 h-10 rounded-[4px] bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
