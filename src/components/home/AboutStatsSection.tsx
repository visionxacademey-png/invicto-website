import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import ArchitectureVisual from "@/components/ArchitectureVisual";
import Reveal from "@/components/Reveal";
import { ABOUT_STATS } from "@/data/siteData";

export default function AboutStatsSection() {
  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Split Hero: Ready for Now. Built for What's Next. */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal variant="slide-left" className="lg:col-span-6 space-y-5">
          <h2 className="text-3xl sm:text-[38px] font-semibold leading-[1.16] tracking-tight text-slate-900">
            Ready for Now.
            <br />
            Built for What&apos;s Next.
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-lg">
            INVICTO is committed to using our software engineering expertise, cybersecurity discipline, and applied AI ecosystem to empower enterprises on their digital transformation journeys.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-lg">
            We harness modern cloud architectures, ethical hacking practices, and production AI systems to drive resilient outcomes—at speed and scale.
          </p>
          <div className="pt-2">
            <Link href="/about" className="btn-enterprise-dark">
              <span>Learn what we can do for you</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        {/* Enterprise Software / Cyber / AI Architecture Panel */}
        <Reveal variant="slide-right" delay={120} className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-[480px]">
            <ArchitectureVisual />
          </div>
        </Reveal>
      </div>

      {/* 4-Metric Bottom Strip with Animated Count-Up */}
      <div className="mt-14 pt-10 border-t border-slate-300/60 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {ABOUT_STATS.map((stat, idx) => (
          <Reveal key={stat.label} variant="zoom-in" delay={idx * 90}>
            <div className="space-y-1.5">
              <div className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 tabular-nums">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="text-xs sm:text-sm text-slate-600 font-medium">
                {stat.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
