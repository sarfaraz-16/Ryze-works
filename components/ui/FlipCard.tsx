"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import "./FlipCard.css";

const SLOP = { fine: 5, coarse: 10 };
const TILT_SPRING = { stiffness: 240, damping: 24, mass: 0.6 };
const LIFT_SPRING = { stiffness: 320, damping: 26 };
const FLING = 0.16;
const HISTORY_MS = 90;

const clamp = (v: number, lo: number, hi: number): number =>
  Math.min(hi, Math.max(lo, v));
const snap = (deg: number): number => Math.round(deg / 180) * 180;
const isBack = (deg: number): boolean =>
  Math.abs(Math.round(deg / 180)) % 2 === 1;

const isInteractiveTarget = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest("button, a, input, select, textarea, [data-no-flip]")
  );
};

export interface FlipCardProps {
  front?: ReactNode;
  back?: ReactNode;
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlipChange?: (flipped: boolean) => void;
  axis?: "x" | "y";
  flipOnClick?: boolean;
  draggable?: boolean;
  dragDistance?: number;
  tilt?: boolean;
  tiltMax?: number;
  glare?: boolean;
  glareOpacity?: number;
  glareRgb?: string;
  hoverScale?: number;
  perspective?: number;
  stiffness?: number;
  damping?: number;
  width?: number | string;
  height?: number | string;
  radius?: number;
  background?: string;
  color?: string;
  borderColor?: string;
  shadow?: boolean;
  shadowColor?: string;
  shadowOpacity?: number;
  disabled?: boolean;
  className?: string;
}

interface GripState {
  id: number;
  x: number;
  y: number;
  base: number;
  moved: boolean;
  slop: number;
  hist: { t: number; v: number }[];
}

/**
 * Interactive 3D tilt & drag-to-flip card built on framer-motion for Ryzeworks.
 * Interactive buttons/links and `[data-no-flip]` scroll lists work normally without
 * triggering accidental flips.
 */
export default function FlipCard({
  front = null,
  back = null,
  flipped,
  defaultFlipped = false,
  onFlipChange,
  axis = "y",
  flipOnClick = true,
  draggable = true,
  dragDistance = 0,
  tilt = true,
  tiltMax = 8,
  glare = true,
  glareOpacity = 0.22,
  glareRgb = "196, 165, 255",
  hoverScale = 1.02,
  perspective = 1100,
  stiffness = 180,
  damping = 22,
  width = "100%",
  height = 410,
  radius = 20,
  background,
  color = "#f4f4f5",
  borderColor = "rgba(139, 92, 246, 0.35)",
  shadow = true,
  shadowColor = "#1e085a",
  shadowOpacity = 0.55,
  disabled = false,
  className = "",
}: FlipCardProps) {
  const reduce = useReducedMotion();
  const controlled = flipped !== undefined;
  const [inner, setInner] = useState(defaultFlipped);
  const [dragging, setDragging] = useState(false);
  const shown = controlled ? Boolean(flipped) : inner;
  const shownRef = useRef(shown);

  useEffect(() => {
    shownRef.current = shown;
  }, [shown]);

  const rootRef = useRef<HTMLDivElement>(null);
  const grip = useRef<GripState | null>(null);
  const spin = useRef<AnimationPlaybackControls | null>(null);
  const target = useRef(shown ? 180 : 0);

  const turn = useMotionValue(shown ? 180 : 0);
  const tiltX = useSpring(0, TILT_SPRING);
  const tiltY = useSpring(0, TILT_SPRING);
  const lift = useSpring(1, LIFT_SPRING);
  const sheen = useSpring(0, LIFT_SPRING);
  const gx = useSpring(50, TILT_SPRING);
  const gy = useSpring(50, TILT_SPRING);

  const sumX = useTransform([turn, tiltX], ([t, x]: number[]) => t + x);
  const sumY = useTransform([turn, tiltY], ([t, y]: number[]) => t + y);
  const turnY = useMotionTemplate`perspective(${perspective}px) scale(${lift}) rotateX(${tiltX}deg) rotateY(${sumY}deg)`;
  const turnX = useMotionTemplate`perspective(${perspective}px) scale(${lift}) rotateY(${tiltY}deg) rotateX(${sumX}deg)`;
  const facing = useTransform(turn, (t: number) =>
    Math.abs(Math.cos((t * Math.PI) / 180))
  );
  const spread = useTransform(facing, (f: number) => 0.08 + 0.92 * f);
  const shade = useTransform(facing, (f: number) => 0.1 + 0.9 * f * f);
  const gxPct = useMotionTemplate`${gx}%`;
  const gyPct = useMotionTemplate`${gy}%`;

  const settle = useCallback(
    (to: number, velocity: number, instant: boolean) => {
      spin.current?.stop();
      target.current = to;
      if (instant || reduce) {
        turn.jump(to);
      } else {
        spin.current = animate(turn, to, {
          type: "spring",
          stiffness,
          damping,
          velocity,
          restDelta: 0.05,
        });
      }
      const next = isBack(to);
      if (next === shownRef.current) return;
      shownRef.current = next;
      if (!controlled) setInner(next);
      onFlipChange?.(next);
    },
    [controlled, damping, onFlipChange, reduce, stiffness, turn]
  );

  const flip = useCallback(
    (instant = false) => {
      const base = target.current;
      settle(isBack(base) ? base - 180 : base + 180, 0, instant);
    },
    [settle]
  );

  const rest = useCallback(() => {
    tiltX.set(0);
    tiltY.set(0);
    sheen.set(0);
    lift.set(1);
  }, [lift, sheen, tiltX, tiltY]);

  useEffect(() => {
    if (!controlled || isBack(target.current) === Boolean(flipped)) return;
    const base = target.current;
    spin.current?.stop();
    target.current = isBack(base) ? base - 180 : base + 180;
    if (reduce) {
      turn.jump(target.current);
    } else {
      spin.current = animate(turn, target.current, {
        type: "spring",
        stiffness,
        damping,
        restDelta: 0.05,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  useEffect(() => () => spin.current?.stop(), []);
  useEffect(() => {
    if (disabled || reduce || !tilt) rest();
  }, [disabled, reduce, rest, tilt]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0 || grip.current) return;
    if (isInteractiveTarget(e.target)) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors on synthetic events
    }
    spin.current?.stop();
    grip.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      base: turn.get(),
      moved: false,
      slop: e.pointerType === "touch" ? SLOP.coarse : SLOP.fine,
      hist: [],
    };
    if (!reduce) lift.set(0.985);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = grip.current;
    if (g && g.id === e.pointerId) {
      const d = axis === "x" ? e.clientY - g.y : e.clientX - g.x;
      if (!g.moved) {
        if (Math.abs(d) < g.slop || !draggable || reduce) return;
        g.moved = true;
        setDragging(true);
        lift.set(hoverScale);
        tiltX.set(0);
        tiltY.set(0);
        sheen.set(0);
      }
      const bounds = e.currentTarget.getBoundingClientRect();
      const span =
        dragDistance > 0
          ? dragDistance
          : Math.max(1, axis === "x" ? bounds.height : bounds.width);
      const deg = g.base + (axis === "x" ? -1 : 1) * (d / span) * 180;
      turn.set(deg);
      const now = performance.now();
      g.hist.push({ t: now, v: deg });
      while (g.hist.length > 2 && now - g.hist[0].t > HISTORY_MS) {
        g.hist.shift();
      }
      return;
    }
    if (!tilt || reduce || disabled || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = clamp((e.clientX - r.left) / r.width, 0, 1);
    const py = clamp((e.clientY - r.top) / r.height, 0, 1);
    tiltX.set((0.5 - py) * 2 * tiltMax);
    tiltY.set((px - 0.5) * 2 * tiltMax);
    gx.set(px * 100);
    gy.set(py * 100);
    sheen.set(1);
  };

  const release = (
    e: ReactPointerEvent<HTMLDivElement>,
    cancelled: boolean
  ) => {
    const g = grip.current;
    if (!g || g.id !== e.pointerId) return;
    grip.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore capture errors
    }
    setDragging(false);
    if (e.pointerType === "touch" || !rootRef.current?.matches(":hover")) {
      rest();
    } else if (!reduce) {
      lift.set(hoverScale);
    }
    if (!g.moved) {
      if (!cancelled && flipOnClick && !isInteractiveTarget(e.target)) {
        flip(false);
      } else {
        settle(target.current, 0, false);
      }
      return;
    }
    const here = turn.get();
    let velocity = 0;
    const a = g.hist[0];
    const b = g.hist[g.hist.length - 1];
    if (!cancelled && a && b && b.t > a.t && performance.now() - b.t < 60) {
      velocity = ((b.v - a.v) / (b.t - a.t)) * 1000;
    }
    const to = cancelled
      ? target.current
      : clamp(
          snap(here + velocity * FLING),
          snap(here) - 180,
          snap(here) + 180
        );
    settle(to, velocity, false);
  };

  const widthCss = typeof width === "number" ? `${width}px` : width;
  const heightCss = typeof height === "number" ? `${height}px` : height;

  const rotorStyle = {
    transform: axis === "x" ? turnX : turnY,
    "--fc-gx": gxPct,
    "--fc-gy": gyPct,
    "--fc-sheen": sheen,
  } as unknown as CSSProperties;

  const rootVars = {
    "--fc-w": widthCss,
    "--fc-h": heightCss,
    "--fc-radius": `${radius}px`,
    ...(background ? { "--fc-bg": background } : {}),
    "--fc-ink": color,
    "--fc-border": borderColor,
    "--fc-shadow": shadowColor,
    "--fc-shadow-o": shadowOpacity,
    "--fc-glare-rgb": glareRgb,
    "--fc-glare": glareOpacity,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`flip-card${className ? ` ${className}` : ""}`}
      data-axis={axis}
      data-draggable={draggable && !disabled && !reduce ? "" : undefined}
      data-dragging={dragging ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
      data-fade={reduce ? (shown ? "back" : "front") : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => release(e, false)}
      onPointerCancel={(e) => release(e, true)}
      onLostPointerCapture={(e) => release(e, true)}
      onPointerEnter={(e) => {
        if (!reduce && !disabled && e.pointerType !== "touch") {
          lift.set(hoverScale);
        }
      }}
      onPointerLeave={() => {
        if (!grip.current) rest();
      }}
      onDragStart={(e) => e.preventDefault()}
      style={rootVars}
    >
      {shadow ? (
        <motion.span
          className="flip-card__shadow"
          aria-hidden="true"
          style={
            axis === "x"
              ? { scaleY: spread, opacity: shade }
              : { scaleX: spread, opacity: shade }
          }
        />
      ) : null}

      <motion.div
        className="flip-card__rotor"
        style={reduce ? undefined : rotorStyle}
      >
        <div
          className="flip-card__face flip-card__face--front"
          aria-hidden={shown}
          inert={shown || undefined}
        >
          {front}
          {glare ? (
            <span className="flip-card__glare" aria-hidden="true" />
          ) : null}
        </div>

        <div
          className="flip-card__face flip-card__face--back"
          aria-hidden={!shown}
          inert={!shown || undefined}
        >
          {back}
          {glare ? (
            <span className="flip-card__glare" aria-hidden="true" />
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
