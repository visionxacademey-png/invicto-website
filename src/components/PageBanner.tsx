import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: PageBannerProps) {
  return (
    <section className="bg-spotlight-navy text-white pt-28 pb-14 sm:pt-32 sm:pb-18 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-beams-layer opacity-40 animate-beam-drift" />
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-indigo-300 bg-white/10 px-2.5 py-1 rounded-[3px] animate-slide-text">
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-tight animate-slide-text-delay">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-blue-100/85 leading-relaxed animate-slide-cta">
            {subtitle}
          </p>
          {ctaLabel && ctaHref && (
            <div className="pt-2 animate-slide-cta">
              <Link href={ctaHref} className="btn-enterprise-light">
                <span>{ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
