"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { CONTACT_INFO, getWhatsAppUrl } from "@/data/siteData";

const SERVICES_DROPDOWN = [
  {
    title: "Software Engineering",
    desc: "Web Platforms, Mobile Apps, Custom Software & Cloud",
    href: "/services#software",
    icon: Code2,
  },
  {
    title: "Cybersecurity Services",
    desc: "Ethical Hacking, Network Security, Data Protection & Audits",
    href: "/services#cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "AI & Intelligent Systems",
    desc: "Custom AI Agents, Private RAG Search & Workflow Automation",
    href: "/ai-solutions",
    icon: Cpu,
  },
  {
    title: "Cloud & DevOps",
    desc: "Resilient Infrastructure, CI/CD Pipelines & Hardening",
    href: "/services#software",
    icon: Cloud,
  },
];

const MOBILE_NAV_LINKS = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "AI Solutions", href: "/ai-solutions" },
  { num: "03", label: "Case Studies", href: "/#case-studies" },
  { num: "04", label: "Who We Are", href: "/about" },
  { num: "05", label: "Careers", href: "/careers" },
  { num: "06", label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll and listen for Escape when full-screen menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const linkClass = (href: string) =>
    `text-[13.5px] font-medium whitespace-nowrap transition-colors flex items-center gap-1 py-1 ${
      pathname === href
        ? "text-[#1d4ed8] font-semibold"
        : "text-slate-900 hover:text-[#1d4ed8]"
    }`;

  return (
    <>
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none animate-nav-enter">
        <div
          className={`pointer-events-auto max-w-[1320px] mx-auto h-[54px] px-4 sm:px-6 rounded-[8px] flex items-center justify-between gap-4 transition-all duration-300 backdrop-blur-2xl backdrop-saturate-150 border ${
            scrolled
              ? "bg-white/90 border-slate-200/85 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.22)]"
              : "bg-[#e2e8f4]/80 border-white/60 shadow-[0_8px_30px_-8px_rgba(7,22,61,0.22)]"
          }`}
        >
          {/* Brand Wordmark */}
          <Link href="/" className="flex items-center shrink-0">
            <span className="text-[22px] font-extrabold tracking-tight text-[#1d4ed8]">
              INVICTO
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-7"
            onMouseLeave={() => setServicesOpen(false)}
          >
            {/* Dropdown: What We Do */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
            >
              <Link href="/services" className={linkClass("/services")}>
                <span>What We Do</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
              </Link>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-3 w-[360px] animate-dropdown-enter">
                  <div className="bg-white/90 backdrop-blur-2xl backdrop-saturate-150 border border-white/75 shadow-[0_18px_45px_-12px_rgba(7,22,61,0.22)] ring-1 ring-slate-900/5 rounded-lg p-2.5 space-y-1">
                    {SERVICES_DROPDOWN.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setServicesOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-md hover:bg-blue-50/75 transition-colors"
                        >
                          <div className="w-8 h-8 rounded bg-blue-600/10 text-[#1d4ed8] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-600 leading-relaxed">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link href="/ai-solutions" className={linkClass("/ai-solutions")}>
              AI Solutions
            </Link>

            <Link
              href="/#case-studies"
              className="text-[13.5px] font-medium whitespace-nowrap text-slate-900 hover:text-[#1d4ed8] transition-colors py-1"
            >
              Case Studies
            </Link>

            <Link href="/about" className={linkClass("/about")}>
              Who We Are
            </Link>

            <Link href="/careers" className={linkClass("/careers")}>
              Careers
            </Link>

            <Link href="/contact" className={linkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Desktop Right Utility Icons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <span className="inline-flex items-center gap-1 text-slate-800 px-1.5 py-1">
              <Globe className="w-4 h-4" />
              <ChevronDown className="w-3 h-3 text-slate-600" />
            </span>
            <a
              href={getWhatsAppUrl(
                "Hi INVICTO, I would like to discuss a software, cybersecurity, or AI project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with INVICTO on WhatsApp"
              title="Chat with INVICTO"
              className="w-9 h-9 rounded-[4px] bg-white text-slate-900 hover:bg-[#1d4ed8] hover:text-white border border-white/80 shadow-sm flex items-center justify-center transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Quick Chat + Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={getWhatsAppUrl(
                "Hi INVICTO, I would like to discuss a software, cybersecurity, or AI project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with INVICTO on WhatsApp"
              className="w-9 h-9 rounded-[6px] bg-white/90 text-[#1d4ed8] border border-white/80 shadow-xs flex items-center justify-center active:scale-95 transition-transform"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label="Open navigation menu"
              className="w-9 h-9 rounded-[6px] flex items-center justify-center border bg-white/80 text-slate-900 border-white/75 hover:bg-white transition-all active:scale-95"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[60] lg:hidden bg-[#051030]/96 backdrop-blur-2xl text-white flex flex-col overflow-hidden animate-dropdown-enter"
        >
          {/* Ambient Glow + Diagonal Beams */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-violet-600/25 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 hero-beams-layer opacity-40" />

          {/* Top Bar Inside Full-Screen Menu */}
          <div className="relative z-10 flex items-center justify-between px-5 sm:px-8 h-16 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="text-[22px] font-extrabold tracking-tight text-white"
              >
                INVICTO
              </Link>
              <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded bg-white/10 text-indigo-200 border border-white/15">
                Software • Cyber • AI
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 flex items-center justify-center transition-colors active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Editorial Navigation Body */}
          <div className="relative z-10 flex-1 overflow-y-auto px-5 sm:px-8 py-6 flex flex-col justify-between gap-8">
            <div className="space-y-2">
              {/* Home Link */}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center justify-between py-3 border-b border-white/10 animate-slide-text ${
                  pathname === "/" ? "text-sky-300" : "text-white hover:text-sky-200"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-mono text-indigo-300/80">01</span>
                  <span className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    Home
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-sky-300 group-hover:translate-x-1 transition-all" />
              </Link>

              {/* Expandable What We Do Section */}
              <div
                style={{ animationDelay: "45ms" }}
                className="border-b border-white/10 animate-slide-text"
              >
                <div className="flex items-center justify-between py-3">
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline gap-4 ${
                      pathname === "/services"
                        ? "text-sky-300"
                        : "text-white hover:text-sky-200"
                    }`}
                  >
                    <span className="text-xs font-mono text-indigo-300/80">02</span>
                    <span className="text-2xl sm:text-3xl font-semibold tracking-tight">
                      What We Do
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    aria-label="Toggle service categories"
                    className="p-2 rounded-md bg-white/10 border border-white/15 text-indigo-200 hover:bg-white/20 transition-colors"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {mobileServicesOpen && (
                  <div className="pb-4 pl-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-dropdown-enter">
                    {SERVICES_DROPDOWN.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-start gap-3 p-3 rounded-lg bg-white/8 hover:bg-white/14 border border-white/12 transition-colors"
                        >
                          <div className="w-8 h-8 rounded bg-indigo-500/25 border border-indigo-400/30 text-sky-200 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-300 leading-snug mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Remaining Primary Links */}
              {MOBILE_NAV_LINKS.slice(1).map((item, idx) => {
                const isActive = pathname === item.href;
                const displayNum = `0${idx + 3}`;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    style={{ animationDelay: `${(idx + 2) * 45}ms` }}
                    className={`group flex items-center justify-between py-3 border-b border-white/10 animate-slide-text ${
                      isActive ? "text-sky-300" : "text-white hover:text-sky-200"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono text-indigo-300/80">
                        {displayNum}
                      </span>
                      <span className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-sky-300 group-hover:translate-x-1 transition-all" />
                  </Link>
                );
              })}
            </div>

            {/* Bottom Contact & Action Footer */}
            <div className="pt-4 space-y-4 shrink-0 animate-slide-cta">
              <a
                href={getWhatsAppUrl(
                  "Hi INVICTO, I would like to discuss software, cybersecurity, or AI services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-lg bg-white text-[#07163d] hover:bg-blue-50 text-sm font-semibold shadow-lg active:scale-[0.99] transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Start a Project on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-300 pt-1">
                <a
                  href={`tel:${CONTACT_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>{CONTACT_INFO.city}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
