"use client";

import { useRef, useCallback } from "react";

export interface UseTilt3DOptions {
  /** Maximum rotation angle in degrees (preserved for API compatibility) */
  maxTilt?: number;
  /** Scale factor on hover (preserved for API compatibility) */
  scale?: number;
  /** 3D Perspective in px (preserved for API compatibility) */
  perspective?: number;
  /** Spring easing curve (preserved for API compatibility) */
  easing?: string;
  /** Return animation duration in ms (preserved for API compatibility) */
  speed?: number;
}

const STATIC_CARD_STYLE: React.CSSProperties = {};
const HIDDEN_GLARE_STYLE: React.CSSProperties = { display: "none" };

export function useTilt3D(_options: UseTilt3DOptions = {}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const noop = useCallback(() => {}, []);

  return {
    cardRef,
    cardStyle: STATIC_CARD_STYLE,
    glareStyle: HIDDEN_GLARE_STYLE,
    isHovered: false,
    onPointerEnter: noop,
    onPointerMove: noop,
    onPointerLeave: noop,
    isEnabled: false,
  };
}
