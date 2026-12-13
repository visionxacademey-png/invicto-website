"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import { HERO_TABS } from "@/data/siteData";

export default function HeroTabsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_TABS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const activeTab = HERO_TABS[activeIndex];

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14">
      <Reveal variant="zoom-in">
        <div className="relative rounded-md overflow-hidden bg-hero-obsidian text-white shadow-2xl border border-indigo-500/20">
          {/* Animated Diagonal Violet / Blue Light Beam Layer */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeTab.beamAccent} opacity-80 transition-all duration-700`}
          />
          <div className="pointer-events-none absolute inset-0 hero-beams-layer opacity-90 animate-beam-drift" />

          {/* Content Body */}
          <div className="relative z-10 px-6 sm:px-12 lg:px-16 pt-12 sm:pt-16 pb-12 min-h-[420px] flex flex-col justify-between">
            <div key={activeTab.id} className="max-w-xl space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-tight whitespace-pre-line animate-slide-text">
                {activeTab.headline}
              </h2>

              <div className="space-y-3.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed animate-slide-text-delay">
                {activeTab.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="pt-3 animate-slide-cta">
                <Link href={activeTab.ctaHref} className="btn-enterprise-light">
                  <span>{activeTab.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Bottom Tab Bar */}
            <div className="mt-12 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6 sm:gap-9">
                {HERO_TABS.map((tab, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative pb-1.5 pt-2 text-xs sm:text-sm font-medium transition-colors ${
                        active ? "text-white" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span
                        className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-300 ${
                          active ? "bg-indigo-400" : "bg-transparent"
                        }`}
                      />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? "Pause showcase rotation" : "Play showcase rotation"}
                className="w-8 h-8 rounded-[3px] border border-white/25 flex items-center justify-center text-white/80 hover:text-white hover:border-white/60 transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
