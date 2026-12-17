'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useScroll, useTransform, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

const TOTAL_FRAMES = 240;

export function IntroSequence() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderFrameRef = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);
  const lastRenderedFrameRef = useRef<number>(-1);
  const initialPreloadDoneRef = useRef<boolean>(false);
  const isInViewportRef = useRef<boolean>(true);
  const wakeRenderLoopRef = useRef<(() => void) | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [isMobileView, setIsMobileView] = useState<boolean | null>(null);

  // Detect mobile portrait viewport on mount and on resize/orientation changes
  useEffect(() => {
    const checkViewport = () => {
      const mobilePortrait = window.innerWidth < 768 && window.innerHeight > window.innerWidth;
      setIsMobileView((prev) => (prev === mobilePortrait ? prev : mobilePortrait));
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    window.addEventListener('orientationchange', checkViewport);
    return () => {
      window.removeEventListener('resize', checkViewport);
      window.removeEventListener('orientationchange', checkViewport);
    };
  }, []);

  // 1. Pure Canvas Draw function (returns true only when exact requested frame is drawn)
  const renderFrame = (frameIndex: number): boolean => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return false;

    const exactImg = imagesRef.current[frameIndex - 1];
    const isExactReady = Boolean(exactImg && exactImg.complete && exactImg.naturalWidth > 0);
    let img = exactImg;

    // Fallback Frame Drawing: search backwards for nearest loaded frame
    if (!isExactReady) {
      let searchIdx = frameIndex - 1;
      while ((!img || !img.complete || img.naturalWidth === 0) && searchIdx > 0) {
        searchIdx--;
        img = imagesRef.current[searchIdx];
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return false;

    // Cap devicePixelRatio to 1.5 and round backing store dimensions to integer pixels
    // so fractional Windows scaling (e.g. 125%/150%) never reallocates & wipes the canvas each frame
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const targetWidth = Math.round(width * dpr);
    const targetHeight = Math.round(height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    const isMobilePortrait = width < 768 && height > width;
    const isPortraitImg = img.naturalHeight > img.naturalWidth;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = !isPortraitImg && !isMobilePortrait ? '#010101' : '#080417';
    ctx.fillRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let renderW: number;
    let renderH: number;
    let offsetX: number;
    let offsetY: number;

    if (isPortraitImg) {
      // Portrait 9:16 mobile frames: anchor bottom when wider so clapperboard never clips
      if (canvasRatio > imgRatio) {
        renderW = width;
        renderH = width / imgRatio;
        offsetX = 0;
        offsetY = height - renderH;
      } else {
        renderH = height;
        renderW = height * imgRatio;
        offsetX = (width - renderW) / 2;
        offsetY = 0;
      }
    } else if (isMobilePortrait) {
      // Fallback for landscape frames on portrait mobile viewport
      renderW = width * 1.5;
      renderH = renderW / imgRatio;
      offsetX = (width - renderW) / 2;
      offsetY = (height - renderH) / 2;
    } else if (canvasRatio > imgRatio) {
      // Wide Desktop: full-bleed cover centered around studio hardware & prism
      renderW = width;
      renderH = width / imgRatio;
      offsetX = 0;
      offsetY = (height - renderH) * 0.55;
    } else {
      // Standard / 16:10 Desktop: keep left dark text zone clear while preserving REC monitor
      renderH = height;
      renderW = height * imgRatio;
      offsetX = (width - renderW) * 0.2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);

    ctx.restore();

    return isExactReady;
  };

  // 2. Preload ALL responsive frames (mobile 720x1280 portrait vs desktop 1280x720) before launch
  useEffect(() => {
    if (isMobileView === null) return;

    let cancelled = false;
    const frameDir = isMobileView ? '/intro-frames-mobile' : '/intro-frames';
    const frameQuery = isMobileView ? '?v=3' : '?v=4';
    const win = window as Window & { __ryzeFramesReady?: boolean; __ryzeFramesProgress?: number };
    win.__ryzeFramesReady = false;
    win.__ryzeFramesProgress = 0;

    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    imagesRef.current = images;
    lastRenderedFrameRef.current = -1;

    const redrawIfActive = (frameNum: number) => {
      const activeFrame = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(currentRenderFrameRef.current)));
      if (frameNum === activeFrame || (lastRenderedFrameRef.current !== activeFrame && frameNum < activeFrame)) {
        if (renderFrame(activeFrame)) {
          lastRenderedFrameRef.current = activeFrame;
        }
      }
      wakeRenderLoopRef.current?.();
    };

    const loadSingleFrame = (frameNum: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        const padded = String(frameNum).padStart(3, '0');
        img.src = `${frameDir}/ezgif-frame-${padded}.webp${frameQuery}`;
        images[frameNum - 1] = img;

        const finish = () => {
          if (cancelled) {
            resolve();
            return;
          }
          loadedCount++;
          win.__ryzeFramesProgress = loadedCount / TOTAL_FRAMES;

          if (!initialPreloadDoneRef.current) {
            window.dispatchEvent(
              new CustomEvent('ryze:frame-progress', {
                detail: { loaded: loadedCount, total: TOTAL_FRAMES }
              })
            );
          }

          redrawIfActive(frameNum);

          if (loadedCount === TOTAL_FRAMES) {
            setLoaded(true);
            win.__ryzeFramesReady = true;
            if (!initialPreloadDoneRef.current) {
              initialPreloadDoneRef.current = true;
              window.dispatchEvent(new CustomEvent('ryze:frames-ready'));
            }
          }
          resolve();
        };

        if (typeof img.decode === 'function') {
          img.decode().then(finish, finish);
        } else {
          img.onload = finish;
          img.onerror = finish;
        }
      });

    // Prioritise frame 1 immediately, then load all remaining frames across a bounded 12-worker pool
    let nextFrame = 2;
    const CONCURRENCY = 12;

    const worker = async () => {
      while (!cancelled && nextFrame <= TOTAL_FRAMES) {
        const current = nextFrame++;
        await loadSingleFrame(current);
      }
    };

    loadSingleFrame(1).then(() => {
      if (cancelled) return;
      for (let w = 0; w < CONCURRENCY; w++) {
        void worker();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isMobileView]);

  // 3. Bind scroll to frame rendering
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Act 1: Intro Headline Fade - fades out smoothly by scrollYProgress = 0.16
  const introTextOpacity = useTransform(
    scrollYProgress,
    [0, 0.16],
    [1, 0],
    { clamp: true }
  );

  const introTextY = useTransform(
    scrollYProgress,
    [0, 0.16],
    [0, -30],
    { clamp: true }
  );

  // Hard display switch to completely remove from rendering after fade completes
  const introTextDisplay = useTransform(
    scrollYProgress,
    (v) => (v > 0.165 ? 'none' : 'flex')
  );

  const introPointerEvents = useTransform(
    scrollYProgress,
    (pos) => (pos > 0.16 ? 'none' : 'auto')
  );

  const skipBtnOpacity = useTransform(
    scrollYProgress,
    (v) => (v > 0.85 ? 0 : 1)
  );

  const skipBtnPointerEvents = useTransform(
    scrollYProgress,
    (v) => (v > 0.85 ? 'none' : 'auto')
  );

  const skipToContent = () => {
    const mobileStart = window.innerWidth < 768 ? document.getElementById('mobile-home-start') : null;
    const section =
      mobileStart ||
      document.getElementById('desktop-post-intro-cta') ||
      document.getElementById('clients') ||
      document.getElementById('trusted-by') ||
      document.querySelector('section:nth-of-type(2)');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight * 4.5, behavior: 'smooth' });
    }
  };

  // Map Scroll Progress to Target Frame (deterministic DOM measurement + Framer listener so reloads never stick)
  useEffect(() => {
    const syncScrollTarget = () => {
      const el = containerRef.current;
      let progress = scrollYProgress.get();
      if (el) {
        const rect = el.getBoundingClientRect();
        isInViewportRef.current = rect.bottom > -250 && rect.top < window.innerHeight + 250;
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        }
      }
      const effectiveProgress = Math.min(1, progress / 0.88);
      targetFrameRef.current = 1 + effectiveProgress * (TOTAL_FRAMES - 1);
      wakeRenderLoopRef.current?.();
    };

    syncScrollTarget();

    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const effectiveProgress = Math.min(1, progress / 0.88);
      targetFrameRef.current = 1 + effectiveProgress * (TOTAL_FRAMES - 1);
      wakeRenderLoopRef.current?.();
    });

    window.addEventListener('scroll', syncScrollTarget, { passive: true });
    window.addEventListener('resize', syncScrollTarget, { passive: true });
    window.addEventListener('ryze:preloader-reveal', syncScrollTarget);

    return () => {
      unsubscribe();
      window.removeEventListener('scroll', syncScrollTarget);
      window.removeEventListener('resize', syncScrollTarget);
      window.removeEventListener('ryze:preloader-reveal', syncScrollTarget);
    };
  }, [scrollYProgress]);

  // Smooth Lerping Render Loop (runs on demand; stops when settled or scrolled off-screen)
  useEffect(() => {
    if (shouldReduceMotion) {
      currentRenderFrameRef.current = TOTAL_FRAMES;
      if (renderFrame(TOTAL_FRAMES)) {
        lastRenderedFrameRef.current = TOTAL_FRAMES;
      }
      return;
    }

    let animationFrameId: number | null = null;

    const renderLoop = () => {
      animationFrameId = null;
      if (!isInViewportRef.current) return;

      const lerpFactor = 0.09;
      const diff = targetFrameRef.current - currentRenderFrameRef.current;
      if (Math.abs(diff) < 0.04) {
        currentRenderFrameRef.current = targetFrameRef.current;
      } else {
        currentRenderFrameRef.current += diff * lerpFactor;
      }

      const frameToDraw = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(currentRenderFrameRef.current)));

      let exactDrawn = frameToDraw === lastRenderedFrameRef.current;
      if (!exactDrawn) {
        if (renderFrame(frameToDraw)) {
          lastRenderedFrameRef.current = frameToDraw;
          exactDrawn = true;
        }
      }

      // Keep running only while still lerping toward target or waiting for exact frame draw
      if (Math.abs(targetFrameRef.current - currentRenderFrameRef.current) > 0.01 || !exactDrawn) {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    };

    const wakeLoop = () => {
      if (!isInViewportRef.current || animationFrameId !== null) return;
      animationFrameId = requestAnimationFrame(renderLoop);
    };
    wakeRenderLoopRef.current = wakeLoop;

    const containerEl = containerRef.current;
    const observer = containerEl
      ? new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isInViewportRef.current = visible;
          if (visible) {
            wakeLoop();
          } else if (animationFrameId !== null) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
          }
        },
        { rootMargin: '250px 0px' }
      )
      : null;

    if (observer && containerEl) {
      observer.observe(containerEl);
    }

    wakeLoop();

    return () => {
      wakeRenderLoopRef.current = null;
      observer?.disconnect();
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    const handleResize = () => {
      const activeFrame = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(currentRenderFrameRef.current)));
      if (renderFrame(activeFrame)) {
        lastRenderedFrameRef.current = activeFrame;
      }
    };
    window.addEventListener('resize', handleResize);
    const canvasEl = canvasRef.current;
    const ro = canvasEl ? new ResizeObserver(handleResize) : null;
    if (ro && canvasEl) ro.observe(canvasEl);
    return () => {
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[450vh] bg-[#080417] md:bg-[#010101]">
      <div className="sticky top-0 h-screen h-[100dvh] w-full z-10 overflow-hidden flex items-center justify-center bg-[#080417] md:bg-[#010101]">
        {/* Canvas Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />

        {/* Text Choreography */}
        <motion.div
          style={{
            opacity: introTextOpacity,
            y: introTextY,
            display: introTextDisplay,
            pointerEvents: introPointerEvents as any,
          }}
          className="absolute z-10 w-full md:max-w-none md:inset-0 md:px-[clamp(32px,3.8vw,60px)] md:pt-16 md:flex md:flex-col md:justify-center md:items-start md:text-left max-md:top-0 max-md:pt-[90px] max-md:pb-10 max-md:px-6 max-md:inset-x-0 max-md:flex max-md:flex-col max-md:items-start max-md:text-left max-md:bg-gradient-to-b max-md:from-[#080417]/95 max-md:via-[#080417]/75 max-md:to-transparent"
        >
          <div className="w-full md:max-w-[min(700px,33vw)]">
            {/* Headline */}
            <h1 className="font-sans text-3xl max-md:font-display max-md:text-[36px] min-[390px]:max-md:text-[40px] md:text-[clamp(44px,4.35vw,86px)] font-bold max-md:font-extrabold md:font-extrabold tracking-tight max-md:tracking-[-0.03em] md:tracking-[-0.055em] text-white leading-tight max-md:leading-[1.02] md:leading-[0.98] mb-6 max-md:mb-4 md:mb-6 md:max-w-[min(700px,33vw)]">
              FROM BRAND<br />RECOGNITION<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D8CBFF] via-[#A387FF] to-[#7448FF] max-md:bg-gradient-to-b max-md:from-[#C4B5FD] max-md:via-[#9E8BFF] max-md:to-[#7042FF]">
                TO BUSINESS<br />CONVERSION.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm max-md:text-[13.5px] sm:text-base md:text-[clamp(14.5px,1.06vw,20px)] text-slate-300 max-md:text-zinc-300/90 md:text-zinc-300/90 max-w-xl max-md:max-w-[330px] md:max-w-[min(560px,29.5vw)] leading-relaxed max-md:leading-[1.6] md:leading-[1.55] mx-auto max-md:mx-0 md:mx-0 mb-4 max-md:mb-5 md:mb-7">
              Strategic branding, purposeful content, cinematic creativity and performance-driven marketing — designed to make your brand stand out, attract the right audience and turn attention into opportunity.
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed mx-auto md:mx-0 hidden sm:block md:hidden">
              Ryzeworks connects creativity with commercial impact — helping businesses build distinctive identities, establish a compelling market presence and convert attention into business growth.
            </p>

            {/* Desktop Dual Pill CTAs */}
            <div className="hidden md:flex flex-wrap items-center md:gap-5 pt-1">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 md:px-5 md:py-2.5 xl:px-7 xl:py-3.5 rounded-full border border-white/25 bg-[#05030C]/85 hover:border-[#A78BFA]/70 hover:bg-[#120D24] text-white font-mono text-[10.5px] xl:text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-200"
              >
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 md:px-5 md:py-2.5 xl:px-7 xl:py-3.5 rounded-full bg-gradient-to-r from-[#C8B8FF] via-[#9A7BFF] to-[#7042FF] hover:brightness-110 text-[#080417] font-mono text-[10.5px] xl:text-[11px] font-bold tracking-[0.12em] uppercase whitespace-nowrap shadow-[0_0_28px_rgba(128,86,255,0.45)] transition-all duration-200"
              >
                <span>START PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile Scroll Cue matching reference */}
            <div className="md:hidden flex flex-col items-start gap-3 mt-1">
              <div className="flex items-center gap-3">
                <span className="w-px h-7 bg-white/30" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  SCROLL TO EXPLORE
                </span>
              </div>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-zinc-300"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </motion.div>

        {/* Skip to Content Button */}
        <motion.button
          onClick={skipToContent}
          style={{ opacity: skipBtnOpacity, pointerEvents: skipBtnPointerEvents as any }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-8 z-[100] font-mono text-[10px] tracking-[0.25em] uppercase text-white/40 hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:border-violet-500/40 bg-white/[0.02] backdrop-blur-md transition-colors duration-300"
        >
          [ SKIP TO CONTENT ↓ ]
        </motion.button>
      </div>
    </section>
  );
}

export default IntroSequence;
