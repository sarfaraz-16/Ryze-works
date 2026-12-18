'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export interface MobileSingleCardStageProps<T> {
  items: T[];
  getKey: (item: T) => string;
  getHref?: (item: T) => string;
  getAriaLabel: (item: T, idx: number) => string;
  isHighlighted?: (item: T, idx: number) => boolean;
  renderCardContent: (item: T, idx: number) => React.ReactNode;
  statusPrefix: string;
  nextLabel: string;
  regionLabel: string;
  dotsAriaLabel: string;
  minStageHeightClass?: string;
  containerClassName?: string;
}

export function MobileSingleCardStage<T>({
  items,
  getKey,
  getHref,
  getAriaLabel,
  isHighlighted,
  renderCardContent,
  statusPrefix,
  nextLabel,
  regionLabel,
  dotsAriaLabel,
  minStageHeightClass = 'min-h-[244px]',
  containerClassName = 'px-4 flex flex-col gap-3.5',
}: MobileSingleCardStageProps<T>) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartXRef = useRef<number>(0);

  const total = items.length;
  const activeItem = items[activeIdx];
  const paddedCurrent = String(activeIdx + 1).padStart(2, '0');
  const paddedTotal = String(total).padStart(2, '0');

  const goToIndex = (targetIdx: number, dir?: 1 | -1) => {
    if (total === 0) return;
    const nextIdx = (targetIdx + total) % total;
    if (nextIdx === activeIdx) return;
    setDirection(dir ?? (targetIdx > activeIdx ? 1 : -1));
    setActiveIdx(nextIdx);
  };

  if (!activeItem) return null;

  const highlighted = Boolean(isHighlighted?.(activeItem, activeIdx));
  const href = getHref?.(activeItem);
  const cardClassName = `w-full rounded-2xl p-4 flex flex-col gap-2.5 transition-colors duration-150 border ${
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
          className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#C4A5FF] hover:text-white transition-colors"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Single-Card Right-to-Left Sliding Stage */}
      <div
        role="region"
        aria-label={regionLabel}
        onTouchStart={(e) => {
          if (e.touches && e.touches[0]) {
            touchStartXRef.current = e.touches[0].clientX;
          }
        }}
        onTouchEnd={(e) => {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
          if (Math.abs(deltaX) > 36) {
            if (deltaX < 0) goToIndex(activeIdx + 1, 1);
            else goToIndex(activeIdx - 1, -1);
          }
        }}
        className={`relative w-full ${minStageHeightClass} overflow-hidden`}
      >
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div
            key={getKey(activeItem)}
            custom={direction}
            variants={{
              enter: (dir: 1 | -1) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
              center: { x: '0%', opacity: 1 },
              exit: (dir: 1 | -1) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
            className="w-full"
          >
            {href ? (
              <Link href={href} className={cardClassName}>
                {renderCardContent(activeItem, activeIdx)}
              </Link>
            ) : (
              <div className={cardClassName}>
                {renderCardContent(activeItem, activeIdx)}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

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
