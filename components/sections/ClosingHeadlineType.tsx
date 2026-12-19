"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { TextType } from "@/components/ui/TextType";

interface RouteHeadlineConfig {
  prefix: string;
  endings: string[];
}

function getClosingHeadlineConfig(pathname: string | null): RouteHeadlineConfig {
  const path = pathname ?? "/";

  if (
    path.startsWith("/work") ||
    path.startsWith("/case-studies") ||
    path.startsWith("/projects")
  ) {
    return {
      prefix: "READY TO BUILD",
      endings: [
        "SOMETHING ICONIC?",
        "WORK THAT SCALES?",
        "CULTURAL MOMENTUM?",
        "LASTING AUTHORITY?",
      ],
    };
  }

  if (path.startsWith("/services")) {
    return {
      prefix: "FROM FIRST FRAME",
      endings: [
        "TO MARKET EDGE.",
        "TO LOYAL AUDIENCES.",
        "TO REAL REVENUE.",
        "TO BRAND AUTHORITY.",
      ],
    };
  }

  if (path.startsWith("/ai")) {
    return {
      prefix: "HUMAN CRAFT MEETS",
      endings: [
        "AI VELOCITY.",
        "STRATEGIC SCALE.",
        "CREATIVE PRECISION.",
        "YOUR NEXT EDGE.",
      ],
    };
  }

  if (
    path.startsWith("/contact") ||
    path.startsWith("/start-a-project") ||
    path.startsWith("/advertise")
  ) {
    return {
      prefix: "LET'S LAUNCH YOUR",
      endings: [
        "NEXT BIG MOVE.",
        "CATEGORY EDGE.",
        "CAMPAIGN ENGINE.",
        "GROWTH ENGINE.",
      ],
    };
  }

  if (
    path.startsWith("/insights") ||
    path.startsWith("/reports") ||
    path.startsWith("/resources")
  ) {
    return {
      prefix: "TURN INSIGHT INTO",
      endings: [
        "MARKET EDGE.",
        "UNFAIR ADVANTAGE.",
        "CREATIVE MOMENTUM.",
        "BRAND GROWTH.",
      ],
    };
  }

  if (path.startsWith("/careers")) {
    return {
      prefix: "CREATE WORK THAT",
      endings: [
        "DEFINES CULTURE.",
        "SHAPES BRANDS.",
        "LEAVES A MARK.",
        "SETS THE STANDARD.",
      ],
    };
  }

  return {
    prefix: "LET'S TURN YOUR BRAND",
    endings: [
      "INTO YOUR EDGE.",
      "INTO AN ICON.",
      "INTO CULTURE.",
      "INTO MOMENTUM.",
      "INTO REVENUE.",
      "INTO DISTINCTION.",
    ],
  };
}

export const ClosingHeadlineType: React.FC = () => {
  const pathname = usePathname();
  const { prefix, endings } = getClosingHeadlineConfig(pathname);

  return (
    <h2 className="font-display text-[24px] sm:text-[34px] md:text-[42px] leading-[1.15] tracking-[-0.5px] font-semibold uppercase text-[#F8F7FF] max-w-4xl flex flex-col items-center text-center">
      <span>{prefix}</span>
      <span className="mt-1 sm:mt-0.5 text-[#B896FF] min-h-[1.2em] inline-flex items-center justify-center">
        <TextType
          key={prefix}
          as="span"
          text={endings}
          typingSpeed={55}
          variableSpeed={{ min: 42, max: 72 }}
          pauseDuration={2400}
          deletingSpeed={42}
          deleteMode="backspace"
          typeEffect="none"
          mistakes={0}
          cursorStyle="bar"
          cursorColor="#7C3AED"
          cursorBlinkDuration={0.55}
          cursorGlide={true}
          startOnVisible={true}
          loop={true}
        />
      </span>
    </h2>
  );
};
