"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cpu,
  ExternalLink,
  Lock,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { getWhatsAppUrl } from "@/data/siteData";

const HERO_SLIDES = [
  {
    id: "sentinel-ai",
    headline: "INVICTO Sentinel AI, Built for Resilient Enterprise Operations",
    subtitle: "How INVICTO unites applied AI copilots with zero-trust engineering",
    ctaLabel: "Explore Sentinel AI",
    ctaHref: "/ai-solutions",
    image: "/images/tech-code-monitor.jpg",
    imageAlt: "Software engineering code monitors at INVICTO",
    caption: "Sentinel AI • 2026 Release",
  },
  {
    id: "cyber-defense",
    headline: "Proactive Cybersecurity & Penetration Testing at Scale",
    subtitle: "Hardening APIs, cloud perimeters, and critical infrastructure",
    ctaLabel: "Explore Cybersecurity",
    ctaHref: "/services#cybersecurity",
    image: "/images/case-study-cyber.jpg",
    imageAlt: "INVICTO Cybersecurity Operations Center",
    caption: "Zero-Trust Defense Series",
  },
  {
    id: "software-cloud",
    headline: "Full-Stack Software & Cloud Systems Engineered for Speed",
    subtitle: "Custom web, mobile, and resilient CI/CD delivery for modern teams",
    ctaLabel: "Explore Software Services",
    ctaHref: "/services#software",
    image: "/images/tech-server-blue.jpg",
    imageAlt: "Blue-lit cloud server racks and infrastructure",
    caption: "Cloud & Platform Engineering",
  },
];

const PRODUCT_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "AI Threat Triage",
    detail: "Automated API & network anomaly detection",
  },
  {
    icon: Bot,
    title: "Private RAG Copilot",
    detail: "Citation-backed search over internal docs",
  },
  {
    icon: Lock,
    title: "Zero-Trust Guardrails",
    detail: "Prompt-injection & PII protection built in",
  },
];

export default function SpotlightBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const slide = HERO_SLIDES[activeSlide];
  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="relative">
      {/* Top Executive Deep-Navy Hero Slider (matching reference design) */}
      <div className="bg-spotlight-navy text-white pt-28 pb-20 sm:pt-32 sm:pb-24 relative overflow-hidden">
        {/* Subtle vertical architectural glass bands on far left matching reference */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-72 sm:w-96 flex opacity-35">
          <div className="w-12 sm:w-20 h-full bg-gradient-to-b from-white/15 via-blue-400/10 to-transparent border-r border-white/10" />
          <div className="w-24 sm:w-36 h-full bg-gradient-to-b from-blue-300/10 via-indigo-400/5 to-transparent border-r border-white/5" />
          <div className="w-20 sm:w-28 h-full bg-gradient-to-b from-white/5 to-transparent" />
        </div>

        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[290px] sm:min-h-[320px]">
            {/* Left Copy + Solid White Rectangular CTA */}
            <div key={`copy-${slide.id}`} className="lg:col-span-6 space-y-5">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-normal leading-[1.15] tracking-tight text-white animate-slide-text">
                {slide.headline}
              </h1>
              <p className="text-sm sm:text-[15px] text-blue-100/90 max-w-lg leading-relaxed animate-slide-text-delay">
                {slide.subtitle}
              </p>
              <div className="pt-2 animate-slide-cta">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2.5 bg-white text-slate-900 hover:bg-blue-50 px-5 py-2.5 rounded-[4px] text-xs sm:text-[13.5px] font-medium shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span>{slide.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-700" />
                </Link>
              </div>
            </div>

            {/* Right Angled Showcase Card + Edition Caption */}
            <div key={`media-${slide.id}`} className="lg:col-span-6 flex flex-col items-center lg:items-end animate-slide-media">
              <div className="w-full max-w-[490px] animate-float-slow">
                <div className="relative rounded-[4px] overflow-hidden shadow-[0_28px_60px_-15px_rgba(2,6,23,0.65)] border border-white/15 transform lg:rotate-[-2.5deg] hover:rotate-0 transition-transform duration-500 bg-[#081338]">
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className="w-full h-[230px] sm:h-[285px] object-cover transition-opacity duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#061238]/30 via-transparent to-white/10" />
                </div>
                <div className="mt-3 text-right text-[11px] sm:text-xs text-blue-100/80 font-normal tracking-wide">
                  {slide.caption}
                </div>
              </div>
            </div>
          </div>

          {/* Slider Indicator Bars + Controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${s.headline}`}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-10 bg-white"
                        : "w-5 bg-white/30 hover:bg-white/55"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="w-7 h-7 rounded-[3px] border border-white/25 bg-white/5 hover:bg-white/15 text-white/85 flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="w-7 h-7 rounded-[3px] border border-white/25 bg-white/5 hover:bg-white/15 text-white/85 flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? "Pause slider" : "Play slider"}
                className="w-7 h-7 rounded-[3px] border border-white/25 bg-white/5 hover:bg-white/15 text-white/85 flex items-center justify-center transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-3 h-3" />
                ) : (
                  <Play className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating New AI Product Spotlight Card (overlapping bottom of Spotlight) */}
      <div
        id="featured-product"
        className="max-w-[1140px] mx-auto px-4 sm:px-6 -mt-10 relative z-20"
      >
        <Reveal variant="zoom-in" delay={120}>
          <div className="bg-white/95 backdrop-blur-md border border-indigo-100 shadow-[0_18px_45px_-15px_rgba(30,41,59,0.18)] rounded-xl p-5 sm:p-7 card-interactive">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left Product Intro */}
              <div className="lg:col-span-5 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/70">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>New Product Launch • 2026</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  INVICTO{" "}
                  <span className="bg-gradient-to-r from-[#1d4ed8] via-[#6d28d9] to-[#1d4ed8] bg-clip-text text-transparent animate-gradient-text">
                    Sentinel AI
                  </span>
                </h2>
                <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                  Our unified enterprise AI copilot &amp; security intelligence suite—combining private RAG knowledge search with automated vulnerability triage.
                </p>
              </div>

              {/* Middle 3 Capability Tiles */}
              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                {PRODUCT_HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Reveal key={item.title} variant="slide-right" delay={180 + idx * 80}>
                      <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/70 hover:border-indigo-300 hover:bg-white transition-all">
                        <div className="w-8 h-8 rounded-md bg-indigo-600/10 text-indigo-700 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              {/* Right Actions */}
              <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2.5 lg:items-end justify-center">
                <Link
                  href="/ai-solutions"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto lg:w-full px-4 py-2.5 rounded-[4px] bg-[#07163d] text-white text-xs sm:text-sm font-semibold hover:bg-[#1d4ed8] transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  <Cpu className="w-4 h-4" />
                  <span>Explore Sentinel AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href={getWhatsAppUrl(
                    "Hi INVICTO, I would like to book a demo of INVICTO Sentinel AI."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-enterprise-dark justify-center w-full sm:w-auto lg:w-full text-xs sm:text-sm"
                >
                  <span>Request a Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
