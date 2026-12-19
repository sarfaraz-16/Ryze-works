"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useReducedMotion } from "framer-motion";
import "./TextType.css";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const NEIGHBORS: Record<string, string> = {
  a: "qwsz",
  b: "vghn",
  c: "xdfv",
  d: "serfcx",
  e: "wsdr",
  f: "drtgvc",
  g: "ftyhbv",
  h: "gyujnb",
  i: "ujko",
  j: "huikmn",
  k: "jiolm",
  l: "kop",
  m: "njk",
  n: "bhjm",
  o: "iklp",
  p: "ol",
  q: "wa",
  r: "edft",
  s: "awedxz",
  t: "rfgy",
  u: "yhji",
  v: "cfgb",
  w: "qase",
  x: "zsdc",
  y: "tghu",
  z: "asx",
  0: "9p",
  1: "2q",
  2: "13w",
  3: "24e",
  4: "35r",
  5: "46t",
  6: "57y",
  7: "68u",
  8: "79i",
  9: "80o",
};

const EFFECTS: Record<
  "fade" | "blur" | "rise",
  { keyframes: Keyframe[]; options: KeyframeAnimationOptions }
> = {
  fade: {
    keyframes: [{ opacity: 0 }, { opacity: 1 }],
    options: { duration: 360, easing: "cubic-bezier(0.25, 1, 0.5, 1)" },
  },
  blur: {
    keyframes: [
      { opacity: 0, filter: "blur(0.3em)" },
      { opacity: 1, filter: "blur(0em)" },
    ],
    options: { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  },
  rise: {
    keyframes: [
      { opacity: 0, top: "0.6em" },
      { opacity: 1, top: "0em" },
    ],
    options: { duration: 480, easing: "cubic-bezier(0.34, 1.4, 0.64, 1)" },
  },
};

const graphemes = (value: string): string[] => {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    return Array.from(
      new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(value),
      (part) => part.segment
    );
  }
  return Array.from(value);
};

const typoFor = (char: string): string | null => {
  const keys = NEIGHBORS[char.toLowerCase()];
  if (!keys) return null;
  const pick = keys[Math.floor(Math.random() * keys.length)];
  return char === char.toLowerCase() ? pick : pick.toUpperCase();
};

export interface TextTypeProps {
  text: string | string[];
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3";
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  deleteMode?: "backspace" | "select";
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorStyle?: "character" | "bar" | "block" | "underscore";
  cursorCharacter?: string;
  cursorColor?: string;
  cursorClassName?: string;
  cursorBlinkDuration?: number;
  cursorGlide?: boolean;
  typeEffect?: "none" | "fade" | "blur" | "rise";
  mistakes?: number;
  prefix?: string;
  prefixColor?: string;
  textColors?: string[];
  variableSpeed?: { min: number; max: number };
  onSentenceComplete?: (sentence: string, index: number) => void;
  startOnVisible?: boolean;
  reverseMode?: boolean;
  style?: CSSProperties;
}

interface TypoState {
  plan: string[];
  tail: string[];
  fixing: boolean;
}

export const TextType: React.FC<TextTypeProps> = ({
  text,
  as: Tag = "span",
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  deleteMode = "backspace",
  loop = true,
  className = "",
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorStyle = "bar",
  cursorCharacter = "|",
  cursorColor = "currentColor",
  cursorClassName = "",
  cursorBlinkDuration = 0.5,
  cursorGlide = true,
  typeEffect = "none",
  mistakes = 0,
  prefix = "",
  prefixColor = "currentColor",
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  style,
}) => {
  const reduceMotion = Boolean(useReducedMotion());
  const [textIndex, setTextIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState(0);
  const [typo, setTypo] = useState<TypoState | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(!startOnVisible);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const caretRef = useRef<HTMLSpanElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);
  const caretPosition = useRef<{ x: number; y: number } | null>(null);
  const placeCursor = useRef<(instant: boolean) => void>(() => {});
  const lastTypo = useRef<number>(-1);
  const onSentenceCompleteRef = useRef(onSentenceComplete);

  const textKey = Array.isArray(text) ? text.join("\u0000") : String(text ?? "");
  const textArray = useMemo(() => textKey.split("\u0000"), [textKey]);
  const index = textIndex % textArray.length;
  const chars = useMemo(() => graphemes(textArray[index] ?? ""), [textArray, index]);
  const total = chars.length;
  const shown = reduceMotion ? total : Math.min(count, total);
  const minSpeed = variableSpeed?.min ?? typingSpeed;
  const maxSpeed = variableSpeed?.max ?? typingSpeed;
  const pace = (minSpeed + maxSpeed) / 2;
  const activeStepMs = isDeleting ? deletingSpeed : pace;
  const glideTime = Math.min(0.18, Math.max(0.035, activeStepMs * 0.0011));

  useEffect(() => {
    onSentenceCompleteRef.current = onSentenceComplete;
  }, [onSentenceComplete]);

  useEffect(() => {
    const node = containerRef.current;
    if (!startOnVisible || !node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useIsomorphicLayoutEffect(() => {
    caretPosition.current = null;
  }, [showCursor]);

  useIsomorphicLayoutEffect(() => {
    placeCursor.current = (instant: boolean) => {
      const caret = caretRef.current;
      const cursor = cursorRef.current;
      if (!caret || !cursor) return;

      const x = caret.offsetLeft;
      const y = caret.offsetTop;
      const last = caretPosition.current;
      if (last && Math.abs(last.x - x) < 0.5 && Math.abs(last.y - y) < 0.5) {
        return;
      }
      caretPosition.current = { x, y };

      if (
        instant ||
        !last ||
        !cursorGlide ||
        reduceMotion ||
        Math.abs(last.y - y) > 1
      ) {
        cursor.style.transition = "opacity 0.2s ease";
      } else {
        cursor.style.transition = `transform ${glideTime.toFixed(3)}s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease`;
      }
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    placeCursor.current(false);
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => placeCursor.current(true));
    observer.observe(node);
    return () => observer.disconnect();
  }, [Tag]);

  useEffect(() => {
    if (!isVisible || reduceMotion) return;

    let timeout: ReturnType<typeof setTimeout> | undefined;
    const wait = (ms: number, next: () => void) => {
      timeout = setTimeout(next, ms);
    };
    const speed = () => minSpeed + Math.random() * (maxSpeed - minSpeed);

    if (!isDeleting) {
      if (typo) {
        if (!typo.fixing) {
          if (typo.tail.length < typo.plan.length) {
            wait(speed(), () =>
              setTypo({
                ...typo,
                tail: typo.plan.slice(0, typo.tail.length + 1),
              })
            );
          } else {
            wait(260 + Math.random() * 320, () =>
              setTypo({ ...typo, fixing: true })
            );
          }
        } else if (typo.tail.length) {
          wait(Math.max(45, deletingSpeed), () =>
            setTypo({ ...typo, tail: typo.tail.slice(0, -1) })
          );
        } else {
          wait(90 + Math.random() * 140, () => setTypo(null));
        }
      } else if (shown < total) {
        const lead = shown === 0 ? initialDelay : 0;
        const next = reverseMode ? total - shown - 1 : shown;
        const wrong =
          mistakes > 0 && shown > 0 && lastTypo.current !== next
            ? typoFor(chars[next] ?? "")
            : null;

        if (wrong && Math.random() < Math.min(1, mistakes) * 0.16) {
          lastTypo.current = next;
          const plan = [wrong];
          const follow = chars[reverseMode ? next - 1 : next + 1];
          if (follow && follow.trim() && Math.random() < 0.4) {
            plan.push(follow);
          }
          wait(lead + speed(), () =>
            setTypo({ plan, tail: [wrong], fixing: false })
          );
        } else {
          wait(lead + speed(), () => setCount(shown + 1));
        }
      } else if (loop || index < textArray.length - 1) {
        wait(pauseDuration, () => setIsDeleting(true));
      }
    } else if (shown > 0) {
      if (deleteMode === "select") {
        if (selected < shown) {
          wait(deletingSpeed, () => setSelected(selected + 1));
        } else {
          wait(Math.max(160, deletingSpeed * 8), () => {
            setSelected(0);
            setCount(0);
          });
        }
      } else {
        wait(deletingSpeed, () => setCount(shown - 1));
      }
    } else {
      wait(40, () => {
        onSentenceCompleteRef.current?.(textArray[index] ?? "", index);
        lastTypo.current = -1;
        setSelected(0);
        setIsDeleting(false);
        setTextIndex((index + 1) % textArray.length);
      });
    }

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [
    isVisible,
    isDeleting,
    shown,
    total,
    chars,
    selected,
    typo,
    index,
    textArray,
    loop,
    deletingSpeed,
    deleteMode,
    pauseDuration,
    initialDelay,
    minSpeed,
    maxSpeed,
    mistakes,
    reverseMode,
    reduceMotion,
  ]);

  const animateChar = useCallback(
    (node: HTMLSpanElement | null) => {
      if (typeEffect === "none") return;
      const effect = EFFECTS[typeEffect];
      if (!node || !effect || reduceMotion || typeof node.animate !== "function") {
        return;
      }
      node.animate(effect.keyframes, effect.options);
    },
    [typeEffect, reduceMotion]
  );

  const start = reverseMode ? total - shown : 0;
  const marked = Math.min(selected, shown);
  const correct = chars.slice(start, start + shown).map((char, i) => {
    const isMarked = reverseMode ? i < marked : i >= shown - marked;
    return (
      <span
        key={`${index}-${start + i}`}
        ref={animateChar}
        className={
          isMarked
            ? "text-type__char text-type__char--selected"
            : "text-type__char"
        }
      >
        {char}
      </span>
    );
  });

  const mistyped = (typo?.tail ?? []).map((char, i) => (
    <span key={`typo-${i}`} ref={animateChar} className="text-type__char">
      {char}
    </span>
  ));
  if (reverseMode) mistyped.reverse();

  const caret = (
    <span ref={caretRef} className="text-type__caret">
      {"\u200B"}
    </span>
  );

  const color = textColors.length
    ? textColors[index % textColors.length]
    : "inherit";
  const typing = shown < total || isDeleting || typo !== null;
  const hideCursor = hideCursorWhileTyping && typing;
  const blinkDurationSeconds = Math.max(0.25, cursorBlinkDuration * 1.9);

  const cursorInlineStyle: CSSProperties = {
    ...(cursorColor && cursorColor !== "currentColor"
      ? { color: cursorColor }
      : {}),
    ["--text-type-blink-duration" as string]: `${blinkDurationSeconds.toFixed(2)}s`,
  };

  return (
    <Tag
      ref={containerRef as React.Ref<never>}
      className={`text-type ${className}`}
      style={style}
    >
      <span className="text-type__sr">{prefix + (textArray[0] ?? "")}</span>
      <span className="text-type__content" aria-hidden="true">
        {prefix ? (
          <span className="text-type__prefix" style={{ color: prefixColor }}>
            {prefix}
          </span>
        ) : null}
        {reverseMode && caret}
        <span style={{ color }}>
          {reverseMode
            ? [...mistyped, ...correct]
            : [...correct, ...mistyped]}
        </span>
        {!reverseMode && caret}
      </span>
      {showCursor && (
        <span
          ref={cursorRef}
          aria-hidden="true"
          className={`text-type__cursor text-type__cursor--${cursorStyle} ${
            hideCursor ? "text-type__cursor--hidden" : ""
          } ${cursorClassName}`}
          style={cursorInlineStyle}
        >
          <span
            className={`text-type__blink ${
              typing
                ? "text-type__blink--typing"
                : reduceMotion || cursorBlinkDuration <= 0
                  ? "text-type__blink--static"
                  : ""
            }`}
          >
            {cursorStyle === "character" ? (
              cursorCharacter
            ) : (
              <span className="text-type__shape" />
            )}
          </span>
        </span>
      )}
    </Tag>
  );
};

export default TextType;
