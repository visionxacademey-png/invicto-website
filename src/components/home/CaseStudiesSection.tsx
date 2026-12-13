"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CASE_STUDIES } from "@/data/siteData";

export default function CaseStudiesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CASE_STUDIES[activeIdx];

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % CASE_STUDIES.length);
  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);

  return (
    <section id="case-studies" className="bg-case-slate py-16 sm:py-20 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Title & CTA */}
        <Reveal variant="slide-left" className="lg:col-span-4 space-y-5">
          <h2 className="text-3xl sm:text-[36px] font-semibold tracking-tight text-slate-900">
            Case Studies
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed max-w-sm">
            Explore how INVICTO delivers hardened software systems, cybersecurity audits, and production AI workflows.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <Link href="/services" className="btn-enterprise-dark bg-white/40">
              <span>See all solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex items-center gap-2 pt-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case study"
              className="w-9 h-9 rounded-[3px] border border-slate-400/80 bg-white/60 hover:bg-slate-900 hover:text-white flex items-center justify-center text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case study"
              className="w-9 h-9 rounded-[3px] border border-slate-400/80 bg-white/60 hover:bg-slate-900 hover:text-white flex items-center justify-center text-slate-800 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium text-slate-600 ml-2">
              {activeIdx + 1} of {CASE_STUDIES.length}
            </span>
          </div>
        </Reveal>

        {/* Right 3D-Inspired Stacked Deck */}
        <Reveal variant="slide-right" delay={100} className="lg:col-span-8">
          <div className="relative flex items-center justify-end">
            {/* Back Depth Cards */}
            <div className="hidden sm:block absolute left-4 lg:left-8 top-6 bottom-6 w-20 bg-slate-700/40 rounded-[4px] border border-white/20 backdrop-blur-sm transition-transform duration-500" />
            <div className="hidden sm:block absolute left-10 lg:left-16 top-3 bottom-3 w-20 bg-slate-800/55 rounded-[4px] border border-white/25 backdrop-blur-sm transition-transform duration-500" />

            {/* Active Foreground Card */}
            <div className="relative w-full sm:w-[86%] rounded-[4px] overflow-hidden shadow-2xl border border-white/40 bg-slate-900 card-interactive">
              <div className="relative h-[260px] sm:h-[310px]">
                <img
                  key={`cs-img-${activeIdx}`}
                  src={active.image}
                  alt={active.title}
                  className="w-full h-full object-cover animate-slide-media"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-[3px] bg-slate-900/85 text-white text-[11px] font-semibold">
                    {active.tag}
                  </span>
                  <span className="px-2.5 py-1 rounded-[3px] bg-indigo-600/90 text-white text-[11px] font-semibold">
                    {active.metric}
                  </span>
                </div>
              </div>

              {/* Frosted White Caption Footer */}
              <div key={`cs-copy-${activeIdx}`} className="bg-white/95 backdrop-blur-md p-6 border-t border-slate-200 animate-slide-text">
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">
                  {active.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {active.summary}
                </p>
                <div className="mt-4">
                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-700 hover:text-indigo-900 group"
                  >
                    <span>Read more</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
