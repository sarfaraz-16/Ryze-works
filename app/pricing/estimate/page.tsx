import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { EstimateReviewClient } from "@/components/pricing/EstimateReviewClient";

export const metadata: Metadata = {
  title: "Review Custom Estimate | Ryzeworks",
  description:
    "Review your customized Ryzeworks retainer, standalone pack, and modular add-ons estimate, or send it directly to our team.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PricingEstimatePage() {
  return (
    <main className="min-h-screen bg-[#030014]/40 text-zinc-100 overflow-x-clip relative selection:bg-[#7042FF]/30 selection:text-[#B896FF]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[620px] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(112,66,255,0.28),rgba(8,4,23,0))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_40%,rgba(67,24,209,0.12),transparent_42%),radial-gradient(circle_at_85%_78%,rgba(112,66,255,0.10),transparent_45%)]"
      />
      <Navbar />
      <EstimateReviewClient />
    </main>
  );
}
