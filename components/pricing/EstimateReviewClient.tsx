"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PERFORMANCE_DISCLAIMER, RETAINER_PLANS } from "@/data/pricingData";
import {
  buildEstimateSummaryText,
  buildWhatsAppEstimateUrl,
  formatINR,
  usePricingEstimator,
  type RetainerTierId,
} from "@/lib/pricingEstimator";

export function EstimateReviewClient() {
  const {
    state,
    isHydrated,
    estimate,
    selectRetainer,
    setCommitment,
    toggleStandalone,
    updateAddonQty,
    upgradeLaunchToGrowth,
    setAdSpendBudget,
    toggleUrgentDelivery,
    clearAll,
  } = usePricingEstimator();

  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const summaryText = useMemo(
    () => buildEstimateSummaryText(state, estimate),
    [estimate, state]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppEstimateUrl(summaryText),
    [summaryText]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    const enrichedMessage = [
      leadData.phone ? `Phone / WhatsApp: ${leadData.phone}` : null,
      leadData.notes ? `Client Notes: ${leadData.notes}` : null,
      "",
      summaryText,
    ]
      .filter((x) => x !== null)
      .join("\n");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "project",
          name: leadData.name,
          email: leadData.email,
          company: leadData.company,
          serviceInterest: estimate.selectedRetainer
            ? `${estimate.selectedRetainer.name} + Custom Estimate`
            : "Standalone / Custom Scope Estimate",
          message: enrichedMessage,
          source: "/pricing/estimate",
          aiBrief: {
            quoteSource: "Dedicated Pricing Estimate Page",
            retainerPlan: estimate.selectedRetainer?.name || null,
            commitment: estimate.selectedRetainer ? state.commitment : null,
            onboardingFee: estimate.onboardingFee,
            onboardingWaiverEligible: estimate.onboardingWaiverEligible,
            standalonePackages: estimate.selectedStandalone.map((p) => p.name),
            addons: estimate.selectedAddons.map(({ addon, qty }) => ({
              id: addon.id,
              name: addon.name,
              qty,
              priceDisplay: addon.priceDisplay,
            })),
            estimatedMonthlyFee: estimate.monthlyTotal,
            estimatedOneTimeFee: estimate.oneTimeTotal,
            isMonthlyOnwards: estimate.hasMonthlyOnwards,
            isOneTimeOnwards: estimate.hasOneTimeOnwards,
            customQuotedItems: estimate.customItems,
            recommendedMonthlyAdSpend: state.adSpendBudget,
            urgentTurnaround: state.urgentDelivery,
            validityDays: 7,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to submit estimate.");

      setSubmitSuccess(
        "Your itemized estimate has been logged with our studio team. Expect your formal 7-day proposal shortly."
      );
      setLeadData({ name: "", email: "", phone: "", company: "", notes: "" });
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to submit estimate."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative z-10 w-full px-4 sm:px-6 md:px-[60px] pt-24 md:pt-32 pb-16 space-y-10">
      {/* Top Bar (Checkout-style back navigation) */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4A5FF] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Packages &amp; Add-Ons</span>
          </Link>
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Your Custom Scope{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-300 bg-clip-text text-transparent">
              Estimate
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-[#C4A5FF]" />
            <span>Valid for 7 calendar days</span>
          </span>
          {estimate.itemCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-zinc-400 hover:text-red-300 hover:border-red-400/40 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Loading / Empty Guard */}
      {!isHydrated ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 backdrop-blur-xl p-12 text-center text-sm text-zinc-400 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-[#C4A5FF]" />
          <span>Loading your selected items...</span>
        </div>
      ) : estimate.itemCount === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-10 md:p-14 text-center space-y-5">
          <div className="w-12 h-12 rounded-2xl bg-[#7042FF]/20 border border-[#C4A5FF]/30 text-[#C4A5FF] flex items-center justify-center mx-auto">
            <Calculator className="w-6 h-6" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-xl font-bold text-white">
              Your estimate cart is empty
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
              Add any monthly retainer, stand-alone pack, or modular add-on on
              our Pricing Catalogue to calculate your tailored scope.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#7042FF] to-[#8C64FF] hover:brightness-110 shadow-[0_0_24px_rgba(112,66,255,0.35)] transition-all"
          >
            <span>Browse Service Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: Selected Line Items & Options */}
          <div className="lg:col-span-7 space-y-6">
            {/* Smart Launch -> Growth Upgrade Nudge */}
            {estimate.showLaunchToGrowthNudge && (
              <div className="rounded-2xl border border-[#C4A5FF]/60 bg-gradient-to-r from-[#7042FF]/25 via-[#251555]/55 to-[#110B24]/85 backdrop-blur-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C4A5FF]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Recommended Upgrade Value</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Your Launch selection is{" "}
                    {formatINR(estimate.launchComboMonthlyTotal)}/mo —{" "}
                    <span className="text-[#C4A5FF]">Ryze Growth</span> is{" "}
                    {formatINR(34900)}/mo.
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Upgrading gives you 8 reels (vs 5), 8 posters (vs 4), brand
                    strategy + competitor analysis, IG + FB, and 1 Meta ad
                    campaign.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={upgradeLaunchToGrowth}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-[#080417] hover:bg-[#C4A5FF] transition-colors cursor-pointer"
                >
                  <span>Switch to Growth</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Retainer Plan Block + Commitment Toggle */}
            <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-5 md:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                  Monthly Retainer Plan
                </h2>
                <Link
                  href="/pricing#retainers"
                  className="text-xs text-[#C4A5FF] hover:underline"
                >
                  Compare all retainers →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {RETAINER_PLANS.filter((p) => !p.isEnterprise).map((plan) => {
                  const selected = state.retainerId === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => selectRetainer(plan.id as RetainerTierId)}
                      className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                        selected
                          ? "bg-[#7042FF]/20 border-[#C4A5FF]"
                          : "bg-black/35 border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-white">
                          {plan.name}
                        </span>
                        {selected && (
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                        )}
                      </div>
                      <p className="text-base font-bold text-[#C4A5FF] mt-1">
                        {plan.priceDisplay}
                        <span className="text-[10px] font-normal text-zinc-400">
                          {plan.billingLabel}
                        </span>
                      </p>
                    </button>
                  );
                })}
              </div>

              {estimate.selectedRetainer && (
                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <p className="text-xs font-semibold text-zinc-300">
                    Retainer Commitment Duration
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setCommitment("3-months")}
                      className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                        state.commitment === "3-months"
                          ? "bg-emerald-500/12 border-emerald-400/60"
                          : "bg-black/30 border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">
                          3-Month Commitment
                        </span>
                        <span className="text-[10px] font-bold uppercase text-emerald-300">
                          Recommended
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-200/90 mt-1">
                        Eligible for ₹5,000 onboarding waiver (subject to
                        approval)
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setCommitment("1-month")}
                      className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                        state.commitment === "1-month"
                          ? "bg-[#7042FF]/15 border-[#C4A5FF]/60"
                          : "bg-black/30 border-white/10 hover:border-white/25"
                      }`}
                    >
                      <span className="text-xs font-bold text-white block">
                        1-Month Trial Cycle
                      </span>
                      <p className="text-[11px] text-zinc-400 mt-1">
                        Includes standard ₹5,000 one-time onboarding fee
                      </p>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Selected Stand-Alone Packages */}
            {estimate.selectedStandalone.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-5 md:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                    Stand-Alone Bundles
                  </h2>
                  <Link
                    href="/pricing#standalone"
                    className="text-xs text-[#C4A5FF] hover:underline"
                  >
                    + Add more packs
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {estimate.selectedStandalone.map((pkg) => (
                    <div
                      key={pkg.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-black/35 border border-white/10 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                          {pkg.categoryTitle}
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-white">
                          {pkg.name}
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          {pkg.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs sm:text-sm font-bold text-[#C4A5FF]">
                          {pkg.priceDisplay}
                          {pkg.billing === "monthly" ? "/mo" : ""}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleStandalone(pkg.id)}
                          aria-label={`Remove ${pkg.name}`}
                          className="p-1.5 rounded-lg bg-white/[0.05] text-zinc-400 hover:text-red-300 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Selected Add-Ons */}
            {estimate.selectedAddons.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-5 md:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                    Modular Add-Ons ({estimate.selectedAddons.length})
                  </h2>
                  <Link
                    href="/pricing#addons"
                    className="text-xs text-[#C4A5FF] hover:underline"
                  >
                    + Add more items
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {estimate.selectedAddons.map(({ addon, qty }) => (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-black/35 border border-white/10 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-white truncate">
                          {addon.name}
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          {addon.priceDisplay}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="flex items-center gap-1 rounded-lg bg-[#7042FF]/20 border border-[#C4A5FF]/40 p-1">
                          <button
                            type="button"
                            onClick={() => updateAddonQty(addon.id, -1)}
                            aria-label={`Decrease ${addon.name}`}
                            className="w-6 h-6 rounded bg-black/35 flex items-center justify-center text-white hover:bg-black/60 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateAddonQty(addon.id, 1)}
                            aria-label={`Increase ${addon.name}`}
                            className="w-6 h-6 rounded bg-black/35 flex items-center justify-center text-white hover:bg-black/60 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="w-24 text-right text-xs sm:text-sm font-bold text-white">
                          {addon.isCustom || addon.price === null
                            ? "Custom quote"
                            : `${
                                addon.isOnwards || addon.maxPrice ? "From " : ""
                              }${formatINR(addon.price * qty)}${
                                addon.billing === "monthly" ? "/mo" : ""
                              }`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ad Spend Advisory & Urgent Turnaround */}
            <div className="rounded-2xl border border-white/10 bg-[#0B0813]/75 md:bg-[#0B0813]/65 md:backdrop-blur-xl p-5 md:p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Monthly Ad Spend Advisory
                </p>
                <p className="text-[11px] text-zinc-400 mb-3">
                  Paid directly to Meta / Google (recommended
                  ₹10,000–₹50,000/mo).
                </p>
                <div className="flex flex-wrap gap-2">
                  {[0, 10000, 25000, 50000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAdSpendBudget(val)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        state.adSpendBudget === val
                          ? "bg-[#7042FF]/25 border-[#C4A5FF] text-white"
                          : "bg-black/30 border-white/10 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {val === 0 ? "None" : formatINR(val)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                  Turnaround Speed
                </p>
                <p className="text-[11px] text-zinc-400 mb-3">
                  Expedited delivery incurs a 25%–50% urgency surcharge.
                </p>
                <button
                  type="button"
                  onClick={toggleUrgentDelivery}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    state.urgentDelivery
                      ? "bg-amber-500/15 border-amber-400/50 text-amber-200"
                      : "bg-black/30 border-white/10 text-zinc-300 hover:border-white/25"
                  }`}
                >
                  <span>Request Urgent Delivery (+25%–50%)</span>
                  <span>{state.urgentDelivery ? "Included" : "Standard"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Bill Breakdown & Lead Submission */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-[#7042FF]/45 bg-gradient-to-b from-[#130D29]/85 via-[#0B0813]/80 to-[#080417]/75 backdrop-blur-xl p-6 space-y-5 shadow-[0_0_50px_rgba(112,66,255,0.2)]">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#C4A5FF]">
                  Bill &amp; Scope Summary
                </p>
                <h2 className="text-xl font-bold font-heading text-white mt-0.5">
                  To Pay / Estimated Scope
                </h2>
              </div>
              <Link
                href="/pricing"
                className="text-xs font-semibold text-[#C4A5FF] hover:underline"
              >
                + Add Items
              </Link>
            </div>

            <div className="rounded-xl bg-black/40 border border-white/10 p-4 space-y-3">
              {estimate.monthlyTotal > 0 && (
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-zinc-400">
                    Monthly Service Fee
                  </span>
                  <div className="text-right">
                    {estimate.hasMonthlyOnwards && (
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#C4A5FF] block">
                        Starting from
                      </span>
                    )}
                    <span className="text-2xl font-bold text-white">
                      {formatINR(estimate.monthlyTotal)}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {" "}
                      / mo{estimate.hasMonthlyOnwards ? " onwards" : ""}
                    </span>
                  </div>
                </div>
              )}

              {(estimate.oneTimeTotal > 0 || estimate.onboardingFee > 0) && (
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-zinc-400">
                    One-Time / Shoot / Setup
                  </span>
                  <div className="text-right">
                    {estimate.hasOneTimeOnwards && (
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#C4A5FF] block">
                        Starting from
                      </span>
                    )}
                    <span className="text-xl font-bold text-white">
                      {formatINR(
                        estimate.oneTimeTotal + estimate.onboardingFee
                      )}
                    </span>
                    {estimate.hasOneTimeOnwards && (
                      <span className="text-xs text-zinc-400"> onwards</span>
                    )}
                  </div>
                </div>
              )}

              {estimate.onboardingApplies && (
                <div className="flex items-center justify-between text-[11px] text-zinc-300 pt-2 border-t border-white/10">
                  <span>
                    Onboarding Fee{" "}
                    {estimate.onboardingWaiverEligible && (
                      <span className="text-emerald-300">
                        (Waiver eligible, subject to approval)
                      </span>
                    )}
                  </span>
                  <span className="font-semibold text-white">
                    {estimate.onboardingFee > 0
                      ? formatINR(estimate.onboardingFee)
                      : "₹0*"}
                  </span>
                </div>
              )}

              {state.adSpendBudget > 0 && (
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Ad Spend (Direct to Meta/Google)</span>
                  <span>{formatINR(state.adSpendBudget)} / mo</span>
                </div>
              )}

              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span className="font-semibold text-zinc-200">
                  + Applicable GST
                </span>
                <span>Quote valid for 7 calendar days</span>
              </div>

              {estimate.hasOnwards && (
                <p className="text-[11px] text-[#C4A5FF]/90">
                  Includes variable / &ldquo;onwards&rdquo; scope items
                  {state.urgentDelivery ? " or urgent surcharge (25%–50%)" : ""}.
                  Final fee confirmed after creative brief review.
                </p>
              )}

              {estimate.customItems.length > 0 && (
                <p className="text-[11px] text-amber-200/90">
                  Custom-quoted items excluded from total:{" "}
                  {estimate.customItems.join(", ")}
                </p>
              )}
            </div>

            {/* Submit Estimate Form */}
            {submitSuccess ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200 leading-relaxed space-y-2">
                <p className="font-semibold">{submitSuccess}</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline text-white"
                >
                  Also copy this to WhatsApp →
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="text-xs font-semibold text-white">
                  Submit to lock in your 7-day quote:
                </p>
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={leadData.name}
                  onChange={(e) =>
                    setLeadData({ ...leadData, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={leadData.email}
                    onChange={(e) =>
                      setLeadData({ ...leadData, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp"
                    value={leadData.phone}
                    onChange={(e) =>
                      setLeadData({ ...leadData, phone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Business / Brand Name"
                  value={leadData.company}
                  onChange={(e) =>
                    setLeadData({ ...leadData, company: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                <textarea
                  rows={2}
                  placeholder="Optional goals, launch window, or shoot city notes"
                  value={leadData.notes}
                  onChange={(e) =>
                    setLeadData({ ...leadData, notes: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/10 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#7042FF]"
                />
                {submitError && (
                  <p className="text-[11px] text-red-400">{submitError}</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#7042FF] to-[#8C64FF] hover:brightness-110 shadow-[0_0_25px_rgba(112,66,255,0.4)] disabled:opacity-50 transition-all cursor-pointer"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>Submit Proposal Brief</span>
                </button>
              </form>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-emerald-200 bg-emerald-500/15 border border-emerald-400/35 hover:bg-emerald-500/25 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Estimate on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      {/* Compact Performance Disclaimer */}
      <div className="rounded-xl border border-white/[0.08] bg-black/30 px-5 py-4 text-[11px] text-zinc-400 leading-relaxed">
        <span className="font-semibold text-zinc-300 uppercase tracking-wider mr-2">
          Performance Disclaimer:
        </span>
        {PERFORMANCE_DISCLAIMER}
      </div>
    </div>
  );
}
