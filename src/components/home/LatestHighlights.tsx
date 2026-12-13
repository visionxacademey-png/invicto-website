import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { LATEST_HIGHLIGHTS } from "@/data/siteData";

export default function LatestHighlights() {
  return (
    <section id="highlights" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Reveal variant="clip-reveal">
        <div className="flex items-end justify-between mb-7">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Latest Highlights
          </h2>
          <Link
            href="/services"
            className="text-xs sm:text-sm font-medium text-indigo-700 hover:text-indigo-900 inline-flex items-center gap-1 group"
          >
            <span>Explore all capabilities</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>

      {/* 3-Column Bento Grid matching reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Column 1 (Left): Top Image Feature + Bottom Quote Card */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <Reveal variant="slide-left" delay={60}>
            <Link
              href={LATEST_HIGHLIGHTS.featuredLeft.href}
              className="group bg-white border border-slate-200/80 rounded-[4px] overflow-hidden shadow-sm hover:shadow-md card-interactive flex flex-col"
            >
              <div className="h-44 overflow-hidden bg-slate-900">
                <img
                  src={LATEST_HIGHLIGHTS.featuredLeft.image}
                  alt={LATEST_HIGHLIGHTS.featuredLeft.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                    {LATEST_HIGHLIGHTS.featuredLeft.tag}
                  </span>
                  <h3 className="mt-1.5 text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug group-hover:text-indigo-700 transition-colors">
                    {LATEST_HIGHLIGHTS.featuredLeft.title}
                  </h3>
                </div>
                <div className="mt-4 flex justify-end text-slate-500 group-hover:text-indigo-700">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </Reveal>

          <Reveal variant="flip-up" delay={140} className="flex-1 flex">
            <Link
              href={LATEST_HIGHLIGHTS.quoteCard.href}
              className="group bg-white border border-slate-200/80 rounded-[4px] p-5 shadow-sm hover:shadow-md card-interactive flex flex-col justify-between flex-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-[4px] bg-gradient-to-br from-[#07163d] via-[#1b2b6b] to-[#4f46e5] text-white flex items-center justify-center shrink-0 shadow-inner">
                  <ShieldCheck className="w-6 h-6 text-indigo-200" />
                </div>
                <div>
                  <p className="text-xs sm:text-[13px] font-medium text-slate-800 leading-relaxed">
                    {LATEST_HIGHLIGHTS.quoteCard.quote}
                  </p>
                  <p className="mt-2 text-[11px] text-slate-500 font-medium">
                    {LATEST_HIGHLIGHTS.quoteCard.source}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-end text-slate-400 group-hover:text-indigo-700">
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </Reveal>
        </div>

        {/* Column 2 (Center): Tall Featured Card */}
        <Reveal variant="zoom-in" delay={120} className="lg:col-span-4">
          <div className="h-full bg-white border border-slate-200/80 rounded-[4px] overflow-hidden shadow-sm hover:shadow-md card-interactive flex flex-col group">
            <div className="h-60 sm:h-64 overflow-hidden bg-indigo-900">
              <img
                src={LATEST_HIGHLIGHTS.featuredCenter.image}
                alt="INVICTO AI Practice Code Architecture"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                  {LATEST_HIGHLIGHTS.featuredCenter.title}
                </h3>
                <p className="mt-3 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  {LATEST_HIGHLIGHTS.featuredCenter.description}
                </p>
              </div>
              <div className="mt-5">
                <Link
                  href={LATEST_HIGHLIGHTS.featuredCenter.href}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-700 hover:text-indigo-900 group/link"
                >
                  <span>Read more</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Column 3 (Right): 4 Stacked Feed Cards */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-3.5">
          {LATEST_HIGHLIGHTS.feed.map((item, idx) => (
            <Reveal key={item.title} variant="slide-right" delay={100 + idx * 80} className="flex-1 flex">
              <Link
                href={item.href}
                className="group w-full bg-white border border-slate-200/80 rounded-[4px] p-4 shadow-sm hover:shadow-md hover:border-indigo-200 card-interactive flex items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
                    <span className="text-indigo-700 font-semibold">{item.category}</span>
                    <span>•</span>
                    <span>{item.date}</span>
                  </div>
                  <h4 className="mt-1 text-[13px] sm:text-sm font-semibold text-slate-900 leading-snug group-hover:text-indigo-700 transition-colors">
                    {item.title}
                  </h4>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-700 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
