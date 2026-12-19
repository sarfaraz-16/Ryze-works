"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
  type SpringOptions,
} from "framer-motion";

const DEFAULT_SPRING: SpringOptions = {
  mass: 0.1,
  stiffness: 185,
  damping: 14,
};

interface DockContextValue {
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  magnification: number;
  baseWidth: number;
  distance: number;
}

const DockContext = createContext<DockContextValue | null>(null);

function useDockContext() {
  const ctx = useContext(DockContext);
  if (!ctx) {
    throw new Error("DockItem must be used inside a Dock component.");
  }
  return ctx;
}

interface DockItemContextValue {
  width: MotionValue<number>;
  isHovered: boolean;
}

const DockItemContext = createContext<DockItemContextValue | null>(null);

function useDockItemContext() {
  const ctx = useContext(DockItemContext);
  if (!ctx) {
    throw new Error("DockIcon/DockLabel must be used inside a DockItem component.");
  }
  return ctx;
}

export interface DockProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  magnification?: number;
  baseWidth?: number;
  spring?: SpringOptions;
}

export const Dock: React.FC<DockProps> = ({
  children,
  className = "",
  distance = 110,
  magnification = 50,
  baseWidth = 36,
  spring = DEFAULT_SPRING,
}) => {
  const mouseX = useMotionValue(Infinity);

  const contextValue = useMemo<DockContextValue>(
    () => ({
      mouseX,
      spring,
      magnification,
      baseWidth,
      distance,
    }),
    [mouseX, spring, magnification, baseWidth, distance]
  );

  return (
    <DockContext.Provider value={contextValue}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`flex items-center gap-2 rounded-full bg-[#0E0920]/85 backdrop-blur-xl border border-[#C4A5FF]/20 px-3 py-1.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(196,165,255,0.14)] ${className}`}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
};

export interface DockItemProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const DockItem: React.FC<DockItemProps> = ({
  children,
  className = "",
  onClick,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { mouseX, spring, magnification, baseWidth, distance } = useDockContext();
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseDistance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    reduceMotion ? [baseWidth, baseWidth, baseWidth] : [baseWidth, magnification, baseWidth]
  );

  const width = useSpring(targetSize, spring);

  return (
    <DockItemContext.Provider value={{ width, isHovered }}>
      <motion.div
        ref={ref}
        style={{ width, height: width }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onClick={onClick}
        className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      >
        {children}
      </motion.div>
    </DockItemContext.Provider>
  );
};

export interface DockIconProps {
  children: ReactNode;
  className?: string;
}

export const DockIcon: React.FC<DockIconProps> = ({ children, className = "" }) => {
  const { width } = useDockItemContext();
  const iconWidth = useTransform(width, (val: number) => val * 0.48);

  return (
    <motion.div
      style={{ width: iconWidth, height: iconWidth }}
      className={`flex items-center justify-center pointer-events-none ${className}`}
    >
      {children}
    </motion.div>
  );
};

export interface DockLabelProps {
  children: ReactNode;
  className?: string;
}

export const DockLabel: React.FC<DockLabelProps> = ({ children, className = "" }) => {
  const { isHovered } = useDockItemContext();

  return (
    <AnimatePresence>
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: -4, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.94 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          role="tooltip"
          className={`pointer-events-none absolute top-full mt-2.5 left-1/2 -translate-x-1/2 z-50 whitespace-nowrap rounded-full bg-[#0B0813]/95 backdrop-blur-md border border-[#C4A5FF]/35 px-2.5 py-1 font-mono text-[10px] leading-[14px] tracking-[0.12em] font-semibold uppercase text-[#F5F3FF] shadow-[0_10px_24px_-6px_rgba(0,0,0,0.75)] ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
