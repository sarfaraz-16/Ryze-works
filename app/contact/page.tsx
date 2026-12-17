"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { SERVICES_DATA, SITE_CONTACT } from "@/data/siteData";
import { Mail, MapPin, Phone, Loader2, CheckCircle2, Sparkles, Send } from "lucide-react";

export default function ContactPage() {
  const [enquiryType, setEnquiryType] = useState<"project" | "partnership">("project");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceInterest: SERVICES_DATA[0]?.name || "Branding",
    budget: "",
    timeline: "",
    attachmentNote: "",
    message: "",
    privacyConsent: false
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("type") === "partnership") {
      queueMicrotask(() => {
        setEnquiryType("partnership");
        setFormData((prev) => ({ ...prev, serviceInterest: "Partnership / Collaboration" }));
      });
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyConsent) {
      setErrorMsg("Please agree to the privacy notice before submitting your enquiry.");
      return;
    }

    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    const metaParts = [
      formData.phone ? `Phone: ${formData.phone}` : null,
      formData.budget ? `Budget: ${formData.budget}` : null,
      formData.timeline ? `Timeline: ${formData.timeline}` : null,
      formData.attachmentNote ? `Reference/Attachment: ${formData.attachmentNote}` : null
    ].filter(Boolean);

    const enrichedMessage =
      metaParts.length > 0
        ? `[${metaParts.join(" | ")}]\n\n${formData.message}`
        : formData.message;

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: enquiryType,
          name: formData.name,
          email: formData.email,
          company: formData.company,
          serviceInterest: formData.serviceInterest,
          message: enrichedMessage,
          source: enquiryType === "partnership" ? "/contact?type=partnership" : "/contact"
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit enquiry.");

      setSuccessMsg(SITE_CONTACT.autoReply);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        serviceInterest: enquiryType === "partnership" ? "Partnership / Collaboration" : SERVICES_DATA[0]?.name || "Branding",
        budget: "",
        timeline: "",
        attachmentNote: "",
        message: "",
        privacyConsent: false
      });
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while sending your enquiry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-80px)] bg-transparent text-zinc-100 overflow-x-hidden relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <Navbar />

      {/* Hero Ambient Backlight */}
      <div className="absolute top-0 right-0 left-0 h-[600px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))] pointer-events-none" />

      <section className="pt-36 pb-24 max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                {enquiryType === "partnership" ? "PARTNERSHIP ENQUIRY" : "CONTACT RYZEWORKS"}
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
                Let&apos;s build something that moves your business forward.
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 max-w-md leading-relaxed mb-8">
                Share your goals, brand requirements, or partnership proposal. All business, career, partnership, media, and general enquiries are routed through our verified channel below.
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="bg-[#0B0813]/60 backdrop-blur-xl border border-white/10 hover:border-violet-500/30 rounded-2xl p-4 transition-all flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center group-hover:scale-110 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <a href={`mailto:${SITE_CONTACT.email}`} className="text-sm font-semibold text-white hover:text-violet-300 transition-colors block">
                    {SITE_CONTACT.email}
                  </a>
                  <span className="font-mono text-[10px] uppercase text-zinc-400">Official Enquiries &amp; Discovery Calls</span>
                </div>
              </div>

              <div className="bg-[#0B0813]/60 backdrop-blur-xl border border-white/10 hover:border-violet-500/30 rounded-2xl p-4 transition-all flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center group-hover:scale-110 transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <a href={`tel:${SITE_CONTACT.rawPhone}`} className="text-sm font-semibold text-white hover:text-violet-300 transition-colors block">
                    {SITE_CONTACT.phone}
                  </a>
                  <span className="font-mono text-[10px] uppercase text-zinc-400">Official Phone</span>
                </div>
              </div>

              <a
                href={SITE_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0B0813]/60 backdrop-blur-xl border border-white/10 hover:border-violet-500/40 rounded-2xl p-4 transition-all flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 flex items-center justify-center group-hover:scale-110 transition-all shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors block">Mandaveli, Chennai</span>
                  <span className="text-xs text-zinc-400 leading-snug block">{SITE_CONTACT.address}</span>
                  <span className="font-mono text-[9px] uppercase text-violet-400 block mt-0.5">Open in Google Maps → • A unit of {SITE_CONTACT.parentCompany}</span>
                </div>
              </a>

              {/* Embedded Interactive Studio Map */}
              <div className="bg-[#0B0813]/80 border border-white/10 hover:border-violet-500/35 rounded-2xl overflow-hidden transition-colors shadow-[0_12px_35px_rgba(0,0,0,0.45)] h-[210px] sm:h-[225px] relative">
                <iframe
                  src={SITE_CONTACT.googleMapsEmbedUrl}
                  title="Ryzeworks Studio — Mandaveli, Chennai"
                  className="w-full h-full border-0 invert-[0.92] hue-rotate-180 contrast-[0.95] brightness-[0.88]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7 bg-[#0B0813]/80 backdrop-blur-2xl border border-white/10 hover:border-white/15 rounded-3xl p-6 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-violet-600/15 blur-[100px] rounded-full -z-10 pointer-events-none" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1">
              {enquiryType === "partnership" ? "Explore a Partnership" : "Start a Business Enquiry"}
            </h2>
            <p className="font-mono text-xs text-zinc-400 mb-8">
              Submit your project or collaboration requirements directly to our leadership team.
            </p>

            {successMsg && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs sm:text-sm text-emerald-300 flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                    Company / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Your brand or organisation"
                    className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 ..."
                    className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                  Service Requirement *
                </label>
                <select
                  required
                  value={formData.serviceInterest}
                  onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                  className="w-full bg-[#0d0a1a] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 transition-all outline-none"
                >
                  {SERVICES_DATA.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                  <option value="Partnership / Collaboration">Partnership / Collaboration</option>
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                    Budget Range (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    placeholder="e.g. Monthly retainer or project budget"
                    className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                    Expected Timeline (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    placeholder="e.g. Immediate, 4–6 weeks"
                    className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                  Brief / Attachment Link (Optional)
                </label>
                <input
                  type="text"
                  value={formData.attachmentNote}
                  onChange={(e) => setFormData({ ...formData, attachmentNote: e.target.value })}
                  placeholder="Link to Google Drive brief, deck, or existing brand assets"
                  className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-zinc-400 uppercase tracking-wider mb-2">
                  Project Details / Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your brand, goals, and what you would like to achieve..."
                  className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-violet-500/70 focus:bg-white/[0.06] focus:ring-1 focus:ring-violet-500/70 rounded-xl p-4 text-sm text-zinc-100 placeholder:text-zinc-600 transition-all outline-none resize-none"
                />
              </div>

              <label className="flex items-start gap-3 text-xs text-zinc-400 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={formData.privacyConsent}
                  onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                  className="mt-0.5 rounded border-white/20 bg-white/5 text-violet-500 focus:ring-violet-500"
                />
                <span>
                  I agree to the{" "}
                  <Link href="/privacy" className="text-violet-300 underline hover:text-white">
                    Privacy Policy
                  </Link>{" "}
                  and consent to Ryzeworks storing my submitted details solely to respond to this enquiry.
                </span>
              </label>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl py-3.5 shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Enquiry...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-3.5 h-3.5" />
                      Submit Enquiry →
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Pre-footer Anchor Marquee & Closing CTA */}
      <ClosingCTA />

      <Footer />
    </main>
  );
}
