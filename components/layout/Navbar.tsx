"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/Dock";
import MeniscusTabBar, { type MeniscusItem } from "@/components/ui/MeniscusTabBar";
import {
  FloatingActionMenu,
  type FloatingMenuItem,
} from "@/components/ui/FloatingActionMenu";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  FolderOpen,
  Home,
  Info,
  Layers,
  Lightbulb,
  Mail,
  Menu,
  Sparkles,
  Tag,
  Users,
  X,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const isPricingRoute = Boolean(pathname?.startsWith("/pricing"));

  const mobileTabs = useMemo<Array<MeniscusItem & { href?: string }>>(
    () => [
      {
        label: "Home",
        href: "/",
        accent: "#7C3AED",
        icon: (
          <>
            <path d="M3.5 10.6 12 3.9l8.5 6.7" />
            <path d="M5.7 9.2v9.1a1.6 1.6 0 0 0 1.6 1.6h9.4a1.6 1.6 0 0 0 1.6-1.6V9.2" />
            <path d="M9.9 19.9v-4.8a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v4.8" />
          </>
        ),
      },
      {
        label: "Work",
        href: "/work",
        accent: "#8B5CF6",
        icon: (
          <>
            <rect x="3.5" y="7.5" width="17" height="12.5" rx="2" />
            <path d="M8.5 7.5V5.7A1.7 1.7 0 0 1 10.2 4h3.6a1.7 1.7 0 0 1 1.7 1.7v1.8" />
            <path d="M3.5 12.2h17" />
          </>
        ),
      },
      {
        label: "Start",
        href: "/contact",
        accent: "#7042FF",
        icon: (
          <>
            <circle cx="12" cy="12" r="8.2" />
            <path d="M12 8.4v7.2M8.4 12h7.2" />
          </>
        ),
      },
      {
        label: "Services",
        href: "/services",
        accent: "#8B5CF6",
        icon: (
          <>
            <path d="m12 3.5 8 4.2-8 4.2-8-4.2 8-4.2Z" />
            <path d="m4 12 8 4.2 8-4.2" />
            <path d="m4 16.3 8 4.2 8-4.2" />
          </>
        ),
      },
      {
        id: "menu-tab",
        label: mobileMenuOpen ? "Close" : "Menu",
        accent: "#9D6BFF",
        icon: mobileMenuOpen ? (
          <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />
        ) : (
          <path d="M4.5 7h15M4.5 12h15M4.5 17h15" />
        ),
      },
    ],
    [mobileMenuOpen]
  );

  const floatingMenuItems = useMemo<FloatingMenuItem[]>(() => {
    const secondary: FloatingMenuItem[] = [
      {
        label: "Pricing",
        href: "/pricing",
        icon: <Tag className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/pricing")),
      },
      {
        label: "Case Studies",
        href: "/case-studies",
        icon: <FolderOpen className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/case-studies")),
      },
      {
        label: "Insights",
        href: "/insights",
        icon: <BookOpen className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/insights")),
      },
      {
        label: "Careers",
        href: "/careers",
        icon: <Briefcase className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/careers")),
      },
      {
        label: "About",
        href: "/about",
        icon: <Sparkles className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/about")),
      },
      {
        label: "Contact",
        href: "/contact",
        icon: <Mail className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/contact")),
      },
    ];

    if (!isPricingRoute) return secondary;

    return [
      {
        label: "Home",
        href: "/",
        icon: <Home className="w-4 h-4" />,
        isActive: pathname === "/",
      },
      {
        label: "Work",
        href: "/work",
        icon: <Briefcase className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/work") || pathname?.startsWith("/projects")),
      },
      {
        label: "Services",
        href: "/services",
        icon: <Layers className="w-4 h-4" />,
        isActive: Boolean(pathname?.startsWith("/services")),
      },
      ...secondary,
    ];
  }, [isPricingRoute, pathname]);

  const activeMobileTabIndex = useMemo(() => {
    if (mobileMenuOpen) return 4;
    if (!pathname || pathname === "/") return 0;
    if (pathname.startsWith("/work") || pathname.startsWith("/projects")) return 1;
    if (pathname.startsWith("/contact") || pathname.startsWith("/start-a-project")) return 2;
    if (pathname.startsWith("/services")) return 3;
    return 4;
  }, [mobileMenuOpen, pathname]);

  const handleMobileTabChange = (idx: number) => {
    if (idx === 4) {
      setMobileMenuOpen((prev) => !prev);
      return;
    }
    const target = mobileTabs[idx];
    setMobileMenuOpen(false);
    if (target?.href && pathname !== target.href) {
      router.push(target.href);
    }
  };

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

        {/* Mobile menu trigger (kept visible on /pricing where bottom Estimate bar owns the bottom edge) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`${isPricingRoute ? "lg:hidden" : "hidden"} p-2 text-zinc-300 hover:text-white`}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </header>

      {/* Staggered Floating Action Menu (Secondary routes popped above Menu/Close orb) */}
      <FloatingActionMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        items={floatingMenuItems}
        anchor={isPricingRoute ? "top" : "bottom"}
      />

      {/* Mobile Floating Meniscus Liquid Dock (< lg, hidden on /pricing to avoid View Estimate overlap) */}
      {!isPricingRoute && (
        <div
          className="lg:hidden fixed bottom-3 inset-x-3 z-50 flex justify-center pointer-events-none"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="pointer-events-auto w-full max-w-[460px]">
            <MeniscusTabBar
              items={mobileTabs}
              value={activeMobileTabIndex}
              onChange={handleMobileTabChange}
              theme="dark"
              height={74}
              ariaLabel="Mobile navigation dock"
            />
          </div>
        </div>
      )}
    </>
  );
};
