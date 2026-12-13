"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CONTACT_INFO, getWhatsAppUrl } from "@/data/siteData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full">
      {/* Subscribe / Connect Gradient Banner */}
      <div className="bg-newsletter-gradient border-y border-indigo-200/60">
        <Reveal variant="fade-up">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
              Subscribe to the INVICTO Software, Cyber &amp; AI Dispatch
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Updates on resilient software architecture, cybersecurity advisories, and applied AI engineering.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 text-sm font-medium text-indigo-800 bg-white/80 px-4 py-2.5 rounded-[3px] border border-indigo-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Subscribed! We&apos;ll keep you updated.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="bg-white/90 border border-slate-300 rounded-[3px] px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600 min-w-[240px]"
              />
              <button
                type="submit"
                className="btn-enterprise-dark whitespace-nowrap justify-center bg-white/70"
              >
                <span>Stay connected</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
          </div>
        </Reveal>
      </div>

      {/* Multi-Column Enterprise Footer Directory */}
      <div className="bg-footer-ice">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Software & Cloud */}
            <Reveal variant="fade-up" delay={0}>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-4 tracking-tight">
                Software &amp; Cloud
              </h4>
              <ul className="space-y-2.5 text-[13px] text-slate-600">
                <li>
                  <Link href="/services#software" className="hover:text-indigo-700 transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="/services#software" className="hover:text-indigo-700 transition-colors">
                    Mobile App Development
                  </Link>
                </li>
                <li>
                  <Link href="/services#software" className="hover:text-indigo-700 transition-colors">
                    Custom Enterprise Software
                  </Link>
                </li>
                <li>
                  <Link href="/services#software" className="hover:text-indigo-700 transition-colors">
                    Cloud &amp; DevOps Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/services#cybersecurity" className="hover:text-indigo-700 transition-colors">
                    Ethical Hacking &amp; Pentesting
                  </Link>
                </li>
                <li>
                  <Link href="/services#cybersecurity" className="hover:text-indigo-700 transition-colors">
                    Network Security &amp; Audits
                  </Link>
                </li>
              </ul>
            </div>
            </Reveal>

            {/* Column 2: AI & Security */}
            <Reveal variant="fade-up" delay={90}>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-4 tracking-tight">
                AI &amp; Cybersecurity
              </h4>
              <ul className="space-y-2.5 text-[13px] text-slate-600">
                <li>
                  <Link href="/ai-solutions" className="inline-flex items-center gap-2 hover:text-indigo-700 transition-colors">
                    <span>Custom AI Agents &amp; Copilots</span>
                    <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800">
                      AI
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/ai-solutions" className="inline-flex items-center gap-2 hover:text-indigo-700 transition-colors">
                    <span>Private RAG Search</span>
                    <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      Core
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/ai-solutions" className="hover:text-indigo-700 transition-colors">
                    Intelligent Workflow Automation
                  </Link>
                </li>
                <li>
                  <Link href="/ai-solutions" className="hover:text-indigo-700 transition-colors">
                    AI Security &amp; Governance
                  </Link>
                </li>
                <li>
                  <Link href="/services#cybersecurity" className="hover:text-indigo-700 transition-colors">
                    Data Protection
                  </Link>
                </li>
              </ul>
            </div>
            </Reveal>

            {/* Column 3: Company */}
            <Reveal variant="fade-up" delay={180}>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-4 tracking-tight">
                Company
              </h4>
              <ul className="space-y-2.5 text-[13px] text-slate-600">
                <li>
                  <Link href="/about" className="hover:text-indigo-700 transition-colors">
                    About INVICTO
                  </Link>
                </li>
                <li>
                  <Link href="/about#mission" className="hover:text-indigo-700 transition-colors">
                    Mission &amp; Vision
                  </Link>
                </li>
                <li>
                  <Link href="/#case-studies" className="hover:text-indigo-700 transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-indigo-700 transition-colors">
                    Careers at INVICTO
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-indigo-700 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            </Reveal>

            {/* Column 4: Connect */}
            <Reveal variant="fade-up" delay={270}>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-4 tracking-tight">
                Connect with INVICTO
              </h4>
              <div className="space-y-3 text-[13px] text-slate-600">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-2.5 hover:text-indigo-700 transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                  className="flex items-start gap-2.5 hover:text-indigo-700 transition-colors"
                >
                  <Phone className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{CONTACT_INFO.address}</span>
                </div>
                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl("Hi INVICTO, I would like to discuss a software, cybersecurity, or AI project.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-enterprise-dark text-xs py-1.5 px-3 bg-white/70"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
            </Reveal>
          </div>

          {/* Bottom Legal & Brand Strip */}
          <div className="mt-12 pt-6 border-t border-slate-300/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#07163d] text-white text-xs font-bold tracking-wider">
                INVICTO
              </span>
              <span className="text-xs text-slate-600">
                © 2026 INVICTO. All Rights Reserved.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
              <Link href="/services" className="hover:text-indigo-700">
                Services
              </Link>
              <Link href="/ai-solutions" className="hover:text-indigo-700">
                AI Solutions
              </Link>
              <Link href="/careers" className="hover:text-indigo-700">
                Careers
              </Link>
              <Link href="/about" className="hover:text-indigo-700">
                About
              </Link>
              <Link href="/contact" className="hover:text-indigo-700">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
