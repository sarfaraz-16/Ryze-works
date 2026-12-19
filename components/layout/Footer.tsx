import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Mail, Phone, MapPin } from "lucide-react";
import { FOOTER_COLUMNS, SITE_CONTACT } from "@/data/siteData";

export const Footer: React.FC = () => {
  const companyFooterLinks = [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];
  const servicesFooterLinks = FOOTER_COLUMNS[0]?.links || [];
  const workInsightsLinks = [
    ...(FOOTER_COLUMNS[1]?.links || []),
    ...(FOOTER_COLUMNS[2]?.links || []),
  ];
  const partnersFooterLinks = FOOTER_COLUMNS[3]?.links || [];

  return (
    <div id="contact" className="w-full">
      {/* Mobile Sleek Collapsible Luxury Footer (< md across all pages, pb-36 clears bottom dock + protruding orb) */}
      <footer
        className="md:hidden mt-auto border-t border-white/[0.08] bg-[#0E0920]/40 px-4 pt-6 pb-36 flex flex-col gap-4 text-zinc-400 select-none"
        style={{ paddingBottom: "calc(9rem + env(safe-area-inset-bottom, 0px))" }}
      >
        {/* Top Row: Brand + Pill Badge & Tagline */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[17px] leading-[23px] font-extrabold tracking-widest uppercase text-white"
            >
              <Image
                src="/images/ryze-logo.png"
                alt="Ryzeworks logo"
                width={31}
                height={22}
                className="h-5 w-auto object-contain shrink-0"
              />
              <span>RYZEWORKS</span>
            </Link>
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.12] font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold text-[#A78BFA]">
              AINTRIX GLOBAL
            </span>
          </div>
          <p className="text-[13px] leading-[19px] text-[#B0A7C3]">
            {SITE_CONTACT.tagline}
          </p>
        </div>

        {/* 3 Tappable Dark-Glass Contact Action Pills */}
        <div className="flex flex-wrap gap-2">
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-white hover:border-[#7042FF] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>{SITE_CONTACT.email}</span>
          </a>
          <a
            href={`tel:+91${SITE_CONTACT.rawPhone}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-white hover:border-[#7042FF] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>{SITE_CONTACT.phone}</span>
          </a>
          <a
            href={SITE_CONTACT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-white hover:border-[#7042FF] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>Mandaveli, Chennai - 600028</span>
          </a>
        </div>

        {/* 4 Sleek Hairline Collapsible Accordion Rows */}
        <nav
          aria-label="Mobile footer navigation"
          className="flex flex-col border-y border-white/[0.08] divide-y divide-white/[0.08]"
        >
          <details name="footer-nav" className="group py-2.5">
            <summary className="flex items-center justify-between cursor-pointer list-none min-h-6">
              <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-white">
                COMPANY
              </span>
              <ChevronDown
                className="w-[18px] h-[18px] text-[#B0A7C3] transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-2.5 flex flex-wrap gap-1.5">
              {companyFooterLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#B0A7C3] hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>

          <details name="footer-nav" className="group py-2.5">
            <summary className="flex items-center justify-between cursor-pointer list-none min-h-6">
              <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-white">
                SERVICES
              </span>
              <ChevronDown
                className="w-[18px] h-[18px] text-[#B0A7C3] transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-2.5 flex flex-wrap gap-1.5">
              {servicesFooterLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    link.href === "/services"
                      ? "px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#A78BFA] hover:text-white"
                      : "px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#B0A7C3] hover:text-white"
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>

          <details name="footer-nav" className="group py-2.5">
            <summary className="flex items-center justify-between cursor-pointer list-none min-h-6">
              <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-white">
                WORK &amp; INSIGHTS
              </span>
              <ChevronDown
                className="w-[18px] h-[18px] text-[#B0A7C3] transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-2.5 flex flex-wrap gap-1.5">
              {workInsightsLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#B0A7C3] hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>

          <details name="footer-nav" className="group py-2.5">
            <summary className="flex items-center justify-between cursor-pointer list-none min-h-6">
              <span className="font-mono text-[11px] leading-[14px] tracking-[1.2px] font-semibold uppercase text-white">
                PARTNERS
              </span>
              <ChevronDown
                className="w-[18px] h-[18px] text-[#B0A7C3] transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="pt-2.5 flex flex-wrap gap-1.5">
              {partnersFooterLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#B0A7C3] hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>

        {/* Legal Links & Copyright */}
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#B0A7C3]">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/cookie-policy" className="hover:text-white">
              Cookie Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/ai-disclosure" className="hover:text-white">
              AI Disclosure
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/admin" className="hover:text-white">
              Admin
            </Link>
          </div>
          <p className="text-[11px] leading-[14px] tracking-[0.8px] font-semibold text-[#B0A7C3]">
            © 2025–2026 Ryzeworks. A unit of {SITE_CONTACT.parentCompany} All rights reserved.
          </p>
        </div>
      </footer>

      {/* Desktop Mega Footer (>= md, md:pb-36 clears tablet dock + protruding orb, lg:pb-12 untouched) */}
      <footer className="hidden md:block border-t border-white/[0.08] bg-[#080417] pt-16 md:pb-36 lg:pb-12 text-zinc-400 select-none">
        <div className="max-w-7xl mx-auto px-6">
          {/* Multi-Column Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 mb-16">
            {/* Column 1: Brand Info */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2 pr-4">
              <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group select-none">
                <Image
                  src="/images/ryze-logo.png"
                  alt="Ryzeworks logo"
                  width={34}
                  height={24}
                  className="h-6 w-auto object-contain shrink-0"
                />
                <span className="font-display font-extrabold text-white text-base sm:text-lg tracking-[0.14em] uppercase whitespace-nowrap group-hover:text-[#B896FF] transition-colors">
                  RYZEWORKS
                </span>
              </Link>

              <p className="text-xs text-zinc-300 leading-relaxed mb-6 max-w-xs">
                Vision Into Influence. Creativity Into Distinction. Transforming business visions into distinctive, memorable brands.
              </p>

              {/* Company Links */}
              <div className="mb-6">
                <h4 className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#B896FF] uppercase mb-4">
                  COMPANY
                </h4>
                <ul className="space-y-2.5">
                  <li>
                    <Link
                      href="/about"
                      className="text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/pricing"
                      className="text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/careers"
                      className="text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Navigation Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-mono text-[11px] font-bold tracking-[0.2em] text-white uppercase mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-zinc-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Column 7: Contact Info */}
            <div>
              <h4 className="font-mono text-[11px] font-bold tracking-[0.2em] text-white uppercase mb-4">
                CONTACT
              </h4>
              <div className="space-y-2 text-xs">
                <a
                  href="mailto:teamryzeworks@gmail.com"
                  className="block text-zinc-400 hover:text-[#B896FF] transition-colors"
                >
                  teamryzeworks@gmail.com
                </a>
                <a
                  href="tel:8870605033"
                  className="block text-zinc-400 hover:text-[#B896FF] transition-colors"
                >
                  +91 88706 05033
                </a>
                <a
                  href={SITE_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-zinc-500 hover:text-[#B896FF] leading-snug transition-colors"
                >
                  93/50, Ramakrishna Mutt Rd, Mandaveli, Chennai - 600028, TN
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Sub-bar */}
          <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
            <div>
              © 2025–2026 Ryzeworks. A unit of <span className="text-zinc-400 font-medium">AINTRIX Global Pvt. Ltd.</span> All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
              <Link href="/privacy" className="hover:text-zinc-200 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-zinc-200 transition-colors">
                Terms of Use
              </Link>
              <Link href="/cookie-policy" className="hover:text-zinc-200 transition-colors">
                Cookie Policy
              </Link>
              <Link href="/ai-disclosure" className="hover:text-zinc-200 transition-colors">
                AI Disclosure
              </Link>
              <span className="text-zinc-700 select-none text-[10px]" aria-hidden="true">
                •
              </span>
              <Link
                href="/admin"
                className="text-zinc-600 hover:text-zinc-400 transition-colors text-[11px]"
                title="Admin Command Center"
              >
                Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
