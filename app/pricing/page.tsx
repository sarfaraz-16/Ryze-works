import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { PricingCatalogueClient } from "@/components/pricing/PricingCatalogueClient";

export const metadata: Metadata = {
  title: "Pricing & Cost Estimator | Ryzeworks",
  description:
    "Explore Ryzeworks monthly growth retainers, standalone video and branding bundles, and build an instant custom scope estimate.",
  alternates: {
    canonical: "https://www.ryzeworks.tech/pricing",
  },
  openGraph: {
    title: "Pricing & Cost Estimator | Ryzeworks",
    description:
      "Monthly creative & performance retainers, modular add-ons, standalone production packs, and instant cost estimation.",
    url: "https://www.ryzeworks.tech/pricing",
    siteName: "Ryzeworks",
    type: "website",
  },
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#030014]/40 text-zinc-100 overflow-x-clip relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      {/* Hero & Cosmic Nebula Ambient Backlights (lets 3D CosmicBackground stardust show through) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[620px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_40%,rgba(67,24,209,0.12),transparent_42%),radial-gradient(circle_at_85%_78%,rgba(112,66,255,0.10),transparent_45%)]"
      />
      <Navbar />
      <PricingCatalogueClient />
    </main>
  );
}
