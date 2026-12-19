"use client";

import React, {
  Children,
  Fragment,
  isValidElement,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import "./ScrollStack.css";

const resolveOffset = (value: number | string, size: number): number => {
  if (typeof value === "number") return value;
  const text = String(value).trim();
  if (text.endsWith("%")) return (parseFloat(text) / 100) * size;
  return parseFloat(text) || 0;
};

const toLength = (value: number | string): string =>
  typeof value === "number" ? `${value}px` : value;

const scrollsInside = (
  node: EventTarget | null,
  stop: HTMLElement | null,
  delta: number
): boolean => {
  let element = node instanceof HTMLElement ? node : null;
  while (element && element !== stop) {
    if (element.scrollHeight > element.clientHeight + 1) {
      const overflow = getComputedStyle(element).overflowY;
      if (overflow === "auto" || overflow === "scroll") {
        if (
          delta > 0
            ? element.scrollTop + element.clientHeight <
              element.scrollHeight - 1
            : element.scrollTop > 0
        ) {
          return true;
        }
      }
    }
    element = element.parentElement;
  }
  return false;
};

export interface ScrollStackItemProps {
  children: ReactNode;
  id?: string;
  itemClassName?: string;
  style?: CSSProperties;
}

/** Individual sticky-stacking card with a dark-obsidian depth shade overlay. */
export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  id,
  itemClassName = "",
  style,
}) => (
  <div
    id={id}
    className={`scroll-stack-card scroll-mt-24 ${itemClassName}`.trim()}
    style={style}
  >
    <div className="relative z-10">{children}</div>
    <span className="scroll-stack-card__shade" aria-hidden="true" />
  </div>
);

export interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemStackDistance?: number;
  stackPosition?: number | string;
  bottomClearance?: number;
  itemScale?: number;
  baseScale?: number;
  dimAmount?: number;
  blurAmount?: number;
  tiltAmount?: number;
  rotationAmount?: number;
  holdDistance?: number;
  smoothScroll?: boolean;
  snap?: boolean;
  useWindowScroll?: boolean;
  minDesktopWidth?: number;
  onStackComplete?: () => void;
}

interface RuntimeSettings {
  itemDistance: number;
  itemStackDistance: number;
  stackPosition: number | string;
  bottomClearance: number;
  itemScale: number;
  baseScale: number;
  dimAmount: number;
  blurAmount: number;
  tiltAmount: number;
  rotationAmount: number;
  holdDistance: number;
  smoothScroll: boolean;
  snap: boolean;
  onStackComplete?: () => void;
}

/**
 * Sticky scroll-stacking container adapted for Ryzeworks' TypeScript + Next.js
 * architecture: automatically clamps tall cards so bottom CTAs remain visible
 * before the next stack overlaps, working seamlessly on both mobile and desktop.
 */
export const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  itemDistance = 36,
  itemStackDistance = 12,
  stackPosition = 92,
  bottomClearance = 88,
  itemScale = 0.02,
  baseScale = 0.9,
  dimAmount = 0.36,
  blurAmount = 0,
  tiltAmount = 0,
  rotationAmount = 0,
  holdDistance = 40,
  smoothScroll = false,
  snap = false,
  useWindowScroll = true,
  minDesktopWidth = 0,
  onStackComplete,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<RuntimeSettings | null>(null);
  const scheduleRef = useRef<(() => void) | null>(null);
  const [slotTops, setSlotTops] = useState<string[]>([]);
  const [desktopActive, setDesktopActive] = useState(false);

  const items = Children.toArray(children);

  useLayoutEffect(() => {
    settingsRef.current = {
      itemDistance,
      itemStackDistance,
      stackPosition,
      bottomClearance,
      itemScale,
      baseScale,
      dimAmount,
      blurAmount,
      tiltAmount,
      rotationAmount,
      holdDistance,
      smoothScroll,
      snap,
      onStackComplete,
    };
    scheduleRef.current?.();
  });

  useLayoutEffect(() => {
    const root = rootRef.current;
    const inner = innerRef.current;
    const end = endRef.current;
    if (!root || !inner || !end) return undefined;

    const windowed = useWindowScroll;
    const target: Window | HTMLDivElement = windowed ? window : root;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia(`(min-width: ${minDesktopWidth}px)`);
    const cache = new Map<string, string | number>();

    let frame = 0;
    let glide = 0;
    let rest = 0;
    let complete = false;
    let gliding = false;
    let pressed = false;
    let current = 0;
    let goal = 0;
    let written = 0;
    let last = 0;
    let points: number[] = [];
    let reach = 0;

    const readScroll = () => (windowed ? window.scrollY : root.scrollTop);
    const maxScroll = () =>
      windowed
        ? document.documentElement.scrollHeight - window.innerHeight
        : root.scrollHeight - root.clientHeight;
    const writeScroll = (value: number) => {
      written = value;
      target.scrollTo({ top: value, behavior: "instant" });
    };

    const write = (
      key: string,
      value: string | number,
      apply: (v: string | number) => void
    ) => {
      if (cache.get(key) === value) return false;
      cache.set(key, value);
      apply(value);
      return true;
    };

    const resetVisuals = (slots: HTMLElement[]) => {
      write("padTop", 0, (v) => {
        inner.style.paddingTop = `${v}px`;
      });
      write("endHeight", 0, (v) => {
        end.style.height = `${v}px`;
      });
      slots.forEach((slot, i) => {
        const card = slot.firstElementChild as HTMLElement | null;
        if (!card) return;
        write(`transform${i}`, "", (v) => {
          card.style.transform = String(v);
        });
        write(`filter${i}`, "", (v) => {
          card.style.filter = String(v);
        });
        write(`dim${i}`, "0", (v) => {
          card.style.setProperty("--scroll-stack-dim", String(v));
        });
      });
    };

    const update = () => {
      frame = 0;
      const settings = settingsRef.current;
      const slots = Array.from(inner.children).filter((child): child is HTMLElement =>
        child.hasAttribute("data-stack-slot")
      );
      if (!settings || !slots.length) return;

      const isDesktop = desktopQuery.matches;
      setDesktopActive((prev) => (prev === isDesktop ? prev : isDesktop));

      if (!isDesktop) {
        resetVisuals(slots);
        return;
      }

      const viewHeight = windowed ? window.innerHeight : root.clientHeight;
      const viewTop = windowed
        ? 0
        : root.getBoundingClientRect().top + root.clientTop;
      const stackTop = resolveOffset(settings.stackPosition, viewHeight);
      const offset = settings.itemStackDistance;
      const heights = slots.map((slot) => slot.offsetHeight);
      const tops = slots.map((slot) => slot.getBoundingClientRect().top);

      // Clamp sticky top when a card is taller than the viewport so bottom CTAs clear before overlap
      const computedSlotTops = heights.map((h, i) => {
        const baseTop = stackTop + i * offset;
        const maxTopForVisibility = viewHeight - h - settings.bottomClearance;
        const clamped = h > viewHeight - baseTop - settings.bottomClearance
          ? Math.min(baseTop, maxTopForVisibility)
          : baseTop;
        return `${Math.round(clamped)}px`;
      });

      setSlotTops((prev) => {
        if (
          prev.length === computedSlotTops.length &&
          prev.every((val, idx) => val === computedSlotTops[idx])
        ) {
          return prev;
        }
        return computedSlotTops;
      });

      const padTop = windowed ? 0 : stackTop;
      const endHeight = settings.holdDistance;

      let moved = write("padTop", padTop, (value) => {
        inner.style.paddingTop = `${value}px`;
      });
      moved =
        write("endHeight", endHeight, (value) => {
          end.style.height = `${value}px`;
        }) || moved;

      let flow =
        inner.getBoundingClientRect().top - viewTop + readScroll() + padTop;
      points = heights.map((height, i) => {
        const point = flow - stackTop - i * offset;
        slots[i]?.setAttribute(
          "data-stack-y",
          String(Math.max(0, Math.round(point)))
        );
        flow += height + settings.itemDistance;
        return point;
      });
      reach = Math.max(40, (heights[0] + settings.itemDistance - offset) / 2);

      const depths = slots.map(() => 0);
      let lastCover = 0;
      for (let j = 1; j < slots.length; j++) {
        const prevSlotTop = parseFloat(computedSlotTops[j - 1]) || stackTop;
        const pinBefore = viewTop + prevSlotTop;
        const start = pinBefore + heights[j - 1];
        const span = Math.max(1, start - (viewTop + stackTop + j * offset));
        const cover = Math.min(1, Math.max(0, (start - tops[j]) / span));
        for (let i = 0; i < j; i++) depths[i] += cover;
        lastCover = cover;
      }

      const dimStep = Math.min(Math.max(settings.dimAmount, 0), 1);
      slots.forEach((slot, i) => {
        const card = slot.firstElementChild as HTMLElement | null;
        if (!card) return;
        const depth = depths[i];
        const lean = Math.min(depth, 1);
        const scale = Math.max(
          Math.min(settings.baseScale, 1),
          1 - depth * settings.itemScale
        );
        const tilt = -lean * settings.tiltAmount;
        const turn = lean * settings.rotationAmount * (i % 2 ? -1 : 1);
        const blur = depth * settings.blurAmount;
        const dim = 1 - Math.pow(1 - dimStep, depth);
        const transform =
          depth < 0.0005 || motion.matches
            ? ""
            : `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) rotate(${turn.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        write(`transform${i}`, transform, (value) => {
          card.style.transform = String(value);
        });
        write(
          `filter${i}`,
          blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : "",
          (value) => {
            card.style.filter = String(value);
          }
        );
        write(`dim${i}`, dim.toFixed(3), (value) => {
          card.style.setProperty("--scroll-stack-dim", String(value));
        });
      });

      const done = slots.length > 1 && lastCover >= 0.999;
      if (done !== complete) {
        complete = done;
        if (done) settings.onStackComplete?.();
      }

      if (moved) schedule();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const settleSoon = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(settle, 140);
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (Math.abs(readScroll() - written) > 2) {
        gliding = false;
        glide = 0;
        settleSoon();
        return;
      }
      current += (goal - current) * (1 - Math.pow(0.9, dt * 60));
      if (Math.abs(goal - current) < 0.5) current = goal;
      writeScroll(current);
      if (current === goal) {
        gliding = false;
        glide = 0;
        settleSoon();
        return;
      }
      glide = requestAnimationFrame(step);
    };

    const glideTo = (value: number) => {
      goal = Math.min(Math.max(value, 0), maxScroll());
      if (motion.matches) {
        writeScroll(goal);
        return;
      }
      if (gliding) return;
      gliding = true;
      current = readScroll();
      written = current;
      last = performance.now();
      glide = requestAnimationFrame(step);
    };

    const settle = () => {
      rest = 0;
      if (!settingsRef.current?.snap || gliding || pressed || !points.length)
        return;
      const now = readScroll();
      const nearest = points.reduce((best, point) =>
        Math.abs(point - now) < Math.abs(best - now) ? point : best
      );
      const gap = Math.abs(nearest - now);
      if (gap > 1 && gap < reach) glideTo(nearest);
    };

    const onScroll = () => {
      schedule();
      if (!gliding) settleSoon();
    };

    const onWheel = (event: Event) => {
      const wheelEvent = event as WheelEvent;
      if (
        !settingsRef.current?.smoothScroll ||
        motion.matches ||
        wheelEvent.defaultPrevented ||
        wheelEvent.ctrlKey
      ) {
        return;
      }
      if (Math.abs(wheelEvent.deltaX) > Math.abs(wheelEvent.deltaY)) return;
      const page = windowed ? window.innerHeight : root.clientHeight;
      const delta =
        wheelEvent.deltaY *
        (wheelEvent.deltaMode === 1
          ? 16
          : wheelEvent.deltaMode === 2
          ? page
          : 1);
      if (
        !delta ||
        scrollsInside(wheelEvent.target, windowed ? document.body : root, delta)
      ) {
        return;
      }
      const base = gliding ? goal : readScroll();
      if ((delta < 0 && base <= 0) || (delta > 0 && base >= maxScroll() - 0.5))
        return;
      wheelEvent.preventDefault();
      window.clearTimeout(rest);
      glideTo(base + delta);
    };

    const onPress = () => {
      pressed = true;
      window.clearTimeout(rest);
    };

    const onRelease = () => {
      if (!pressed) return;
      pressed = false;
      settleSoon();
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    observer.observe(inner);
    target.addEventListener("scroll", onScroll, { passive: true });
    target.addEventListener("wheel", onWheel, { passive: false });
    target.addEventListener("pointerdown", onPress, { passive: true });
    window.addEventListener("pointerup", onRelease, { passive: true });
    window.addEventListener("pointercancel", onRelease, { passive: true });
    window.addEventListener("resize", schedule);
    desktopQuery.addEventListener("change", schedule);
    scheduleRef.current = schedule;
    update();

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(glide);
      window.clearTimeout(rest);
      observer.disconnect();
      target.removeEventListener("scroll", onScroll);
      target.removeEventListener("wheel", onWheel);
      target.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      window.removeEventListener("resize", schedule);
      desktopQuery.removeEventListener("change", schedule);
      scheduleRef.current = null;
    };
  }, [minDesktopWidth, useWindowScroll]);

  return (
    <div
      ref={rootRef}
      className={`scroll-stack ${
        useWindowScroll ? "scroll-stack--window" : "scroll-stack--contained"
      } ${desktopActive ? "scroll-stack--active" : ""} ${className}`.trim()}
    >
      <div ref={innerRef} className="scroll-stack__inner">
        {items.map((child, index) => {
          const gap = itemDistance;
          const fallbackTop = `calc(${toLength(stackPosition)} + ${
            index * itemStackDistance
          }px)`;

          return (
            <Fragment key={isValidElement(child) ? child.key ?? index : index}>
              {index > 0 && (
                <div
                  aria-hidden="true"
                  className="h-6 lg:h-11"
                  style={{ height: desktopActive ? gap : undefined }}
                />
              )}
              <div
                data-stack-slot=""
                className="scroll-stack__slot"
                style={
                  desktopActive
                    ? {
                        top: slotTops[index] ?? fallbackTop,
                        zIndex: index + 1,
                      }
                    : { zIndex: index + 1 }
                }
              >
                {child}
              </div>
            </Fragment>
          );
        })}
        <div ref={endRef} className="scroll-stack__end" aria-hidden="true" />
      </div>
    </div>
  );
};

export default ScrollStack;
