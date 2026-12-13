import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const PRACTICE_PANELS = [
  {
    role: "Full-Stack Engineering",
    subtitle: "Next.js, React, APIs & Mobile",
    image: "/images/tech-laptop-coding.jpg",
    tag: "Software",
  },
  {
    role: "Cybersecurity & OffSec",
    subtitle: "Ethical Hacking, Audits & Defense",
    image: "/images/tech-server-blue.jpg",
    tag: "Security",
  },
  {
    role: "Cloud & DevOps",
    subtitle: "CI/CD, Containers & Resilience",
    image: "/images/tech-datacenter-rack.jpg",
    tag: "Infrastructure",
  },
  {
    role: "Applied AI & Agents",
    subtitle: "Private RAG, LLMs & Automation",
    image: "/images/tech-programming-screen.jpg",
    tag: "AI Practice",
  },
];

export default function CareerCollageSection() {
  return (
    <section className="pt-16">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal variant="clip-reveal">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <h2 className="text-3xl sm:text-[36px] font-semibold tracking-tight text-slate-900">
              Supercharge Your Career with Us
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              At INVICTO, we engineer software, cybersecurity, and AI systems that power modern businesses. Join our team if you love solving complex technical problems and shipping resilient products.
            </p>
          </div>
        </Reveal>

        {/* 4-Panel Software & Tech Practice Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PRACTICE_PANELS.map((panel, idx) => (
            <Reveal key={panel.role} variant="flip-up" delay={idx * 90}>
              <Link
                href="/careers"
                className="group relative block h-[240px] sm:h-[290px] rounded-[4px] overflow-hidden shadow-md bg-[#061230] border border-slate-200/30 card-interactive"
              >
                <img
                  src={panel.image}
                  alt={panel.role}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03081a]/95 via-[#03081a]/30 to-transparent" />

                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-slate-900/80 text-sky-200 border border-white/15 backdrop-blur-sm">
                  {panel.tag}
                </span>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <div className="text-sm sm:text-base font-semibold leading-snug">
                    {panel.role}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    {panel.subtitle}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom "Find Your Spark at INVICTO" Strip */}
      <div className="mt-8 bg-white/85 backdrop-blur-sm border-t border-slate-200/80">
        <Reveal variant="fade-up">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-slate-900">
              Find Your Spark at INVICTO
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/careers" className="btn-enterprise-dark">
                <span>Explore careers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-enterprise-dark">
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
