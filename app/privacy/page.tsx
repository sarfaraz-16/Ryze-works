import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  PolicyDocumentView,
  type PolicySection,
} from "@/components/legal/PolicyDocumentView";

export const metadata: Metadata = {
  title: "Privacy Policy | Ryzeworks",
  description:
    "How Ryzeworks handles personal and enquiry information when you visit our website or contact our team.",
  alternates: {
    canonical: "https://www.ryzeworks.tech/privacy",
  },
};

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    title: "Information we collect",
    paragraphs: [
      "When you enquire, you may share your name, email address, phone number, business name, social media profiles, project brief and budget. Please leave passwords and payment details out of your enquiry.",
      <>
        Our website may record your IP address, browser, device information and
        pages visited. Our{" "}
        <Link
          href="/cookie-policy"
          className="text-[#C4A5FF] hover:text-white underline underline-offset-4 transition-colors"
        >
          Cookie Policy
        </Link>{" "}
        explains how optional tracking works.
      </>,
    ],
  },
  {
    title: "How we use your information",
    paragraphs: [
      "We use enquiry details to respond, arrange consultations, prepare quotes and deliver agreed services. We use technical information to protect the website and understand how visitors use it. We send promotional messages only if you opt in.",
    ],
  },
  {
    title: "Who can access your information",
    paragraphs: [
      "We do not sell or rent your personal information. We may share relevant details with authorised team members, creative partners and technology providers who help us deliver services. We may also disclose information when required by law. External websites have their own privacy policies.",
    ],
  },
  {
    title: "Security and retention",
    paragraphs: [
      "We use reasonable safeguards to prevent unauthorised access, loss and misuse. No online system is completely secure. We keep information only as long as needed for the purposes above, contractual obligations, legal requirements or dispute resolution.",
    ],
  },
  {
    title: "Your choices and complaints",
    paragraphs: [
      "Contact us to request access, correction or deletion, withdraw consent, unsubscribe or raise a concern. We handle requests under applicable law. Withdrawing consent may affect services that require the information. We publish policy changes here.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PolicyDocumentView
      badge="PRIVACY & DATA GOVERNANCE"
      title="Privacy Policy"
      lastUpdated="18 December 2026"
      intro="Ryzeworks operates this website. This policy explains how we handle information when you visit our website or contact our team."
      sections={PRIVACY_SECTIONS}
      footerNote={
        <>
          Privacy enquiries and grievances:{" "}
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
