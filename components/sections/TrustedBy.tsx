import React from "react";
import { TRUSTED_CLIENTS } from "@/data/siteData";
import { ClientLogoMark } from "@/components/ui/ClientLogoMark";

export const TrustedBy: React.FC = () => {

  return (
    <section id="clients" className="relative z-20 bg-[#080417] border-y border-white/[0.08] py-5 mb-10 overflow-hidden select-none">
      {/* Edge gradient masks for seamless marquee fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#080417] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080417] to-transparent z-10 pointer-events-none" />

      <div className="text-center mb-4">
        <p className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.25em] text-zinc-400 uppercase">
          TRUSTED BY BRANDS WE COLLABORATE WITH
        </p>
      </div>

      {/* Infinite continuous marquee track */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-16 sm:gap-24 opacity-75 hover:opacity-100 transition-opacity duration-300">
          {[...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS, ...TRUSTED_CLIENTS].map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="flex items-center justify-center shrink-0 px-2 transition-transform duration-200 hover:scale-105"
            >
              <ClientLogoMark client={client} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
