"use client";

import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Loader2,
  Minus,
  Plus,
  Send,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { RETAINER_PLANS, STANDALONE_CATEGORIES, ESTIMATOR_ADDONS, WORKING_FRAMEWORK_PHASES, FRAMEWORK_STEPS, INCLUSIONS_LIST, EXCLUSIONS_LIST, COMMERCIAL_TERMS, PERFORMANCE_DISCLAIMER, type EstimatorAddon, type RetainerPlan, type StandalonePackage } from "@/data/pricingData";
import { ScrollStack } from "@/components/ui/ScrollStack";
import { MobileSingleCardStage } from "@/components/ui/MobileSingleCardStage";
import {
  PricingStackSection,
  RetainerComparisonMatrix,
  RetainerFlipCard,
} from "@/components/pricing/PricingVisualPrimitives";
import {
  formatINR,
  usePricingEstimator,
  type RetainerTierId,
} from "@/lib/pricingEstimator";

const PRICING_SECTIONS = [
  { id: "retainers", shortLabel: "01 · Retainers", label: "01 · Monthly Retainers" },
  { id: "comparison", shortLabel: "02 · Compare", label: "02 · Retainer Comparison" },
  { id: "standalone", shortLabel: "03 · Stand-Alone", label: "03 · Stand-Alone Packages" },
  { id: "addons", shortLabel: "04 · Add-Ons", label: "04 · Modular Add-Ons" },
  { id: "framework", shortLabel: "05 · Process & Terms", label: "05 · Process & Terms" },
] as const;

export function PricingCatalogueClient() {
  const {
    state,
    isHydrated,
    estimate,
    selectRetainer,
    toggleStandalone,
    updateAddonQty,
    upgradeLaunchToGrowth,
    clearAll,
  } = usePricingEstimator();

  // Catalogue filter & mobile dropdown state
  const [mobileJumpOpen, setMobileJumpOpen] = useState(false);
  const [activeJumpId, setActiveJumpId] = useState<string>("retainers");
  const [activeStandaloneTab, setActiveStandaloneTab] =
    useState<string>("video-editing");
  const [showMoreAddons, setShowMoreAddons] = useState(false);
  const [activeMoreCategory, setActiveMoreCategory] = useState<string>("All");

  // Enterprise Scope Drawer state
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [enterpriseForm, setEnterpriseForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    locations: "2–5 locations",
    platforms: "Instagram, Facebook, YouTube, LinkedIn",
    monthlyVolume: "",
    notes: "",
  });
  const [enterpriseSubmitting, setEnterpriseSubmitting] = useState(false);
  const [enterpriseSuccess, setEnterpriseSuccess] = useState<string | null>(
    null
  );
  const [enterpriseError, setEnterpriseError] = useState<string | null>(null);

  const coreAddons = useMemo(
    () => ESTIMATOR_ADDONS.filter((a) => !a.isMoreAddon),
    []
  );
  const moreAddons = useMemo(
    () => ESTIMATOR_ADDONS.filter((a) => a.isMoreAddon),
    []
  );
  const moreCategories = useMemo(
    () => [
      "All",
      "Video & Editing",
      "Graphic Design",
      "Photography & Shoots",
      "Digital Marketing",
      "Digital & Technical",
    ],
    []
  );

  const visibleMoreAddons = useMemo(() => {
    if (activeMoreCategory === "All") return moreAddons;
    return moreAddons.filter((a) => a.category === activeMoreCategory);
  }, [activeMoreCategory, moreAddons]);

  const activeCategoryObj = useMemo(
    () =>
      STANDALONE_CATEGORIES.find((c) => c.id === activeStandaloneTab) ||
      STANDALONE_CATEGORIES[0],
    [activeStandaloneTab]
  );

  const handleRetainerClick = (plan: RetainerPlan) => {
    if (plan.isEnterprise) {
      setEnterpriseOpen(true);
      setEnterpriseSuccess(null);
      setEnterpriseError(null);
      return;
    }
    selectRetainer(plan.id as RetainerTierId);
  };

  const handleSubmitEnterprise = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnterpriseSubmitting(true);
    setEnterpriseError(null);
    setEnterpriseSuccess(null);

    const message = [
      "Enquiry Type: Ryze Enterprise (Strategic Brand Partnership — ₹75,000/month onwards)",
      enterpriseForm.phone ? `Phone / WhatsApp: ${enterpriseForm.phone}` : null,
      `Locations / Branches: ${enterpriseForm.locations}`,
      `Target Platforms: ${enterpriseForm.platforms}`,
      enterpriseForm.monthlyVolume
        ? `Target Monthly Volume: ${enterpriseForm.monthlyVolume}`
        : null,
      enterpriseForm.notes
        ? `Business Objectives: ${enterpriseForm.notes}`
        : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "enterprise",
          name: enterpriseForm.name,
          email: enterpriseForm.email,
          company: enterpriseForm.company,
          serviceInterest: "Ryze Enterprise (₹75,000+ Custom Partnership)",
          message,
          source: "/pricing#enterprise",
          aiBrief: {
            plan: "Ryze Enterprise",
            startingFromMonthly: 75000,
            locations: enterpriseForm.locations,
            platforms: enterpriseForm.platforms,
            monthlyVolume: enterpriseForm.monthlyVolume,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.error || "Unable to submit enterprise enquiry.");

      setEnterpriseSuccess(
        "Enterprise scope request received. Our leadership team will contact you for a tailored business requirement analysis."
      );
      setEnterpriseForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        locations: "2–5 locations",
        platforms: "Instagram, Facebook, YouTube, LinkedIn",
        monthlyVolume: "",
        notes: "",
      });
    } catch (err: unknown) {
      setEnterpriseError(
        err instanceof Error
          ? err.message
          : "Failed to submit enterprise enquiry."
      );
    } finally {
      setEnterpriseSubmitting(false);
    }
  };

  return (
    <>
      <div
        className="relative z-10 w-full px-4 sm:px-6 md:px-[60px] pt-24 md:pt-32 space-y-16 md:space-y-24"
        style={{ paddingBottom: estimate.itemCount > 0 ? "116px" : "48px" }}
      >
        {/* 1. HERO HEADER */}
        <section className="max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 md:py-1.5 rounded-full text-[11px] md:text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 mb-5">
            <Calculator className="w-3.5 h-3.5" />
            <span>SERVICE CATALOGUE &amp; COST ESTIMATOR</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-heading tracking-tight text-white leading-[1.06] mb-5">
            Structured growth plans,{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
              tailored to your scale.
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl mb-7">
            Add any monthly retainer, stand-alone pack, or modular add-on below to
            build your custom scope, then review your itemized estimate in one click.
          </p>

          {/* Mobile Compact Section Dropdown (< md) */}
          <div className="md:hidden space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileJumpOpen((prev) => !prev)}
                  aria-expanded={mobileJumpOpen}
                  aria-label="Jump to pricing section"
                  className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-[#7042FF]/85 to-[#4318D1]/95 border border-[#C4A5FF]/45 shadow-[0_0_24px_rgba(112,66,255,0.28)] cursor-pointer"
                >
                  <span className="truncate">
                    {PRICING_SECTIONS.find((s) => s.id === activeJumpId)?.label}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#E9D5FF] shrink-0 transition-transform duration-200 ${
                      mobileJumpOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileJumpOpen && (
                  <div className="absolute left-0 right-0 mt-2 rounded-xl border border-[#C4A5FF]/35 bg-[#110B24]/98 backdrop-blur-2xl shadow-[0_18px_50px_rgba(8,4,23,0.92)] overflow-hidden z-30 divide-y divide-white/[0.06]">
                    {PRICING_SECTIONS.map((sec) => {
                      const isCurrent = activeJumpId === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => {
                            setActiveJumpId(sec.id);
                            setMobileJumpOpen(false);
                            const el = document.getElementById(sec.id);
                            const slot = el?.closest("[data-stack-y]");
                            const stackY = slot?.getAttribute("data-stack-y");
                            if (stackY) {
                              window.scrollTo({
                                top: Number(stackY),
                                behavior: "smooth",
                              });
                            } else {
                              el?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              });
                            }
                          }}
                          className={`w-full flex items-center justify-between px-4 py-3 text-left text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                            isCurrent
                              ? "bg-[#7042FF]/30 text-white"
                              : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                          }`}
                        >
                          <span>{sec.label}</span>
                          {isCurrent && (
                            <Check className="w-3.5 h-3.5 text-[#C4A5FF] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {estimate.itemCount > 0 && (
                <Link
                  href="/pricing/estimate"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-[#C4A5FF] bg-[#7042FF]/15 border border-[#C4A5FF]/40 hover:bg-[#7042FF] hover:text-white transition-all"
                >
                  <span>Estimate ({estimate.itemCount})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Desktop Horizontal Section Pills (>= md) */}
          <div className="hidden md:flex flex-wrap items-center gap-3">
            {PRICING_SECTIONS.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={
                  idx === 0
                    ? "inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-white bg-gradient-to-r from-[#7042FF] to-[#8C64FF] hover:brightness-110 shadow-[0_0_24px_rgba(112,66,255,0.35)] transition-all"
                    : "inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase text-zinc-200 bg-white/[0.04] border border-white/10 hover:border-white/20 transition-all"
                }
              >
                <span>{sec.shortLabel}</span>
                {idx === 0 && <ArrowRight className="w-4 h-4" />}
              </a>
            ))}
            {estimate.itemCount > 0 && (
              <Link
                href="/pricing/estimate"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-wider uppercase text-[#C4A5FF] bg-[#7042FF]/15 border border-[#C4A5FF]/40 hover:bg-[#7042FF] hover:text-white transition-all"
              >
                <span>View Estimate ({estimate.itemCount})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </section>

        {/* FIVE SEPARATE RYZEWORKS SCROLL STACKS (01 -> 05) — Active on Mobile & Desktop */}
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          minDesktopWidth={0}
          stackPosition={92}
          itemStackDistance={12}
          itemDistance={36}
          bottomClearance={96}
          itemScale={0.02}
          dimAmount={0.38}
          blurAmount={0}
          holdDistance={40}
        >
          {/* STACK 01: MONTHLY GROWTH RETAINERS */}
          <PricingStackSection
            id="retainers"
            stepNumber="01"
            eyebrow="Monthly Growth Retainers"
            title="Four Tiers Built for Every Stage"
            tone="violet"
            rightSlot={
              <p className="text-xs md:text-sm text-zinc-400 max-w-md">
                Tap{" "}
                <span className="text-white font-semibold">Add to Estimate</span>{" "}
                on any retainer tier. Client ad spend (recommended{" "}
                <span className="text-zinc-200 font-medium">
                  ₹10,000–₹50,000/mo
                </span>
                ) is paid directly to Meta/Google.
              </p>
            }
          >

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {RETAINER_PLANS.map((plan) => (
              <RetainerFlipCard
                key={plan.id}
                plan={plan}
                isAdded={!plan.isEnterprise && state.retainerId === plan.id}
                onSelect={handleRetainerClick}
              />
            ))}
          </div>

          {/* ENTERPRISE SCOPE INLINE ENQUIRY DRAWER */}
          {enterpriseOpen && (
          <div
            aria-label="Ryze Enterprise Scope Enquiry"
            className="rounded-2xl border border-[#C4A5FF]/40 bg-gradient-to-br from-[#140E29]/90 via-[#0D0A19]/85 to-[#080417]/80 backdrop-blur-xl p-6 md:p-8 shadow-[0_0_60px_rgba(112,66,255,0.22)]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#C4A5FF]">
                  Ryze Enterprise · Custom Partnership (₹75,000/month onwards)
                </p>
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white mt-1">
                  Request Your Custom Enterprise Scope
                </h3>
                <p className="text-xs md:text-sm text-zinc-400 mt-1">
                  Enterprise deliverables, shoots, multi-location workflows, and
                  SLA terms are scoped after a requirement analysis.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEnterpriseOpen(false)}
                className="p-2 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close Enterprise Form"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {enterpriseSuccess ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-200 flex items-center justify-between gap-4 flex-wrap">
                <span>{enterpriseSuccess}</span>
                <Link
                  href="/contact?plan=ryze-enterprise&type=enterprise"
                  className="text-xs font-semibold underline text-white"
                >
                  Need to add files? Visit Contact →
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitEnterprise}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <input
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  value={enterpriseForm.name}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      name: e.target.value,
                    })
                  }
                  className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email *"
                  value={enterpriseForm.email}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      email: e.target.value,
                    })
                  }
                  className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp Number"
                  value={enterpriseForm.phone}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      phone: e.target.value,
                    })
                  }
                  className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <input
                  type="text"
                  required
                  placeholder="Company / Brand Name *"
                  value={enterpriseForm.company}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      company: e.target.value,
                    })
                  }
                  className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <select
                  value={enterpriseForm.locations}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      locations: e.target.value,
                    })
                  }
                  className="px-4 py-3 rounded-xl bg-[#0B0718] border border-white/10 text-sm text-white focus:outline-none focus:border-[#7042FF]"
                >
                  <option value="Single flagship location">
                    Single flagship location
                  </option>
                  <option value="2–5 locations">
                    2–5 locations / branches
                  </option>
                  <option value="6+ regional / national branches">
                    6+ regional / national branches
                  </option>
                  <option value="D2C / Multi-market online">
                    D2C / Multi-market online
                  </option>
                </select>
                <input
                  type="text"
                  placeholder="Target Channels (e.g. IG, FB, YouTube, Google Ads)"
                  value={enterpriseForm.platforms}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      platforms: e.target.value,
                    })
                  }
                  className="px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Describe deliverables, shoot scale, markets, and goals *"
                  value={enterpriseForm.notes}
                  onChange={(e) =>
                    setEnterpriseForm({
                      ...enterpriseForm,
                      notes: e.target.value,
                    })
                  }
                  className="md:col-span-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                {enterpriseError && (
                  <p className="md:col-span-2 text-xs text-red-400">
                    {enterpriseError}
                  </p>
                )}
                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-zinc-400">
                    Dedicated SLA &amp; custom commercials issued within 24–48
                    business hours.
                  </span>
                  <button
                    type="submit"
                    disabled={enterpriseSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#7042FF] hover:bg-[#8258FF] disabled:opacity-60 transition-all cursor-pointer"
                  >
                    {enterpriseSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>Submit Enterprise Brief</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
          </PricingStackSection>

          {/* STACK 02: PACKAGE COMPARISON MATRIX */}
          <PricingStackSection
            id="comparison"
            stepNumber="02"
            eyebrow="Pricing · Retainer Comparison"
            title={
              <>
                Retainer Comparison{" "}
                <span className="bg-gradient-to-r from-[#C4A5FF] to-[#8B5CF6] bg-clip-text text-transparent">
                  Matrix
                </span>
              </>
            }
            titleStyle={{
              fontSize: "clamp(28px, 3.2vw, 42px)",
              fontWeight: 700,
              lineHeight: 1.12,
            }}
            tone="lavender"
          >
            <RetainerComparisonMatrix
              selectedRetainerId={state.retainerId}
              onSelectTier={selectRetainer}
            />
            <p className="text-[11px] text-zinc-400">
              *Retargeting campaigns in Ryze Performance are included where
              applicable based on pixel/audience readiness. Recommended client ad
              spend: ₹10,000–₹50,000/month.
            </p>
          </PricingStackSection>

          {/* STACK 03: STANDALONE CATALOGUE */}
          <PricingStackSection
            id="standalone"
            stepNumber="03"
            eyebrow="Modular Services & Production"
            title="Stand-Alone Packages"
            tone="amethyst"
            rightSlot={
              <p className="text-xs text-zinc-400">
                Tap <span className="text-white font-semibold">+ Add</span> on any
                pack to include it in your estimate.
              </p>
            }
          >

          {/* Mobile Carousel matching Home "Our 10 Services" (< md) */}
          <div className="md:hidden">
            <MobileSingleCardStage
              items={STANDALONE_CATEGORIES}
              getKey={(cat) => cat.id}
              getAriaLabel={(cat, idx) =>
                `Go to category ${idx + 1}: ${cat.title}`
              }
              getItemLabel={(cat) => cat.title}
              statusPrefix="CATEGORY"
              nextLabel="Next Category"
              regionLabel="Stand-alone package categories carousel"
              dotsAriaLabel="Stand-alone category position"
              containerClassName="flex flex-col gap-3.5"
              minStageHeightClass="min-h-[300px]"
              showBottomNav
              scrollAnchorId="standalone"
              renderCardContent={(cat, idx) => {
                const num = String(idx + 1).padStart(2, "0");
                return (
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-3">
                      <div className="min-w-0">
                        <span className="inline-block font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[#C4A5FF] mb-1">
                          {num} · STAND-ALONE BUNDLES
                        </span>
                        <h3 className="text-lg font-extrabold font-heading text-white leading-tight">
                          {cat.title}
                        </h3>
                        <p className="text-[11.5px] text-zinc-300 mt-1 leading-snug">
                          {cat.subtitle}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#7042FF]/25 border border-[#C4A5FF]/40 text-[10px] font-mono font-bold text-[#E9D5FF] shrink-0">
                        {cat.packages.length} packs
                      </span>
                    </div>

                    <div className="space-y-3">
                      {cat.packages.map((pkg, pkgIdx) => (
                        <StandalonePackageCard
                          key={pkg.id}
                          pkg={pkg}
                          index={pkgIdx}
                          isAdded={state.standaloneIds.includes(pkg.id)}
                          onToggle={toggleStandalone}
                        />
                      ))}
                    </div>

                    {cat.notes && (
                      <p className="text-[11px] text-zinc-400 pt-2 border-t border-white/10 leading-snug">
                        Note: {cat.notes}
                      </p>
                    )}
                  </div>
                );
              }}
            />
          </div>

          {/* Desktop Category Tabs + Grid (>= md) */}
          <div className="hidden md:block space-y-6">
          <div className="flex flex-wrap gap-2">
            {STANDALONE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveStandaloneTab(cat.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${activeStandaloneTab === cat.id
                  ? "bg-[#7042FF] border-[#C4A5FF]/60 text-white shadow-[0_0_20px_rgba(112,66,255,0.4)]"
                  : "bg-[#120B29]/80 border-[#C4A5FF]/25 text-zinc-200 hover:border-[#C4A5FF]/50 hover:text-white"
                  }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 md:p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold font-heading text-white">
                {activeCategoryObj.title}
              </h3>
              <p className="text-xs md:text-sm text-zinc-400 mt-1">
                {activeCategoryObj.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4">
              {activeCategoryObj.packages.map((pkg, pkgIdx) => (
                <StandalonePackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={pkgIdx}
                  isAdded={state.standaloneIds.includes(pkg.id)}
                  onToggle={toggleStandalone}
                />
              ))}
            </div>

            {activeCategoryObj.notes && (
              <p className="text-[11px] text-zinc-500 pt-2 border-t border-white/10">
                Note: {activeCategoryObj.notes}
              </p>
            )}
          </div>
          </div>
          </PricingStackSection>

          {/* STACK 04: MODULAR ADD-ONS */}
          <PricingStackSection
            id="addons"
            stepNumber="04"
            eyebrow="A La Carte Deliverables"
            title="Add-Ons & Custom Extras"
            tone="indigo"
            rightSlot={
              <p className="text-xs text-zinc-400">
                Tap <span className="text-white font-semibold">ADD</span> on any
                deliverable—your bottom bar updates live.
              </p>
            }
          >

          {/* Smart Upgrade Nudge right above add-ons if user triggers Launch + Extra Platform + Meta Ads */}
          {estimate.showLaunchToGrowthNudge && (
            <div className="rounded-2xl border border-[#C4A5FF]/60 bg-gradient-to-r from-[#7042FF]/25 via-[#251555]/50 to-[#110B24]/80 backdrop-blur-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C4A5FF]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Better Value Detected</span>
                </div>
                <p className="text-sm font-semibold text-white">
                  Your Launch combo is{" "}
                  {formatINR(estimate.launchComboMonthlyTotal)}/mo —{" "}
                  <span className="text-[#C4A5FF]">Ryze Growth</span> is{" "}
                  {formatINR(34900)}/mo.
                </p>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Switching upgrades you from 5 to 8 reels, 4 to 8 posters,
                  adds brand strategy + competitor audit, IG + FB, and 1 Meta ad
                  campaign.
                </p>
              </div>
              <button
                type="button"
                onClick={upgradeLaunchToGrowth}
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-[#080417] hover:bg-[#C4A5FF] transition-colors cursor-pointer"
              >
                <span>Upgrade to Growth</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="rounded-2xl border border-white/10 bg-black/25 p-5 md:p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">
              {coreAddons.map((addon) => (
                <CatalogueAddonRow
                  key={addon.id}
                  addon={addon}
                  qty={state.addonQuantities[addon.id] || 0}
                  onChange={(delta) => updateAddonQty(addon.id, delta)}
                />
              ))}
            </div>

            {/* Expandable "More Add-Ons" Section */}
            <div className="pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setShowMoreAddons((prev) => !prev)}
                aria-expanded={showMoreAddons}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-left transition-all cursor-pointer"
                style={{
                  background: showMoreAddons
                    ? "linear-gradient(90deg, rgba(112, 66, 255, 0.36) 0%, rgba(42, 22, 92, 0.72) 100%)"
                    : "linear-gradient(90deg, rgba(112, 66, 255, 0.18) 0%, rgba(20, 14, 46, 0.78) 100%)",
                  border: "1px solid rgba(196, 165, 255, 0.45)",
                  boxShadow: "inset 3px 0 0 #C4A5FF",
                }}
              >
                <div className="min-w-0">
                  <span className="block text-sm sm:text-[15px] font-extrabold text-white tracking-tight">
                    More Add-Ons &amp; Specialist Services
                  </span>
                  <span className="block text-[11px] sm:text-xs font-medium text-[#E9D5FF]/85 mt-0.5 leading-snug">
                    Menu Card, Brochure, Packaging, Photo/Event Shoots, Full-Day
                    Shoot, Click-to-WhatsApp, Meta Lead Form, Web &amp; SEO
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold tracking-wider uppercase"
                    style={
                      showMoreAddons
                        ? { backgroundColor: "#C4A5FF", color: "#080417" }
                        : {
                            backgroundColor: "rgba(112, 66, 255, 0.3)",
                            border: "1px solid rgba(196, 165, 255, 0.45)",
                            color: "#E9D5FF",
                          }
                    }
                  >
                    {showMoreAddons ? "HIDE" : `${moreAddons.length} EXTRAS`}
                  </span>
                  {showMoreAddons ? (
                    <ChevronUp className="w-4 h-4 text-white shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#C4A5FF] shrink-0" />
                  )}
                </div>
              </button>

              {showMoreAddons && (
                <div className="mt-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {moreCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveMoreCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${activeMoreCategory === cat
                          ? "bg-[#7042FF] text-white"
                          : "bg-white/[0.04] text-zinc-400 hover:text-white"
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3">
                    {visibleMoreAddons.map((addon) => (
                      <CatalogueAddonRow
                        key={addon.id}
                        addon={addon}
                        qty={state.addonQuantities[addon.id] || 0}
                        onChange={(delta) => updateAddonQty(addon.id, delta)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          </PricingStackSection>

          {/* STACK 05: WORKING FRAMEWORK, TERMS & DISCLAIMER */}
          <PricingStackSection
            id="framework"
            stepNumber="05"
            eyebrow="How We Operate"
            title="Working Framework, Terms & Governance"
            tone="void"
          >

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORKING_FRAMEWORK_PHASES.map((phase) => (
              <div
                key={phase.badge}
                className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-5 space-y-2"
              >
                <span className="inline-block text-[10px] font-bold tracking-[0.18em] uppercase text-[#C4A5FF]">
                  {phase.badge}
                </span>
                <h3 className="text-lg font-bold text-white">{phase.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {FRAMEWORK_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5"
              >
                <span className="text-xs font-bold text-[#C4A5FF]">
                  {step.num}
                </span>
                <h4 className="text-sm font-bold text-white">{step.title}</h4>
                <p className="text-xs text-zinc-400 leading-snug">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Inclusions / Exclusions & Commercial Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-emerald-500/20 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-emerald-300">
                <Layers className="w-4 h-4" />
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Standard Service Inclusions
                </h3>
              </div>
              <ul className="space-y-2.5">
                {INCLUSIONS_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-300"
                  >
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-zinc-200">
                <ShieldAlert className="w-4 h-4 text-[#C4A5FF]" />
                <h3 className="text-sm font-bold uppercase tracking-wider">
                  Exclusions &amp; Direct Costs
                </h3>
              </div>
              <ul className="space-y-2.5">
                {EXCLUSIONS_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-400"
                  >
                    <span className="text-[#C4A5FF] font-bold mt-0.5">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMMERCIAL_TERMS.map((term) => (
              <div
                key={term.title}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5 space-y-2"
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  {term.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {term.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Compact Performance Disclaimer */}
          <div className="rounded-xl border border-white/[0.08] bg-black/30 px-5 py-4 text-[11px] text-zinc-400 leading-relaxed">
            <span className="font-semibold text-zinc-300 uppercase tracking-wider mr-2">
              Performance Disclaimer:
            </span>
            {PERFORMANCE_DISCLAIMER}
          </div>
          </PricingStackSection>
        </ScrollStack>
      </div>

      {/* FLOATING BOTTOM ESTIMATE BAR — Portaled to body, centered flush-bottom Swiggy dock */}
      {isHydrated &&
        estimate.itemCount > 0 &&
        createPortal(
          <div
            role="region"
            aria-label="Live Estimate Summary Bar"
            className="fixed bottom-0 inset-x-0 z-[45] flex justify-center px-3 sm:px-6 pointer-events-none"
            style={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 45,
              display: "flex",
              justifyContent: "center",
              pointerEvents: "none",
            }}
          >
            <div
              className="pointer-events-auto w-full max-w-4xl rounded-t-xl px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-3"
              style={{
                backgroundColor: "#A388FF",
                color: "#080417",
                pointerEvents: "auto",
                boxShadow: "0 -10px 38px rgba(163, 136, 255, 0.38)",
              }}
            >
              <div className="min-w-0 flex items-center gap-2.5 flex-wrap">
                <span className="text-sm sm:text-[15px] font-extrabold tracking-tight text-[#080417]">
                  {estimate.itemCount}{" "}
                  {estimate.itemCount === 1 ? "item" : "items"} added
                </span>

                <span
                  aria-hidden="true"
                  className="font-bold"
                  style={{ color: "rgba(8, 4, 23, 0.35)" }}
                >
                  |
                </span>

                <span
                  className="text-xs sm:text-sm font-semibold truncate"
                  style={{ color: "rgba(8, 4, 23, 0.85)" }}
                >
                  {estimate.monthlyTotal > 0 && (
                    <span>
                      {estimate.hasMonthlyOnwards ? "From " : ""}
                      {formatINR(estimate.monthlyTotal)}/mo
                      {estimate.hasMonthlyOnwards ? "+" : ""}
                    </span>
                  )}
                  {estimate.monthlyTotal > 0 &&
                    (estimate.oneTimeTotal > 0 ||
                      estimate.onboardingFee > 0) && (
                      <span
                        style={{
                          marginLeft: "8px",
                          marginRight: "8px",
                          color: "rgba(8, 4, 23, 0.45)",
                        }}
                      >
                        ·
                      </span>
                    )}
                  {(estimate.oneTimeTotal > 0 ||
                    estimate.onboardingFee > 0) && (
                      <span>
                        {estimate.hasOneTimeOnwards ? "From " : ""}
                        {formatINR(
                          estimate.oneTimeTotal + estimate.onboardingFee
                        )}{" "}
                        one-time
                      </span>
                    )}
                  {estimate.monthlyTotal === 0 &&
                    estimate.oneTimeTotal === 0 &&
                    estimate.customItems.length > 0 && (
                      <span>
                        {estimate.customItems.length} custom-quoted item(s)
                      </span>
                    )}
                  <span style={{ color: "rgba(8, 4, 23, 0.72)" }}> + GST</span>
                </span>

                {estimate.showLaunchToGrowthNudge && (
                  <span
                    className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: "rgba(8, 4, 23, 0.12)",
                      color: "#080417",
                    }}
                  >
                    <Sparkles className="w-2.5 h-2.5" />
                    Growth saves value
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={clearAll}
                  title="Clear all items"
                  aria-label="Clear all selected estimate items"
                  className="p-1.5 rounded-lg hover:bg-black/10 transition-colors cursor-pointer"
                  style={{ color: "rgba(8, 4, 23, 0.75)" }}
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <Link
                  href="/pricing/estimate"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold uppercase tracking-wider hover:bg-black/10 transition-colors"
                  style={{ color: "#080417" }}
                >
                  <span>View Estimate</span>
                  <Calculator className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

function CatalogueAddonRow({
  addon,
  qty,
  onChange,
}: {
  addon: EstimatorAddon;
  qty: number;
  onChange: (delta: number) => void;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 border transition-colors ${qty > 0
        ? "bg-[#7042FF]/15 border-[#C4A5FF]/55"
        : "bg-black/35 border-white/10 hover:border-white/25"
        }`}
    >
      <div className="min-w-0">
        <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
          {addon.category}
        </p>
        <p
          className="text-xs font-semibold text-white truncate mt-0.5"
          title={addon.name}
        >
          {addon.name}
        </p>
        <p className="text-[11px] font-medium text-[#C4A5FF] mt-0.5">
          {addon.priceDisplay}
        </p>
      </div>

      {qty === 0 ? (
        <button
          type="button"
          onClick={() => onChange(1)}
          className="shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/15 hover:bg-[#7042FF] hover:border-[#7042FF] text-xs font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
        >
          <Plus className="w-3 h-3" />
          <span>Add</span>
        </button>
      ) : (
        <div className="flex items-center gap-1 shrink-0 rounded-lg bg-[#7042FF]/25 border border-[#C4A5FF]/50 p-1">
          <button
            type="button"
            onClick={() => onChange(-1)}
            aria-label={`Remove one ${addon.name}`}
            className="w-6 h-6 rounded-md bg-black/30 flex items-center justify-center text-white hover:bg-black/50 cursor-pointer"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="w-6 text-center text-xs font-bold text-white">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => onChange(1)}
            aria-label={`Add one ${addon.name}`}
            className="w-6 h-6 rounded-md bg-black/30 flex items-center justify-center text-white hover:bg-black/50 cursor-pointer"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}

const FEATURED_STANDALONE_IDS = new Set([
  "video-pro",
  "campaign-bundle",
  "smm-growth",
  "ads-lead-gen",
  "complete-identity",
  "ryze-prod-signature",
]);

function StandalonePackageCard({
  pkg,
  index,
  isAdded,
  onToggle,
}: {
  pkg: StandalonePackage;
  index: number;
  isAdded: boolean;
  onToggle: (id: string) => void;
}) {
  const isFeatured = FEATURED_STANDALONE_IDS.has(pkg.id);
  const packNum = String(index + 1).padStart(2, "0");
  const summaryItems = pkg.summary.split(" · ").filter(Boolean);

  return (
    <div
      className="flex flex-col justify-between rounded-2xl p-4 sm:p-5 transition-all"
      style={{
        background: isAdded
          ? "linear-gradient(155deg, rgba(16, 58, 48, 0.94) 0%, rgba(10, 22, 34, 0.98) 100%)"
          : isFeatured
          ? "linear-gradient(155deg, rgba(72, 34, 148, 0.92) 0%, rgba(26, 14, 64, 0.96) 100%)"
          : "linear-gradient(160deg, rgba(28, 18, 60, 0.92) 0%, rgba(12, 8, 30, 0.96) 100%)",
        border: isAdded
          ? "1px solid rgba(52, 211, 153, 0.65)"
          : isFeatured
          ? "1px solid rgba(196, 165, 255, 0.65)"
          : "1px solid rgba(167, 139, 250, 0.3)",
        boxShadow: isAdded
          ? "inset 3px 0 0 #34D399, 0 10px 28px rgba(16, 185, 129, 0.16)"
          : isFeatured
          ? "inset 3px 0 0 #C4A5FF, 0 12px 32px rgba(112, 66, 255, 0.25)"
          : "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      }}
    >
      <div>
        {/* Index + Badges Row */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <span
              className="px-2 py-0.5 rounded-md font-mono text-[10px] font-bold tracking-wider tabular-nums"
              style={{
                backgroundColor: isFeatured
                  ? "rgba(196, 165, 255, 0.24)"
                  : "rgba(112, 66, 255, 0.24)",
                color: "#E9D5FF",
                border: "1px solid rgba(196, 165, 255, 0.32)",
              }}
            >
              {packNum}
            </span>
            {isFeatured && !isAdded && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-mono font-extrabold uppercase tracking-wider"
                style={{
                  backgroundColor: "#C4A5FF",
                  color: "#080417",
                }}
              >
                <Sparkles className="w-2.5 h-2.5" />
                Popular
              </span>
            )}
            {isAdded && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-[9.5px] font-mono font-extrabold uppercase tracking-wider text-emerald-200">
                <Check className="w-2.5 h-2.5" />
                Added
              </span>
            )}
          </div>

          <span
            className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider shrink-0"
            style={
              pkg.billing === "monthly"
                ? {
                    backgroundColor: "rgba(112, 66, 255, 0.32)",
                    color: "#E9D5FF",
                    border: "1px solid rgba(196, 165, 255, 0.42)",
                  }
                : {
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    color: "#E4E4E7",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                  }
            }
          >
            {pkg.billing === "monthly" ? "Monthly" : "One-Time"}
          </span>
        </div>

        {/* Bold Package Name */}
        <h4 className="font-sans text-[16px] sm:text-[17px] font-extrabold text-white tracking-tight leading-snug">
          {pkg.name}
        </h4>

        {/* Prominent Pricing */}
        <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
          <span
            className="font-sans text-[23px] sm:text-[26px] font-extrabold tabular-nums tracking-tight leading-none"
            style={{ color: isAdded ? "#A7F3D0" : "#E9D5FF" }}
          >
            {pkg.priceDisplay}
          </span>
          {pkg.billing === "monthly" && (
            <span className="text-xs font-semibold text-[#C4A5FF]">/ mo</span>
          )}
          {pkg.isOnwards && !pkg.maxPrice && (
            <span className="text-xs font-semibold text-[#C4A5FF]">
              onwards
            </span>
          )}
        </div>

        {/* Highlighted Deliverables Scope Box */}
        <div
          className="mt-3 rounded-xl px-3 py-2.5 space-y-1"
          style={{
            backgroundColor: "rgba(8, 4, 23, 0.52)",
            border: "1px solid rgba(167, 139, 250, 0.22)",
          }}
        >
          {summaryItems.map((part) => (
            <div
              key={part}
              className="flex items-start gap-2 text-[12.5px] font-semibold text-zinc-100 leading-snug"
            >
              <Check className="w-3.5 h-3.5 text-[#C4A5FF] shrink-0 mt-0.5" />
              <span>{part}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggle(pkg.id)}
        className={`mt-4 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
          isAdded
            ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-200 hover:bg-red-500/15 hover:border-red-400/40 hover:text-red-200"
            : isFeatured
            ? "bg-gradient-to-r from-[#7042FF] to-[#8C64FF] border-[#C4A5FF]/50 text-white shadow-[0_0_20px_rgba(112,66,255,0.4)] hover:brightness-110"
            : "bg-white/[0.07] border-white/15 text-white hover:bg-[#7042FF] hover:border-[#7042FF]"
        }`}
      >
        {isAdded ? (
          <>
            <Check className="w-3.5 h-3.5" />
            <span>Added (Tap to Remove)</span>
          </>
        ) : (
          <>
            <Plus className="w-3.5 h-3.5" />
            <span>Add to Estimate</span>
          </>
        )}
      </button>
    </div>
  );
}
