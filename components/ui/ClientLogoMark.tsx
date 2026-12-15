import React from "react";
import { TRUSTED_CLIENTS } from "@/data/siteData";

interface ClientLogoMarkProps {
  client: (typeof TRUSTED_CLIENTS)[number];
  compact?: boolean;
}

export const ClientLogoMark: React.FC<ClientLogoMarkProps> = ({ client, compact = false }) => {
  if (client.logoUrl) {
    const isCircularEmblem = client.name === "Narchuvai foods";
    if (isCircularEmblem) {
      return (
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={client.logoUrl}
            alt={client.label}
            loading="lazy"
            className={`${compact ? "h-7 w-7" : "h-9 w-9 sm:h-10 sm:w-10"} rounded-full object-contain shrink-0`}
          />
          <span className={`${compact ? "text-xs" : "text-sm sm:text-base"} font-serif font-bold tracking-normal text-amber-100/95`}>
            Narchuvai Foods
          </span>
        </div>
      );
    }

    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={client.logoUrl}
        alt={client.label}
        loading="lazy"
        className={`${compact ? "h-6" : "h-7 sm:h-8"} w-auto object-contain select-none`}
      />
    );
  }

  switch (client.name) {
    case "Happy Break":
      return (
        <span className={`${compact ? "text-sm" : "text-lg sm:text-xl"} font-black tracking-tight text-amber-200/90 lowercase font-sans`}>
          happy break.
        </span>
      );
    case "Hair Mechanix":
      return (
        <span className={`${compact ? "text-xs tracking-[0.16em]" : "text-base sm:text-lg tracking-[0.18em]"} font-mono font-bold uppercase text-[#F5F3FF]`}>
          HAIR MECHANIX
        </span>
      );
    case "SAS Fitness":
      return (
        <div className="flex items-center gap-1.5">
          <span className={`${compact ? "text-sm" : "text-lg sm:text-xl"} font-black tracking-wider uppercase text-[#F5F3FF]`}>
            SAS
          </span>
          <span className={`${compact ? "text-[10px]" : "text-[11px]"} font-mono font-semibold tracking-widest text-[#4ADE80] uppercase`}>
            FITNESS
          </span>
        </div>
      );
    case "Reybha Couture":
      return (
        <span className={`${compact ? "text-sm" : "text-lg sm:text-xl"} font-serif font-bold tracking-widest uppercase text-[#F5F3FF]/95`}>
          REYBHA COUTURE
        </span>
      );
    case "MRL solutions":
      return (
        <div className="flex items-center gap-1.5 font-mono">
          <span className={`${compact ? "text-sm" : "text-lg"} font-bold tracking-tight text-[#F5F3FF]`}>MRL</span>
          <span className={`${compact ? "text-[11px]" : "text-xs"} text-[#9E98B3] font-light`}>solutions</span>
        </div>
      );
    case "Sri Pragyaa CA institute":
      return (
        <div className="flex items-center gap-2">
          <span className={`${compact ? "text-sm" : "text-lg"} font-semibold tracking-tight text-[#F5F3FF]`}>
            Sri Pragyaa
          </span>
          <span className={`${compact ? "text-[9px] px-1" : "text-[10px] px-1.5"} font-mono text-[#60A5FA] border border-[#2B2347] py-0.5 rounded uppercase`}>
            CA Institute
          </span>
        </div>
      );
    case "Studio madras":
      return (
        <span className={`${compact ? "text-xs tracking-[0.18em]" : "text-base tracking-[0.2em]"} font-mono font-bold uppercase text-[#F5F3FF]/90`}>
          STUDIO MADRAS
        </span>
      );
    case "Nostic":
      return (
        <div className="flex items-center gap-1.5">
          <span className={`${compact ? "text-sm" : "text-lg sm:text-xl"} font-black tracking-wide uppercase bg-gradient-to-r from-cyan-300 via-amber-300 to-rose-400 bg-clip-text text-transparent`}>
            NOSTIC
          </span>
        </div>
      );
    case "Vazhiyoram":
      return (
        <span className={`${compact ? "text-sm tracking-[0.14em]" : "text-base sm:text-lg tracking-[0.18em]"} font-serif font-bold uppercase text-amber-200/95`}>
          VAZHIYORAM
        </span>
      );
    default:
      return (
        <span className={`${compact ? "text-sm" : "text-lg"} font-bold text-[#F5F3FF]`}>
          {client.label || client.name}
        </span>
      );
  }
};

export default ClientLogoMark;
