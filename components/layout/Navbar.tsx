"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/Dock";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  Home,
  Info,
  Layers,
  Lightbulb,
  Mail,
  Menu,
  Users,
  X,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = usePathname();

  const navLinks = [
    { label: "HOME", href: "/", icon: Home },
    { label: "WORK", href: "/work", matchPrefix: "/projects", icon: Briefcase },
    { label: "SERVICES", href: "/services", icon: Layers },
    { label: "PRICING", href: "/pricing", icon: Calculator },
    { label: "CASE STUDIES", href: "/case-studies", icon: BookOpen },
    { label: "INSIGHTS", href: "/insights", icon: Lightbulb },
    { label: "CAREERS", href: "/careers", icon: Users },
    { label: "ABOUT", href: "/about", icon: Info },
    { label: "CONTACT", href: "/contact", icon: Mail },
  ];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 w-full bg-[#080417]/95 border-b border-white/[0.08]">
        <div className="w-full px-6 md:px-[60px] h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-white font-extrabold tracking-[0.06em] text-lg sm:text-xl font-sans hover:opacity-90 transition-opacity select-none"
          >
            <Image
              src="/images/ryze-logo.png"
              alt="Ryzeworks logo"
              width={36}
              height={26}
              priority
              className="h-6 sm:h-7 w-auto object-contain shrink-0"
            />
            <span>RYZEWORKS</span>
          </Link>

        {/* Desktop Top Glass Magnetic Dock Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
          <Dock baseWidth={36} magnification={50} distance={110}>
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href) ||
                    (link.matchPrefix ? pathname?.startsWith(link.matchPrefix) : false);

              return (
                <DockItem
                  key={link.label}
                  className={`rounded-full border transition-colors duration-200 ${
                    isActive
                      ? "bg-[#7042FF]/30 border-[#C4A5FF]/60 text-[#F5F3FF] shadow-[0_0_16px_-4px_rgba(163,136,255,0.65)]"
                      : "bg-[#16112B]/90 border-white/10 text-zinc-400 hover:text-[#F5F3FF] hover:border-[#C4A5FF]/40"
                  }`}
                >
                  <DockLabel>{link.label}</DockLabel>
                  <Link
                    href={link.href}
                    aria-label={link.label}
                    aria-current={isActive ? "page" : undefined}
                    className="w-full h-full rounded-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A5FF]"
                  >
                    <DockIcon>
                      <Icon className="w-full h-full" strokeWidth={isActive ? 2.2 : 1.85} />
                    </DockIcon>
                  </Link>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C4A5FF] shadow-[0_0_8px_rgba(196,165,255,0.95)]"
                    />
                  )}
                </DockItem>
              );
            })}
          </Dock>
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-mono font-bold tracking-[0.1em] text-[#080417] bg-[#A388FF] hover:bg-[#B8A3FF] shadow-[0_0_18px_rgba(163,136,255,0.28)] hover:shadow-[0_0_24px_rgba(163,136,255,0.45)] transition-all duration-200"
          >
            <span>START A PROJECT</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-zinc-300 hover:text-white"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#080417] border-b border-white/10 px-6 pt-24 pb-6 lg:hidden overflow-y-auto">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-xs font-mono tracking-widest py-2 transition-colors flex items-center gap-3 relative ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)] shrink-0" />
                  ) : (
                    <span className="w-1.5 h-1.5 shrink-0" />
                  )}
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-white/10">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="md" className="w-full">
                  START A PROJECT
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
