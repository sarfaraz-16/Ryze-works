import React from "react";
import type { Metadata } from "next";
import {
  PolicyDocumentView,
  type PolicySection,
} from "@/components/legal/PolicyDocumentView";

export const metadata: Metadata = {
  title: "Cookie Policy | Ryzeworks",
  description:
    "How Ryzeworks uses cookies, analytics, and preference controls across our website.",
  alternates: {
    canonical: "https://www.ryzeworks.tech/cookie-policy",
  },
};

const COOKIE_SECTIONS: PolicySection[] = [
  {
    title: "Types of cookies we may use",
    paragraphs: [
      "Essential cookies support core functions such as security and saving your cookie choices. They remain active when you reject optional cookies.",
      "Functional cookies remember preferences and enable optional features such as embedded media.",
      "Analytics cookies help us understand which pages visitors use and where they encounter difficulties.",
      "Marketing cookies help measure advertising performance and show relevant ads.",
    ],
  },
  {
    title: "Providers and duration",
    paragraphs: [
      "Session cookies usually expire when you close your browser. Persistent cookies remain until they expire or you delete them.",
    ],
  },
  {
    title: "Managing your choices",
    paragraphs: [
      "Where a cookie banner appears, use it to choose which optional cookies to allow.",
      "Your browser also lets you block or remove stored cookies. Blocking essential cookies may affect website features. Clearing cookies may reset your saved choices.",
    ],
  },
  {
    title: "Third-party content",
    paragraphs: [
      "Embedded videos and social media features may allow their providers to collect information about your interactions. The providers’ own privacy policies explain how they use that information.",
    ],
  },
  {
    title: "Updates and contact",
    paragraphs: [
      "We update this page when our use of cookies changes. For questions about cookies or your preferences, contact teamryzeworks@gmail.com.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <PolicyDocumentView
      badge="COOKIES & PREFERENCES"
      title="Cookie Policy"
      lastUpdated="18 December 2026"
      intro="Ryzeworks may use cookies and similar technologies on this website. Cookies are small files stored on your device. They can remember preferences and help us understand how visitors use our website."
      sections={COOKIE_SECTIONS}
      footerNote={
        <>
          Cookie questions:{" "}
          <a
            href="mailto:teamryzeworks@gmail.com"
            className="text-[#C4A5FF] hover:text-white underline underline-offset-4"
          >
            teamryzeworks@gmail.com
          </a>
        </>
      }
    />
  );
}
