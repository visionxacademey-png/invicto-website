"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Lock,
  Quote,
  Shield,
  Terminal,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  CAPABILITY_STANDARDS,
  CLIENT_STORIES,
  TECH_STACK_BADGES,
} from "@/data/siteData";

export default function RecognitionAndTestimonials() {
  const [storyIndex, setStoryIndex] = useState(0);
  const currentStory = CLIENT_STORIES[storyIndex];

  const prevStory = () =>
    setStoryIndex((prev) => (prev - 1 + CLIENT_STORIES.length) % CLIENT_STORIES.length);
  const nextStory = () =>
    setStoryIndex((prev) => (prev + 1) % CLIENT_STORIES.length);

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
      {/* Sub-Section A: Capabilities & Engineering Standards */}
      <div className="space-y-8">
        <Reveal variant="clip-reveal">
          <div className="max-w-xl space-y-2">
            <h2 className="text-3xl sm:text-[34px] font-semibold leading-[1.18] tracking-tight text-slate-900">
              Engineering Standards for
              <br />
              Sustained Excellence
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our core domains and technical stacks reflect a relentless focus on secure software delivery, proactive cyber defense, and reliable enterprise AI.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 3 Highlight Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            {CAPABILITY_STANDARDS.map((item, idx) => (
              <Reveal key={item.title} variant="slide-left" delay={idx * 90}>
                <Link
                  href={item.href}
                  className="group bg-white border border-slate-200/80 rounded-[4px] p-5 shadow-sm hover:shadow-md hover:border-indigo-300 card-interactive flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-indigo-700 uppercase tracking-wider">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900 leading-snug group-hover:text-indigo-700 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-700 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Right: 3x3 Clean Stack & Practice Badge Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {TECH_STACK_BADGES.map((badge, idx) => {
              const Icons = [Cpu, Terminal, Shield, Lock, CheckCircle2];
              const Icon = Icons[idx % Icons.length];
              return (
                <Reveal key={badge.name} variant="zoom-in" delay={idx * 55}>
                  <div className="group bg-white/90 border border-slate-200/80 rounded-[4px] p-4 flex flex-col items-center justify-center text-center min-h-[104px] shadow-sm hover:border-indigo-300 hover:shadow-md card-interactive">
                    <div className="w-8 h-8 rounded bg-indigo-50 text-indigo-700 flex items-center justify-center mb-2 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs sm:text-[13px] font-semibold text-slate-900">
                      {badge.name}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 mt-0.5">
                      {badge.category}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sub-Section B: Hear from Our Clients */}
      <div className="pt-10 border-t border-slate-300/60">
        <Reveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="text-3xl sm:text-[34px] font-semibold tracking-tight text-slate-900">
              Hear from Our Clients
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span>
                {storyIndex + 1} / {CLIENT_STORIES.length}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Quote Column */}
          <div key={`quote-${storyIndex}`} className="lg:col-span-7 space-y-5 animate-slide-text">
            <Quote className="w-9 h-9 text-indigo-700 fill-indigo-700/15" />
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed min-h-[105px]">
              {currentStory.quote}
            </p>
            <div className="pt-3 flex items-center gap-4">
              <span className="text-xs font-extrabold tracking-widest uppercase text-indigo-800 bg-indigo-100/80 px-2.5 py-1 rounded-[3px]">
                {currentStory.division}
              </span>
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  {currentStory.author}
                </div>
                <div className="text-xs text-slate-500">{currentStory.role}</div>
              </div>
            </div>
          </div>

          {/* Visual Blueprint + Carousel Controls */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] rounded-[4px] overflow-hidden shadow-lg bg-slate-900 border border-slate-200">
              <img
                key={`img-${storyIndex}`}
                src={currentStory.image}
                alt={currentStory.division}
                className="w-full h-[270px] sm:h-[290px] object-cover animate-slide-media"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-24 text-white">
                <div className="text-[10px] font-bold tracking-widest uppercase text-indigo-300">
                  {currentStory.division}
                </div>
                <div className="text-xs font-medium text-slate-100 mt-0.5 truncate">
                  {currentStory.role}
                </div>
              </div>
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevStory}
                  aria-label="Previous story"
                  className="w-8 h-8 rounded-[3px] bg-white/95 border border-slate-200 text-slate-800 hover:bg-slate-900 hover:text-white flex items-center justify-center shadow transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextStory}
                  aria-label="Next story"
                  className="w-8 h-8 rounded-[3px] bg-white/95 border border-slate-200 text-slate-800 hover:bg-slate-900 hover:text-white flex items-center justify-center shadow transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
