'use client';

import { cn } from '@/lib/utils';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useState,
} from 'react';

const DEFAULT_BLUR = 9;
const DEFAULT_RADIUS = 18;
const DEFAULT_REFRACTION = 14;
const DEFAULT_RIM_WIDTH = 8;
const DEFAULT_TINT = 'rgba(14, 9, 32, 0.56)';

const HOVER_QUERY = '(hover: hover) and (pointer: fine)';
const SPECULAR_SIZE = 240;
const SPECULAR_BASE_X = 0.3;
const SPECULAR_BASE_Y = 0.28;
const SWEEP_WIDTH = 44;
const RIM_SHIFT = 6;
const CONTENT_PADDING_MIN = 20;
const CONTENT_PADDING_GAP = 14;
const INNER_RADIUS_MIN = 8;
const RIM_BLUR_RATIO = 0.14;

/** Critically damped spring so glass specular highlights glide cleanly without wobble. */
const SPRING = { damping: 34, mass: 0.5, stiffness: 250 } as const;
const LIFT = { scale: 1.008, y: -3 };

const SPECULAR_GRADIENT =
  'radial-gradient(closest-side, rgba(196, 165, 255, 0.28), rgba(167, 139, 250, 0.08) 48%, transparent 74%)';
const SWEEP_GRADIENT =
  'linear-gradient(to bottom, rgba(237, 229, 255, 0.72), rgba(196, 165, 255, 0.18) 55%, transparent)';
const SWEEP_MASK =
  'linear-gradient(90deg, transparent, #000 42%, #000 58%, transparent)';
/** Electric Lavender on top-left to Deep Violet on bottom-right for Ryzeworks glass dispersion. */
const CHROMATIC_RIM =
  'linear-gradient(125deg, rgba(196, 165, 255, 0.44) 0%, transparent 38%, transparent 62%, rgba(112, 66, 255, 0.36) 100%)';
const BODY_EDGE =
  'inset 0 1px 0 rgba(196, 165, 255, 0.20), inset 0 0 0 1px rgba(167, 139, 250, 0.10)';
const BOTTOM_SHADE =
  'linear-gradient(to bottom, transparent 48%, rgba(6, 4, 14, 0.34) 100%)';
const INNER_RING =
  'inset 0 1px 0 rgba(237, 229, 255, 0.26), inset 0 0 0 1px rgba(196, 165, 255, 0.14), inset 0 -1px 0 rgba(112, 66, 255, 0.18)';
const DROP_SHADOW =
  '0 20px 46px -22px rgba(0, 0, 0, 0.78), 0 8px 24px -16px rgba(112, 66, 255, 0.22)';

const ringMask = (width: number): CSSProperties => ({
  boxSizing: 'border-box',
  maskClip: 'content-box, border-box',
  maskComposite: 'exclude',
  maskImage: 'linear-gradient(#000, #000), linear-gradient(#000, #000)',
  padding: width,
  WebkitMaskClip: 'content-box, border-box',
  WebkitMaskComposite: 'xor',
  WebkitMaskImage: 'linear-gradient(#000, #000), linear-gradient(#000, #000)',
});

export interface GlassCardProps {
  /** Semantic element wrapper ('article' or 'div'). */
  as?: 'article' | 'div';
  /** Backdrop blur strength of the pane body, in px. */
  blur?: number;
  /** Draws the inset highlight line that reads as the polished inner edge. */
  border?: boolean;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  /** Tracks the pointer for the specular sweep and adds a subtle hover lift. */
  interactive?: boolean;
  /** Corner radius in px. */
  radius?: number;
  /** Displacement strength of the refractive rim in px (0 disables SVG displacement). */
  refraction?: number;
  /** Thickness of the refractive rim in px. */
  rimWidth?: number;
  /** Casts a layered drop shadow so the pane floats above its backdrop. */
  shadow?: boolean;
  /** Renders the pointer-tracked specular highlight and top-edge sweep. */
  specular?: boolean;
  /** Frosted body tint (any valid CSS color). */
  tint?: string;
}

export function GlassCard({
  as = 'div',
  blur = DEFAULT_BLUR,
  border = true,
  children,
  className,
  contentClassName,
  interactive = true,
  radius = DEFAULT_RADIUS,
  refraction = DEFAULT_REFRACTION,
  rimWidth = DEFAULT_RIM_WIDTH,
  shadow = true,
  specular = true,
  tint = DEFAULT_TINT,
}: GlassCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const rawId = useId();
  const filterId = `ryze-glass-refraction-${rawId.replace(/:/g, '')}`;
  const [isHoverDevice, setIsHoverDevice] = useState(false);
  const [canDisplace, setCanDisplace] = useState(false);

  const specularX = useSpring(0, SPRING);
  const specularY = useSpring(0, SPRING);
  const sweepX = useSpring(0, SPRING);
  const rimX = useSpring(0, SPRING);
  const rimY = useSpring(0, SPRING);

  const tracksPointer = interactive && isHoverDevice && !shouldReduceMotion;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const query = window.matchMedia(HOVER_QUERY);
    setIsHoverDevice(query.matches);
    const onChange = (event: MediaQueryListEvent) => setIsHoverDevice(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Only Chromium composites an SVG displacement inside backdrop-filter.
  // Other engines keep the clean frosted rim blur.
  useEffect(() => {
    if (refraction <= 0 || typeof CSS === 'undefined' || typeof CSS.supports !== 'function') {
      return;
    }
    const probe = `url(#${filterId}) blur(2px)`;
    setCanDisplace(
      CSS.supports('backdrop-filter', probe) || CSS.supports('-webkit-backdrop-filter', probe),
    );
  }, [filterId, refraction]);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const pointerX = event.clientX - rect.left;
      const pointerY = event.clientY - rect.top;
      specularX.set(pointerX - rect.width * SPECULAR_BASE_X);
      specularY.set(pointerY - rect.height * SPECULAR_BASE_Y);
      sweepX.set(pointerX - rect.width / 2);
      rimX.set((pointerX / rect.width - 0.5) * RIM_SHIFT);
      rimY.set((pointerY / rect.height - 0.5) * RIM_SHIFT);
    },
    [rimX, rimY, specularX, specularY, sweepX],
  );

  const handlePointerLeave = useCallback(() => {
    for (const value of [specularX, specularY, sweepX, rimX, rimY]) {
      value.set(0);
    }
  }, [rimX, rimY, specularX, specularY, sweepX]);

  const bodyFilters = `blur(${blur}px) saturate(145%) brightness(1.03)`;
  const rimBlur = Math.max(1, Math.round(blur * RIM_BLUR_RATIO));
  const rimFilters = `blur(${rimBlur}px) saturate(165%) brightness(1.08)`;
  const displaces = refraction > 0 && canDisplace;
  const rimBackdrop = displaces ? `url(#${filterId}) ${rimFilters}` : rimFilters;
  const contentPadding = Math.max(CONTENT_PADDING_MIN, rimWidth + CONTENT_PADDING_GAP);

  const MotionTag = as === 'article' ? motion.article : motion.div;

  return (
    <MotionTag
      className={cn('group relative overflow-hidden', className)}
      onPointerLeave={tracksPointer ? handlePointerLeave : undefined}
      onPointerMove={tracksPointer ? handlePointerMove : undefined}
      style={{
        borderRadius: radius,
        boxShadow: shadow ? DROP_SHADOW : undefined,
      }}
      transition={
        shouldReduceMotion ? { duration: 0 } : { bounce: 0, duration: 0.3, type: 'spring' }
      }
      whileHover={tracksPointer ? LIFT : undefined}
    >
      {displaces ? (
        <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0" focusable="false">
          <defs>
            <filter id={filterId}>
              <feTurbulence
                baseFrequency="0.016 0.024"
                numOctaves={1}
                result="noise"
                seed={7}
                type="fractalNoise"
              />
              <feGaussianBlur in="noise" result="soft" stdDeviation={1.2} />
              <feDisplacementMap
                in="SourceGraphic"
                in2="soft"
                scale={refraction}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      ) : null}

      {/* Frosted dark-obsidian body */}
      <div
        aria-hidden="true"
        className="absolute"
        style={{
          backdropFilter: bodyFilters,
          backgroundColor: tint,
          borderRadius: Math.max(radius - rimWidth, INNER_RADIUS_MIN),
          boxShadow: BODY_EDGE,
          inset: rimWidth,
          WebkitBackdropFilter: bodyFilters,
        }}
      />

      {/* Refractive rim around the outer bevel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit]"
        style={{
          ...ringMask(rimWidth),
          backdropFilter: rimBackdrop,
          WebkitBackdropFilter: rimBackdrop,
        }}
      />

      {/* Isolated light dispersion & pointer specular layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]"
      >
        <motion.div
          className="absolute inset-0 rounded-[inherit]"
          style={{
            ...ringMask(rimWidth),
            backgroundImage: CHROMATIC_RIM,
            mixBlendMode: 'plus-lighter',
            x: rimX,
            y: rimY,
          }}
        />

        {specular ? (
          <motion.div
            className="absolute"
            style={{
              backgroundImage: SPECULAR_GRADIENT,
              height: SPECULAR_SIZE,
              left: `${SPECULAR_BASE_X * 100}%`,
              marginLeft: -SPECULAR_SIZE / 2,
              marginTop: -SPECULAR_SIZE / 2,
              mixBlendMode: 'plus-lighter',
              top: `${SPECULAR_BASE_Y * 100}%`,
              width: SPECULAR_SIZE,
              willChange: 'transform',
              x: specularX,
              y: specularY,
            }}
          />
        ) : null}

        {specular ? (
          <motion.div
            className="absolute top-0"
            style={{
              backgroundImage: SWEEP_GRADIENT,
              height: rimWidth + 2,
              left: `${50 - SWEEP_WIDTH / 2}%`,
              maskImage: SWEEP_MASK,
              mixBlendMode: 'plus-lighter',
              WebkitMaskImage: SWEEP_MASK,
              width: `${SWEEP_WIDTH}%`,
              willChange: 'transform',
              x: sweepX,
            }}
          />
        ) : null}

        <div
          className="absolute inset-0 rounded-[inherit]"
          style={{ backgroundImage: BOTTOM_SHADE }}
        />
      </div>

      {border ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200 group-hover:opacity-100 opacity-85"
          style={{ boxShadow: INNER_RING }}
        />
      ) : null}

      <div
        className={cn('relative h-full flex flex-col', contentClassName)}
        style={{ padding: contentPadding }}
      >
        {children}
      </div>
    </MotionTag>
  );
}

export default GlassCard;
