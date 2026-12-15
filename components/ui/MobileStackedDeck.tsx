'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface MobileStackedDeckProps<T> {
  items: T[];
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
  getKey: (item: T) => string;
  getHref: (item: T) => string;
  getAriaLabel: (item: T, idx: number) => string;
  renderCardContent: (item: T, isActive: boolean, idx: number) => React.ReactNode;
  statusPrefix?: string;
  nextLabel: string;
  regionLabel: string;
  minDeckHeightClass: string;
  dotsAriaLabel: string;
}

export function MobileStackedDeck<T>({
  items,
  activeIdx,
  onChangeIdx,
  getKey,
  getHref,
  getAriaLabel,
  renderCardContent,
  statusPrefix = 'CARD',
  nextLabel,
  regionLabel,
  minDeckHeightClass,
  dotsAriaLabel,
}: MobileStackedDeckProps<T>) {
  const touchStartXRef = useRef<number>(0);
  const total = items.length;

  const cycleCard = (index: number) => {
    if (total === 0) return;
    onChangeIdx((index + total) % total);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Deck Status & Next Control */}
      <div className="px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            role="status"
            aria-label={`Active ${statusPrefix.toLowerCase()}`}
            className="inline-block w-2 h-2 rounded-full bg-[#C4A5FF] shadow-[0_0_8px_rgba(196,165,255,0.8)]"
          />
          <span className="font-mono text-[11px] leading-[16px] tracking-[1.2px] text-[#9E98B3] tabular-nums">
            {statusPrefix} {activeIdx + 1} / {total}
          </span>
        </div>

        <button
          type="button"
          onClick={() => cycleCard(activeIdx + 1)}
          className="inline-flex items-center gap-1 text-[12px] leading-[16px] tracking-[0.4px] font-semibold text-[#C4A5FF] hover:text-white transition-colors"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Stacked Fanned Card Deck */}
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
            cycleCard(deltaX < 0 ? activeIdx + 1 : activeIdx - 1);
          }
        }}
        className={`relative w-full ${minDeckHeightClass} flex items-start justify-center overflow-hidden py-2`}
      >
        {items.map((item, idx) => {
          const offset = (idx - activeIdx + total) % total;
          const isActive = offset === 0;
          const isNext = offset === 1;
          const isPrev = offset === total - 1;

          let deckStyle: React.CSSProperties;
          if (isActive) {
            deckStyle = {
              zIndex: 30,
              transform: 'translateX(0px) translateY(0px) scale(1) rotate(0deg)',
              opacity: 1,
              pointerEvents: 'auto',
            };
          } else if (isNext) {
            deckStyle = {
              zIndex: 20,
              transform: 'translateX(44px) translateY(8px) scale(0.93) rotate(4deg)',
              opacity: 0.9,
              pointerEvents: 'auto',
            };
          } else if (isPrev) {
            deckStyle = {
              zIndex: 10,
              transform: 'translateX(-44px) translateY(8px) scale(0.93) rotate(-4deg)',
              opacity: 0.9,
              pointerEvents: 'auto',
            };
          } else {
            deckStyle = {
              zIndex: 0,
              transform: 'translateX(0px) translateY(14px) scale(0.86) rotate(0deg)',
              opacity: 0,
              pointerEvents: 'none',
            };
          }

          return (
            <Link
              key={getKey(item)}
              href={getHref(item)}
              onClick={(e) => {
                if (!isActive) {
                  e.preventDefault();
                  cycleCard(idx);
                }
              }}
              style={deckStyle}
              className={`absolute top-2 w-[232px] rounded-2xl bg-[#0D0A19] border p-3.5 flex flex-col gap-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'border-[#C4A5FF] shadow-[0_24px_48px_rgba(0,0,0,0.85)]'
                  : 'border-[#2B2347] shadow-[0_14px_32px_rgba(0,0,0,0.65)]'
              }`}
            >
              {renderCardContent(item, isActive, idx)}
            </Link>
          );
        })}
      </div>

      {/* Progress Dots */}
      <div className="px-4 flex items-center justify-center gap-1.5" aria-label={dotsAriaLabel}>
        {items.map((item, idx) => {
          const isDotActive = idx === activeIdx;
          return (
            <button
              key={getKey(item)}
              type="button"
              onClick={() => cycleCard(idx)}
              aria-label={getAriaLabel(item, idx)}
              className="p-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-150 ${
                  isDotActive ? 'w-5 bg-[#C4A5FF]' : 'w-1.5 bg-white/[0.25]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default MobileStackedDeck;
