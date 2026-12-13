"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Globe,
  MessageSquare,
  ShieldCheck,
  Code2,
  Cpu,
  Cloud,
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

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (href: string) =>
    `text-[13.5px] font-medium whitespace-nowrap transition-colors flex items-center gap-1 py-1 ${
      pathname === href
        ? "text-[#1d4ed8] font-semibold"
        : "text-slate-900 hover:text-[#1d4ed8]"
    }`;

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none animate-nav-enter">
      <div
        className={`pointer-events-auto max-w-[1320px] mx-auto h-[54px] px-4 sm:px-6 rounded-[8px] flex items-center justify-between gap-4 transition-all duration-300 backdrop-blur-2xl backdrop-saturate-150 border ${
          scrolled
            ? "bg-white/85 border-slate-200/85 shadow-[0_12px_36px_-10px_rgba(15,23,42,0.18)]"
            : "bg-[#e2e8f4]/80 border-white/60 shadow-[0_8px_30px_-8px_rgba(7,22,61,0.22)]"
        }`}
      >
        {/* Brand Wordmark (Royal Blue matching reference) */}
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
                <div className="bg-white/88 backdrop-blur-2xl backdrop-saturate-150 border border-white/70 shadow-[0_18px_45px_-12px_rgba(7,22,61,0.22)] ring-1 ring-slate-900/5 rounded-lg p-2.5 space-y-1">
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

        {/* Right Utility Icons + White Square Chat Tile (matching reference) */}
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

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 text-slate-900 rounded-md hover:bg-white/50 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Frosted Glass Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden max-w-[1320px] mx-auto mt-2 rounded-[8px] bg-white/88 backdrop-blur-2xl backdrop-saturate-150 border border-white/75 px-5 py-4 space-y-1.5 shadow-xl ring-1 ring-slate-900/5 animate-dropdown-enter">
          {[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "AI Solutions", href: "/ai-solutions" },
            { label: "Who We Are", href: "/about" },
            { label: "Careers", href: "/careers" },
            { label: "Contact", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "text-[#1d4ed8] font-semibold bg-blue-50/80"
                  : "text-slate-900 hover:bg-white/60"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <a
              href={getWhatsAppUrl(
                "Hi INVICTO, I would like to discuss software, cybersecurity, or AI services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2.5 rounded-[4px] bg-[#1d4ed8] text-white text-sm font-semibold shadow-sm"
            >
              Chat on WhatsApp ({CONTACT_INFO.phoneDisplay})
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
