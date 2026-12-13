import Link from "next/link";
import { ArrowRight, Cpu, Rocket, ShieldCheck, Zap } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import ArchitectureVisual from "@/components/ArchitectureVisual";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { ABOUT_STATS } from "@/data/siteData";

const WHY_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Security First",
    desc: "Strong focus on protecting software, networks, and sensitive enterprise data.",
  },
  {
    icon: Zap,
    title: "Modern Engineering",
    desc: "We build with Next.js, cloud-native APIs, and resilient infrastructure.",
  },
  {
    icon: Cpu,
    title: "Applied AI Systems",
    desc: "Practical AI agents, private RAG search, and workflow automation built for production.",
  },
  {
    icon: Rocket,
    title: "Outcome Driven",
    desc: "Delivering measurable performance, reliability, and digital resilience for clients.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageBanner
        eyebrow="Who We Are"
        title="About INVICTO"
        subtitle="INVICTO is a software, cybersecurity, and AI engineering company focused on building secure, intelligent digital systems for modern businesses."
        ctaLabel="Connect with Us"
        ctaHref="/contact"
      />

      {/* Mission & Vision */}
      <section id="mission" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Reveal variant="slide-left">
              <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-6 shadow-sm card-interactive">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  Purpose
                </span>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  Our Mission
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  Engineer high-quality software platforms, proactive cybersecurity defenses, and reliable AI automation that accelerate client operations.
                </p>
              </div>
            </Reveal>

            <Reveal variant="flip-up" delay={100}>
              <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-6 shadow-sm card-interactive">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  Direction
                </span>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  Our Vision
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  To be a trusted technology partner recognized for software craftsmanship, zero-trust cybersecurity, and enterprise AI innovation.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delay={140} className="lg:col-span-5">
            <ArchitectureVisual compact />
          </Reveal>
        </div>
      </section>

      {/* Why Choose INVICTO */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Reveal variant="clip-reveal">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mb-7">
            Why Choose INVICTO?
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="zoom-in" delay={idx * 80}>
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

        {/* Stats Strip */}
        <Reveal variant="fade-up" delay={100}>
          <div className="mt-12 bg-hero-obsidian text-white rounded-[4px] p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 hero-beams-layer opacity-60 animate-beam-drift" />
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label} className="relative z-10">
                <div className="text-3xl sm:text-4xl font-bold tabular-nums">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs sm:text-sm text-indigo-200 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Link href="/ai-solutions" className="btn-enterprise-dark">
            <span>Explore AI Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/services" className="btn-enterprise-dark">
            <span>Explore all services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
