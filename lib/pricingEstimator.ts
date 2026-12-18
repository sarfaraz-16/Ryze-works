"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ESTIMATOR_ADDONS,
  RETAINER_PLANS,
  STANDALONE_CATEGORIES,
  WHATSAPP_NUMBER,
  type EstimatorAddon,
  type RetainerPlan,
  type StandalonePackage,
} from "@/data/pricingData";

export type CommitmentPeriod = "1-month" | "3-months";
export type RetainerTierId = "launch" | "growth" | "performance";

export interface PricingSelectionState {
  retainerId: RetainerTierId | null;
  commitment: CommitmentPeriod;
  standaloneIds: string[];
  addonQuantities: Record<string, number>;
  adSpendBudget: number;
  urgentDelivery: boolean;
}

export interface CalculatedEstimate {
  selectedRetainer: RetainerPlan | null;
  selectedStandalone: (StandalonePackage & { categoryTitle: string })[];
  selectedAddons: { addon: EstimatorAddon; qty: number }[];
  itemCount: number;
  monthlyTotal: number;
  oneTimeTotal: number;
  onboardingApplies: boolean;
  onboardingFee: number;
  onboardingWaiverEligible: boolean;
  hasMonthlyOnwards: boolean;
  hasOneTimeOnwards: boolean;
  hasOnwards: boolean;
  customItems: string[];
  showLaunchToGrowthNudge: boolean;
  launchComboMonthlyTotal: number;
}

const STORAGE_KEY = "ryze_pricing_estimate_v1";

export const DEFAULT_PRICING_STATE: PricingSelectionState = {
  retainerId: null,
  commitment: "3-months",
  standaloneIds: [],
  addonQuantities: {},
  adSpendBudget: 0,
  urgentDelivery: false,
};

export const formatINR = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN")}`;

/** Build a lookup map of every standalone package keyed by package id. */
export function buildStandaloneLookup(): Map<
  string,
  StandalonePackage & { categoryTitle: string }
> {
  const map = new Map<string, StandalonePackage & { categoryTitle: string }>();
  for (const cat of STANDALONE_CATEGORIES) {
    for (const pkg of cat.packages) {
      map.set(pkg.id, { ...pkg, categoryTitle: cat.title });
    }
  }
  return map;
}

/** Pure estimation engine shared between /pricing and /pricing/estimate. */
export function calculateEstimate(
  state: PricingSelectionState,
  standaloneMap: Map<string, StandalonePackage & { categoryTitle: string }>
): CalculatedEstimate {
  const selectedRetainer = state.retainerId
    ? RETAINER_PLANS.find((p) => p.id === state.retainerId && !p.isEnterprise) ||
      null
    : null;

  const selectedStandalone = state.standaloneIds
    .map((id) => standaloneMap.get(id))
    .filter((x): x is StandalonePackage & { categoryTitle: string } =>
      Boolean(x)
    );

  const selectedAddons = ESTIMATOR_ADDONS.filter(
    (a) => (state.addonQuantities[a.id] || 0) > 0
  ).map((addon) => ({
    addon,
    qty: state.addonQuantities[addon.id],
  }));

  let monthlyTotal = 0;
  let oneTimeTotal = 0;
  let hasMonthlyOnwards = state.urgentDelivery;
  let hasOneTimeOnwards = state.urgentDelivery;
  const customItems: string[] = [];

  if (selectedRetainer) {
    monthlyTotal += selectedRetainer.price;
    if (selectedRetainer.isOnwards) hasMonthlyOnwards = true;
  }

  for (const pkg of selectedStandalone) {
    const isVar = Boolean(pkg.isOnwards || pkg.maxPrice);
    if (pkg.isCustom || pkg.price === null) {
      customItems.push(pkg.name);
    } else if (pkg.billing === "monthly") {
      monthlyTotal += pkg.price;
      if (isVar) hasMonthlyOnwards = true;
    } else {
      oneTimeTotal += pkg.price;
      if (isVar) hasOneTimeOnwards = true;
    }
  }

  for (const { addon, qty } of selectedAddons) {
    const isVar = Boolean(addon.isOnwards || addon.maxPrice);
    if (addon.isCustom || addon.price === null) {
      customItems.push(`${addon.name}${qty > 1 ? ` ×${qty}` : ""}`);
    } else if (addon.billing === "monthly") {
      monthlyTotal += addon.price * qty;
      if (isVar) hasMonthlyOnwards = true;
    } else {
      oneTimeTotal += addon.price * qty;
      if (isVar) hasOneTimeOnwards = true;
    }
  }

  const extraPlatformQty = state.addonQuantities["addon-extra-platform"] || 0;
  const adsStarterQty = state.addonQuantities["addon-meta-ads-starter"] || 0;
  const extraMetaQty = state.addonQuantities["addon-extra-meta-campaign"] || 0;

  const showLaunchToGrowthNudge =
    selectedRetainer?.id === "launch" &&
    extraPlatformQty > 0 &&
    (adsStarterQty > 0 || extraMetaQty > 0);

  const launchComboMonthlyTotal = showLaunchToGrowthNudge
    ? 19900 +
      extraPlatformQty * 4000 +
      adsStarterQty * 10900 +
      extraMetaQty * 4000
    : 0;

  const onboardingApplies = Boolean(selectedRetainer);
  const onboardingFee =
    onboardingApplies && state.commitment === "1-month" ? 5000 : 0;
  const onboardingWaiverEligible =
    onboardingApplies && state.commitment === "3-months";

  const addonUnits = selectedAddons.reduce((acc, item) => acc + item.qty, 0);
  const itemCount =
    (selectedRetainer ? 1 : 0) + selectedStandalone.length + addonUnits;

  return {
    selectedRetainer,
    selectedStandalone,
    selectedAddons,
    itemCount,
    monthlyTotal,
    oneTimeTotal,
    onboardingApplies,
    onboardingFee,
    onboardingWaiverEligible,
    hasMonthlyOnwards,
    hasOneTimeOnwards,
    hasOnwards: hasMonthlyOnwards || hasOneTimeOnwards,
    customItems,
    showLaunchToGrowthNudge,
    launchComboMonthlyTotal,
  };
}

/** Build formatted quote summary text for WhatsApp and CRM lead submissions. */
export function buildEstimateSummaryText(
  state: PricingSelectionState,
  estimate: CalculatedEstimate
): string {
  const lines: string[] = [
    "Hi Ryzeworks Team, here is my custom project estimate from ryzeworks.tech/pricing:",
    "",
  ];

  if (estimate.selectedRetainer) {
    lines.push(
      `• Retainer Plan: ${estimate.selectedRetainer.name} (${estimate.selectedRetainer.priceDisplay}${estimate.selectedRetainer.billingLabel})`
    );
    lines.push(
      `• Commitment: ${
        state.commitment === "3-months"
          ? "3 Months (Eligible for ₹5,000 onboarding waiver, subject to approval)"
          : "1 Month (+ ₹5,000 one-time onboarding)"
      }`
    );
  }

  if (estimate.selectedStandalone.length > 0) {
    lines.push("• Stand-Alone Bundles:");
    for (const pkg of estimate.selectedStandalone) {
      lines.push(
        `  - ${pkg.name}: ${pkg.priceDisplay}${
          pkg.isOnwards && !pkg.maxPrice ? " onwards" : ""
        }`
      );
    }
  }

  if (estimate.selectedAddons.length > 0) {
    lines.push("• Add-Ons:");
    for (const { addon, qty } of estimate.selectedAddons) {
      lines.push(`  - ${addon.name} ×${qty} (${addon.priceDisplay})`);
    }
  }

  if (state.adSpendBudget > 0) {
    lines.push(
      `• Est. Paid Ad Spend (Direct to Meta/Google): ${formatINR(
        state.adSpendBudget
      )} / month`
    );
  }

  if (state.urgentDelivery) {
    lines.push("• Urgent Turnaround: Requested (25%–50% surcharge applies)");
  }

  lines.push("");
  if (estimate.monthlyTotal > 0) {
    lines.push(
      `Estimated Monthly Fee: ${
        estimate.hasMonthlyOnwards ? "Starting from " : ""
      }${formatINR(estimate.monthlyTotal)} / month${
        estimate.hasMonthlyOnwards ? " onwards" : ""
      } + Applicable GST`
    );
  }
  if (estimate.oneTimeTotal > 0 || estimate.onboardingFee > 0) {
    lines.push(
      `Estimated One-Time / Shoot / Onboarding: ${
        estimate.hasOneTimeOnwards ? "Starting from " : ""
      }${formatINR(estimate.oneTimeTotal + estimate.onboardingFee)}${
        estimate.hasOneTimeOnwards ? " onwards" : ""
      } + Applicable GST`
    );
  }
  if (estimate.customItems.length > 0) {
    lines.push(`Custom-Quoted Items: ${estimate.customItems.join(", ")}`);
  }
  lines.push("Note: Quotation indicative & valid for 7 calendar days.");
  return lines.join("\n");
}

export function buildWhatsAppEstimateUrl(summaryText: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    summaryText
  )}`;
}

/** Client-side persisted pricing selection hook shared across /pricing routes. */
export function usePricingEstimator() {
  const [state, setState] = useState<PricingSelectionState>(
    DEFAULT_PRICING_STATE
  );
  const [isHydrated, setIsHydrated] = useState(false);

  const standaloneMap = useMemo(() => buildStandaloneLookup(), []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PricingSelectionState>;
        queueMicrotask(() => {
          setState({
            retainerId:
              parsed.retainerId === "launch" ||
              parsed.retainerId === "growth" ||
              parsed.retainerId === "performance"
                ? parsed.retainerId
                : null,
            commitment:
              parsed.commitment === "1-month" ? "1-month" : "3-months",
            standaloneIds: Array.isArray(parsed.standaloneIds)
              ? parsed.standaloneIds
              : [],
            addonQuantities:
              parsed.addonQuantities &&
              typeof parsed.addonQuantities === "object"
                ? parsed.addonQuantities
                : {},
            adSpendBudget:
              typeof parsed.adSpendBudget === "number"
                ? parsed.adSpendBudget
                : 0,
            urgentDelivery: Boolean(parsed.urgentDelivery),
          });
          setIsHydrated(true);
        });
        return;
      }
    } catch {
      // Ignore malformed local storage
    }
    queueMicrotask(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  }, [isHydrated, state]);

  const estimate = useMemo(
    () => calculateEstimate(state, standaloneMap),
    [standaloneMap, state]
  );

  const selectRetainer = useCallback((id: RetainerTierId | null) => {
    setState((prev) => ({
      ...prev,
      retainerId: prev.retainerId === id ? null : id,
    }));
  }, []);

  const setCommitment = useCallback((commitment: CommitmentPeriod) => {
    setState((prev) => ({ ...prev, commitment }));
  }, []);

  const toggleStandalone = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      standaloneIds: prev.standaloneIds.includes(id)
        ? prev.standaloneIds.filter((item) => item !== id)
        : [...prev.standaloneIds, id],
    }));
  }, []);

  const updateAddonQty = useCallback((id: string, delta: number) => {
    setState((prev) => {
      const next = Math.max(0, (prev.addonQuantities[id] || 0) + delta);
      const nextMap = { ...prev.addonQuantities };
      if (next === 0) {
        delete nextMap[id];
      } else {
        nextMap[id] = next;
      }
      return { ...prev, addonQuantities: nextMap };
    });
  }, []);

  const upgradeLaunchToGrowth = useCallback(() => {
    setState((prev) => {
      const nextAddons = { ...prev.addonQuantities };
      delete nextAddons["addon-extra-platform"];
      delete nextAddons["addon-meta-ads-starter"];
      return {
        ...prev,
        retainerId: "growth",
        addonQuantities: nextAddons,
      };
    });
  }, []);

  const setAdSpendBudget = useCallback((adSpendBudget: number) => {
    setState((prev) => ({ ...prev, adSpendBudget }));
  }, []);

  const toggleUrgentDelivery = useCallback(() => {
    setState((prev) => ({ ...prev, urgentDelivery: !prev.urgentDelivery }));
  }, []);

  const clearAll = useCallback(() => {
    setState(DEFAULT_PRICING_STATE);
  }, []);

  return {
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
  };
}
