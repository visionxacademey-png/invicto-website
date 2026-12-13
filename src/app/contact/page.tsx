"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { CONTACT_INFO, getWhatsAppUrl } from "@/data/siteData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Software Development");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    const fullMsg = `Hi INVICTO, I'm ${name || "a visitor"} interested in ${topic}. ${message}`;
    window.open(getWhatsAppUrl(fullMsg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full">
      <PageBanner
        eyebrow="Connect"
        title="Contact INVICTO"
        subtitle="Planning a custom software build, cybersecurity audit, or enterprise AI deployment? Reach out to our Kozhikode engineering team."
      />

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Office Details Card */}
          <Reveal variant="slide-left" className="lg:col-span-5">
            <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-7 shadow-sm space-y-6 card-interactive">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Get in Touch</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We provide custom software engineering, cybersecurity services, and applied AI solutions. Reach out anytime to discuss your requirements.
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email
                  </div>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-indigo-700 font-medium">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp
                  </div>
                  <a
                    href={`tel:${CONTACT_INFO.phoneDisplay.replace(/\s+/g, "")}`}
                    className="hover:text-indigo-700 font-medium"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Office Address
                  </div>
                  <p className="leading-relaxed">{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl("Hi INVICTO, I would like to get in touch regarding your services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-enterprise-dark w-full justify-center bg-[#0f172a] text-white hover:bg-indigo-700 border-transparent"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>
            </div>
          </Reveal>

          {/* Right Inquiry Builder */}
          <Reveal variant="slide-right" delay={100} className="lg:col-span-7">
            <div className="h-full bg-white border border-slate-200/80 rounded-[4px] p-7 shadow-sm card-interactive">
            <h2 className="text-xl font-semibold text-slate-900">
              Send a Quick Inquiry
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Fill out your details below to start a direct conversation with our team on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full border border-slate-300 rounded-[3px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Area of Interest
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full border border-slate-300 rounded-[3px] px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-indigo-600"
                  >
                    <option>Software Development</option>
                    <option>Cybersecurity Services</option>
                    <option>AI &amp; Automation Solutions</option>
                    <option>Cloud &amp; DevOps</option>
                    <option>Careers</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Project or Program Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you're looking to build or learn..."
                  className="w-full border border-slate-300 rounded-[3px] px-3.5 py-2.5 text-sm focus:outline-none focus:border-indigo-600"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="btn-enterprise-dark bg-indigo-700 text-white border-indigo-700 hover:bg-indigo-800"
                >
                  <span>Send via WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {sent && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>WhatsApp inquiry window opened!</span>
                  </span>
                )}
              </div>
            </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
