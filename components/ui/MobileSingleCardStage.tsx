'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface MobileSingleCardStageProps<T> {
  items: T[];
  getKey: (item: T) => string;
  getHref?: (item: T) => string;
  getAriaLabel: (item: T, idx: number) => string;
  getItemLabel?: (item: T) => string;
  isHighlighted?: (item: T, idx: number) => boolean;
  renderCardBackdrop?: (item: T, idx: number) => React.ReactNode;
  renderCardContent: (item: T, idx: number) => React.ReactNode;
  statusPrefix: string;
  nextLabel: string;
  regionLabel: string;
  dotsAriaLabel: string;
  minStageHeightClass?: string;
  containerClassName?: string;
  plainCardWrapper?: boolean;
  showBottomNav?: boolean;
  scrollAnchorId?: string;
}

export function MobileSingleCardStage<T>({
  items,
  getKey,
  getHref,
  getAriaLabel,
  getItemLabel,
  isHighlighted,
  renderCardBackdrop,
  renderCardContent,
  statusPrefix,
  nextLabel,
  regionLabel,
  dotsAriaLabel,
  minStageHeightClass = 'min-h-[244px]',
  containerClassName = 'px-4 flex flex-col gap-3.5',
  plainCardWrapper = false,
  showBottomNav = false,
  scrollAnchorId,
}: MobileSingleCardStageProps<T>) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartXRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  const touchActiveRef = useRef<boolean>(false);

  const total = items.length;
  const activeItem = items[activeIdx];
  const paddedCurrent = String(activeIdx + 1).padStart(2, '0');
  const paddedTotal = String(total).padStart(2, '0');

  const goToIndex = (targetIdx: number, dir?: 1 | -1, shouldScrollToTop = false) => {
    if (total === 0) return;
    const nextIdx = (targetIdx + total) % total;
    if (nextIdx === activeIdx) return;
    setDirection(dir ?? (targetIdx > activeIdx ? 1 : -1));
    setActiveIdx(nextIdx);
    if (scrollAnchorId) {
      const el = document.getElementById(scrollAnchorId);
      const stackYAttr = el?.closest('[data-stack-y]')?.getAttribute('data-stack-y');
      const stackY = stackYAttr ? Number(stackYAttr) : null;
      const shouldRealign =
        shouldScrollToTop || (stackY !== null && window.scrollY > stackY + 80);

      if (shouldRealign) {
        if (stackY !== null && !Number.isNaN(stackY)) {
          window.scrollTo({ top: stackY, behavior: 'smooth' });
        } else {
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  if (!activeItem) return null;

  const nextIdx = total > 0 ? (activeIdx + 1) % total : 0;
  const nextItemTitle = getItemLabel ? getItemLabel(items[nextIdx]) : '';
  const topNextText = nextItemTitle ? `Next: ${nextItemTitle}` : nextLabel;
  const highlighted = Boolean(isHighlighted?.(activeItem, activeIdx));
  const href = getHref?.(activeItem);
  const cardClassName = plainCardWrapper
    ? 'w-full'
    : `relative overflow-hidden w-full rounded-2xl p-4 flex flex-col gap-2.5 transition-colors duration-150 border ${
        highlighted
          ? 'bg-[#18132E]/95 border-[#C4A5FF] shadow-[0_14px_34px_-12px_rgba(112,66,255,0.45)]'
          : 'bg-[#0D0A19]/92 border-[#2B2347] hover:border-[#C4A5FF]/60 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.75)]'
      }`;

  return (
    <div className={containerClassName}>
      {/* Counter & Next Control */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            role="status"
            aria-label={`Active ${statusPrefix.toLowerCase()}`}
            className="inline-block w-2 h-2 rounded-full bg-[#C4A5FF] shadow-[0_0_8px_rgba(196,165,255,0.8)]"
          />
          <span className="font-mono text-[11px] leading-[16px] tracking-[1.2px] text-[#9E98B3] tabular-nums">
            {statusPrefix} {paddedCurrent} / {paddedTotal}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goToIndex(activeIdx + 1, 1)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#7042FF]/25 border border-[#C4A5FF]/45 hover:bg-[#7042FF] text-[11px] leading-[15px] font-bold text-white transition-all cursor-pointer max-w-[62%]"
        >
          <span className="truncate">{topNextText}</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* Single-Card Right-to-Left Sliding Stage */}
      <div
        role="region"
        aria-label={regionLabel}
        onTouchStart={(e) => {
          if (e.touches.length !== 1) {
            touchActiveRef.current = false;
            return;
          }
          if (e.target instanceof HTMLElement && e.target.closest('button, a')) {
            touchActiveRef.current = false;
            return;
          }
          touchStartXRef.current = e.touches[0].clientX;
          touchStartYRef.current = e.touches[0].clientY;
          touchActiveRef.current = true;
        }}
        onTouchMove={(e) => {
          if (!touchActiveRef.current || e.touches.length !== 1) return;
          const dx = e.touches[0].clientX - touchStartXRef.current;
          const dy = e.touches[0].clientY - touchStartYRef.current;
          if (Math.abs(dy) > 16 && Math.abs(dy) >= Math.abs(dx)) {
            touchActiveRef.current = false;
          }
        }}
        onTouchCancel={() => {
          touchActiveRef.current = false;
        }}
        onTouchEnd={(e) => {
          if (!touchActiveRef.current || !e.changedTouches || !e.changedTouches[0]) {
            touchActiveRef.current = false;
            return;
          }
          touchActiveRef.current = false;
          const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
          const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
          if (Math.abs(deltaX) >= 56 && Math.abs(deltaX) > Math.abs(deltaY) * 1.6) {
            if (deltaX < 0) goToIndex(activeIdx + 1, 1);
            else goToIndex(activeIdx - 1, -1);
          }
        }}
        className={`relative w-full ${minStageHeightClass} overflow-hidden`}
      >
        <AnimatePresence initial={false} mode="wait" custom={direction}>
          <motion.div
            key={getKey(activeItem)}
            custom={direction}
            variants={{
              enter: (dir: 1 | -1) => ({ x: dir > 0 ? 48 : -48, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (dir: 1 | -1) => ({ x: dir > 0 ? -48 : 48, opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
            className="w-full"
          >
            {href ? (
              <Link href={href} className={cardClassName}>
                {renderCardBackdrop?.(activeItem, activeIdx)}
                {renderCardContent(activeItem, activeIdx)}
              </Link>
            ) : (
              <div className={cardClassName}>
                {renderCardBackdrop?.(activeItem, activeIdx)}
                {renderCardContent(activeItem, activeIdx)}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Optional Bottom Prev / Next Bar (for tall multi-item categories) */}
      {showBottomNav && total > 1 && (
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => goToIndex(activeIdx - 1, -1, true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-xs font-bold text-zinc-200 hover:text-white hover:border-[#C4A5FF]/50 transition-all cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Prev</span>
          </button>

          <button
            type="button"
            onClick={() => goToIndex(activeIdx + 1, 1, true)}
            className="flex-1 min-w-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7042FF] to-[#8C64FF] border border-[#C4A5FF]/50 text-xs font-extrabold text-white shadow-[0_0_20px_rgba(112,66,255,0.4)] hover:brightness-110 transition-all cursor-pointer"
          >
            <span className="truncate">{topNextText}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-1.5" aria-label={dotsAriaLabel}>
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={getKey(item)}
              type="button"
              onClick={() => goToIndex(idx, idx >= activeIdx ? 1 : -1)}
              aria-label={getAriaLabel(item, idx)}
              className="p-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-150 ${
                  isActive ? 'w-5 bg-[#C4A5FF]' : 'w-1.5 bg-white/[0.25]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default MobileSingleCardStage;
