"use client";

import React, { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface FloatingMenuItem {
  label: string;
  href: string;
  icon: ReactNode;
  isActive?: boolean;
}

interface FloatingActionMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: FloatingMenuItem[];
  anchor?: "bottom" | "top";
}

export const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({
  isOpen,
  onClose,
  items,
  anchor = "bottom",
}) => {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const total = items.length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Soft Dark Blur Scrim Behind Floating Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="lg:hidden fixed inset-0 z-40 bg-[#05030D]/60 backdrop-blur-sm"
          />

          {/* Right-Aligned Staggered Obsidian-Violet Pills */}
          <nav
            aria-label="More pages"
            className={`lg:hidden fixed right-4 z-50 flex flex-col items-end gap-2.5 ${
              anchor === "bottom"
                ? "bottom-[98px]"
                : "top-24"
            }`}
            style={
              anchor === "bottom"
                ? { paddingBottom: "env(safe-area-inset-bottom, 0px)" }
                : undefined
            }
          >
            {items.map((item, idx) => {
              const staggerDelay = reduceMotion
                ? 0
                : anchor === "bottom"
                  ? (total - 1 - idx) * 0.04
                  : idx * 0.04;

              return (
                <motion.div
                  key={item.href + item.label}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: 18,
                          y: anchor === "bottom" ? 8 : -8,
                          filter: "blur(8px)",
                        }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: 16,
                          y: anchor === "bottom" ? 6 : -6,
                          filter: "blur(6px)",
                        }
                  }
                  transition={{
                    duration: 0.24,
                    delay: staggerDelay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full backdrop-blur-xl border text-[13px] leading-[17px] font-medium transition-colors duration-150 ${
                      item.isActive
                        ? "bg-[#1B1336]/95 border-[#C4A5FF]/70 text-white shadow-[0_0_22px_-6px_rgba(124,58,237,0.75)]"
                        : "bg-[#0B0813]/92 border-[#C4A5FF]/25 hover:border-[#C4A5FF]/60 text-[#F5F3FF] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)]"
                    }`}
                  >
                    <span className="text-[#A78BFA] flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </nav>
        </>
      )}
    </AnimatePresence>
  );
};
