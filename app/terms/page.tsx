import React from "react";
import type { Metadata } from "next";
import {
  PolicyDocumentView,
  type PolicySection,
} from "@/components/legal/PolicyDocumentView";

export const metadata: Metadata = {
  title: "Terms of Use | Ryzeworks",
  description:
    "Terms governing website use, creative deliverables, indicative quotations, and engagement standards at Ryzeworks.",
  alternates: {
    canonical: "https://www.ryzeworks.tech/terms",
  },
};

const TERMS_SECTIONS: PolicySection[] = [
  {
    title: "Using this website",
    paragraphs: [
      "Use the website lawfully. Do not interfere with its operation, seek unauthorised access, submit fraudulent information or misuse other people’s content.",
    ],
  },
  {
    title: "Website content and ownership",
    paragraphs: [
      "Ryzeworks or its licensors own the original writing, designs, images and videos on this site. Client trademarks and third-party materials belong to their respective owners. Obtain permission before copying, distributing or commercially using protected work unless the law permits your use.",
    ],
  },
  {
    title: "Enquiries, quotations and fees",
    paragraphs: [
      "An enquiry or consultation does not create a service agreement. Our written project agreement sets out scope, deliverables, timelines, revisions and payment terms for branding, content production, social media, influencer campaigns and other services.",
      "Website prices are indicative. Unless the quotation includes them, advertising spend, talent and influencer fees, location rentals and other third-party costs are separate.",
    ],
  },
  {
    title: "Creative deliverables",
    paragraphs: [
      "The project agreement governs ownership and usage rights. Unless agreed in writing, deliverables exclude raw footage, editable files, unused concepts and internal materials. We showcase client work only with the necessary permissions.",
    ],
  },
  {
    title: "Results and external platforms",
    paragraphs: [
      "Audience behaviour, budgets, competition and platform changes affect results. Unless expressly agreed in writing, we do not guarantee sales, leads, reach, follower growth, footfall or advertising returns. Third-party outages and platform restrictions may affect delivery.",
    ],
  },
  {
    title: "Liability and governing law",
    paragraphs: [
      "To the extent permitted by law, we exclude liability for indirect or consequential losses arising from website use or reliance on general website information. Mandatory legal rights remain unaffected. Indian law applies. Subject to applicable law, competent courts in Chennai have jurisdiction over website disputes.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyDocumentView
      badge="CLIENT ENGAGEMENT TERMS"
      title="Terms of Use"
      lastUpdated="18 December 2026"
      intro="These terms govern your use of the Ryzeworks website. By using the site, you agree to these terms."
      sections={TERMS_SECTIONS}
      footerNote={
        <>
          We publish revised terms here. Contact us at{" "}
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
