'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useReducedMotion } from 'framer-motion';

const TOTAL_FRAMES = 270;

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

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#080417';
    ctx.fillRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let renderW: number;
    let renderH: number;
    let offsetX: number;
    let offsetY: number;

    const isMobilePortrait = width < 768 && height > width;
    const isPortraitImg = img.naturalHeight > img.naturalWidth;

    if (isPortraitImg) {
      // Portrait 9:16 mobile frames: clean centered cover-fit
      if (canvasRatio > imgRatio) {
        renderW = width;
        renderH = width / imgRatio;
        offsetX = 0;
        offsetY = (height - renderH) / 2;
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
      // Desktop Wide Viewport: Cover fit
      renderW = width;
      renderH = width / imgRatio;
      offsetX = 0;
      offsetY = Math.max((height - renderH) / 2, 40);
    } else {
      // Desktop Standard:
      renderH = height;
      renderW = height * imgRatio;
      offsetX = (width - renderW) / 2;
      offsetY = 40;
    }

    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    ctx.restore();

    return isExactReady;
  };

  // 2. Preload responsive frames (mobile 720x1280 portrait vs desktop 1280x720)
  useEffect(() => {
    if (isMobileView === null) return;

    let cancelled = false;
    const frameDir = isMobileView ? '/intro-frames-mobile' : '/intro-frames';
    const frameQuery = isMobileView ? '?v=2' : '';
    const TIER_1_COUNT = 50;
    let tier1LoadedCount = 0;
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
    };

    const loadTier2 = () => {
      if (cancelled) return;
      const BATCH_SIZE = 6;
      let cursor = TIER_1_COUNT + 1;

      const scheduleNextBatch = () => {
        if (cancelled || cursor > TOTAL_FRAMES) return;
        const win = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        };
        if (typeof win.requestIdleCallback === 'function') {
          win.requestIdleCallback(loadBatch, { timeout: 120 });
        } else {
          window.setTimeout(loadBatch, 16);
        }
      };

      const loadBatch = () => {
        if (cancelled || cursor > TOTAL_FRAMES) return;
        const end = Math.min(TOTAL_FRAMES, cursor + BATCH_SIZE - 1);
        let remaining = end - cursor + 1;

        for (let i = cursor; i <= end; i++) {
          const img = new Image();
          const frameNum = String(i).padStart(3, '0');
          img.src = `${frameDir}/ezgif-frame-${frameNum}.webp${frameQuery}`;
          images[i - 1] = img;
          img.decode().catch(() => {}).then(() => {
            if (cancelled) return;
            redrawIfActive(i);
            remaining--;
            if (remaining === 0) {
              scheduleNextBatch();
            }
          });
        }
        cursor = end + 1;
      };

      scheduleNextBatch();
    };

    // Load Tier 1
    for (let i = 1; i <= TIER_1_COUNT; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, '0');
      img.src = `${frameDir}/ezgif-frame-${frameNum}.webp${frameQuery}`;
      images[i - 1] = img;

      // Hardware pre-decode to eliminate scrub stutter
      img.decode().catch(() => {}).then(() => {
        if (cancelled) return;
        tier1LoadedCount++;

        if (!initialPreloadDoneRef.current) {
          window.dispatchEvent(
            new CustomEvent('ryze:frame-progress', {
              detail: { loaded: tier1LoadedCount, total: TIER_1_COUNT }
            })
          );
        }

        redrawIfActive(i);

        if (tier1LoadedCount === TIER_1_COUNT) {
          setLoaded(true);
          if (!initialPreloadDoneRef.current) {
            initialPreloadDoneRef.current = true;
            window.dispatchEvent(new CustomEvent('ryze:frames-ready'));
          }

          // Start streaming Tier 2 concurrently once Tier 1 is complete
          loadTier2();
        }
      });
    }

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

  // Map Scroll Progress to Target Frame (hold last frame from 88% to 100%)
  useEffect(() => {
    const initialProgress = scrollYProgress.get();
    const initialEffective = Math.min(1, initialProgress / 0.88);
    targetFrameRef.current = 1 + initialEffective * (TOTAL_FRAMES - 1);

    const unsubscribe = scrollYProgress.on('change', (progress) => {
      const effectiveProgress = Math.min(1, progress / 0.88);
      targetFrameRef.current = 1 + effectiveProgress * (TOTAL_FRAMES - 1);
      wakeRenderLoopRef.current?.();
    });

    return () => unsubscribe();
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
      <section ref={containerRef} className="relative w-full h-[450vh] bg-[#080417]">
        <div className="sticky top-0 h-screen h-[100dvh] w-full z-10 overflow-hidden flex items-center justify-center bg-[#080417]">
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
            className="absolute z-10 w-full max-w-7xl mx-auto px-4 md:px-6 md:inset-0 md:flex md:flex-col md:justify-center max-md:top-0 max-md:pt-20 max-md:pb-16 max-md:inset-x-0 max-md:flex max-md:flex-col max-md:items-center max-md:text-center max-md:bg-gradient-to-b max-md:from-[#080417]/95 max-md:via-[#080417]/80 max-md:to-transparent"
          >
            <div className="max-w-3xl md:w-1/2">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-widest bg-violet-950/60 border border-violet-500/30 text-violet-300 mb-6 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                <span>{"// RYZEWORKS // CREATIVE & BRANDING PARTNER"}</span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight sm:leading-[1.1] mb-6">
                FROM BRAND RECOGNITION<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-300">
                  TO BUSINESS CONVERSION.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-xl leading-relaxed mx-auto md:mx-0 mb-4">
                Strategic branding, purposeful content, cinematic creativity and performance-driven marketing — designed to make your brand stand out, attract the right audience and turn attention into opportunity.
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed mx-auto md:mx-0 hidden sm:block">
                Ryzeworks connects creativity with commercial impact — helping businesses build distinctive identities, establish a compelling market presence and convert attention into business growth.
              </p>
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
