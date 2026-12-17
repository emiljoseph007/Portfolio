import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { DataArtCanvas } from './DataArtCanvas';

interface OrbitalPortfolioRingProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  isModalOpen?: boolean;
}

const TARGET_IDLE_SPEED = 0.0026; // rad/frame @ 60fps
const ENTRANCE_VELOCITY = 0.042; // rad/frame @ 60fps

export const OrbitalPortfolioRing: React.FC<OrbitalPortfolioRingProps> = ({
  projects,
  onSelectProject,
  isModalOpen = false,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Physics refs (mutated strictly inside rAF for zero React re-renders per frame)
  const angleRef = useRef<number>(0);
  const velocityRef = useRef<number>(ENTRANCE_VELOCITY);
  const idleSpeedRef = useRef<number>(TARGET_IDLE_SPEED);
  const stepRemainingRef = useRef<number>(0);

  const isDraggingRef = useRef<boolean>(false);
  const hoveredCardIdRef = useRef<string | null>(null);
  const isManuallyPausedRef = useRef<boolean>(false);
  const prefersReducedMotionRef = useRef<boolean>(false);
  const isModalOpenRef = useRef<boolean>(isModalOpen);

  // Pointer drag + mobile scroll axis-lock refs
  const activePointerIdRef = useRef<number | null>(null);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const lastXRef = useRef<number>(0);
  const dragDistRef = useRef<number>(0);
  const lastClickTravelRef = useRef<number>(0);
  const axisLockRef = useRef<'x' | 'y' | null>(null);

  // Responsive radii stored in ref for direct rAF reading
  const radiiRef = useRef<{ radiusX: number; radiusY: number }>({
    radiusX: 295,
    radiusY: 48,
  });

  const [isPausedUI, setIsPausedUI] = useState<boolean>(false);
  const [handMissing, setHandMissing] = useState<boolean>(false);

  // Sync modal state and clear any lingering hover lock whenever modal opens/closes
  useEffect(() => {
    isModalOpenRef.current = isModalOpen;
    if (isModalOpen) {
      hoveredCardIdRef.current = null;
    }
  }, [isModalOpen]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      prefersReducedMotionRef.current = mq.matches;
      if (mq.matches) {
        idleSpeedRef.current = 0;
        velocityRef.current = 0;
      }
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  // Responsive orbital radii via ResizeObserver
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateRadii = () => {
      const vw = window.innerWidth;
      const stageWidth = stage.clientWidth || vw;
      if (vw >= 1024) {
        radiiRef.current = { radiusX: 295, radiusY: 48 };
      } else if (vw >= 768) {
        radiiRef.current = { radiusX: 215, radiusY: 38 };
      } else {
        radiiRef.current = {
          radiusX: Math.min(stageWidth * 0.39, 152),
          radiusY: 28,
        };
      }
    };

    updateRadii();
    const ro = new ResizeObserver(updateRadii);
    ro.observe(stage);
    window.addEventListener('resize', updateRadii, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateRadii);
    };
  }, []);

  // Dedicated 60fps requestAnimationFrame physics & DOM mutation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const count = projects.length;

    const layoutCards = () => {
      const { radiusX, radiusY } = radiiRef.current;
      const angle = angleRef.current;

      let bestFrontIdx = -1;
      let bestCosA = 0.78; // Threshold for active front-card emphasis

      const metrics: {
        x: number;
        y: number;
        scale: number;
        opacity: number;
        rotateY: number;
        rotateZ: number;
        zIndex: number;
        cosA: number;
        blur: number;
      }[] = new Array(count);

      for (let i = 0; i < count; i++) {
        const a = angle + (i * Math.PI * 2) / count;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const depth = (cosA + 1) / 2;

        const x = sinA * radiusX;
        const y = Math.sin(a + 0.45) * radiusY + projects[i].yOffset;
        const scale = 0.76 + depth * 0.30;
        const opacity = 0.48 + depth * 0.52;
        const rotateY = -sinA * 28;
        const rotateZ = cosA * -3.5;
        const zIndex =
          cosA >= 0 ? Math.round(30 + cosA * 10) : Math.round(10 + cosA * 5);
        const blur = cosA < -0.25 ? Math.abs(cosA + 0.25) * 2.2 : 0;

        metrics[i] = {
          x,
          y,
          scale,
          opacity,
          rotateY,
          rotateZ,
          zIndex,
          cosA,
          blur,
        };

        if (cosA > bestCosA) {
          bestCosA = cosA;
          bestFrontIdx = i;
        }
      }

      // Mutate DOM refs directly without React state
      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const m = metrics[i];
        el.style.transform = `translate3d(calc(-50% + ${m.x.toFixed(2)}px), calc(-50% + ${m.y.toFixed(2)}px), 0) perspective(900px) rotateY(${m.rotateY.toFixed(2)}deg) rotateZ(${m.rotateZ.toFixed(2)}deg) scale(${m.scale.toFixed(4)})`;
        el.style.opacity = m.opacity.toFixed(3);
        el.style.zIndex = String(m.zIndex);
        el.style.pointerEvents = m.cosA >= 0 ? 'auto' : 'none';
        el.style.filter = m.blur > 0.05 ? `blur(${m.blur.toFixed(2)}px)` : 'none';
        el.tabIndex = m.cosA >= 0 ? 0 : -1;

        const isFrontActive = i === bestFrontIdx;
        if (el.dataset.frontActive !== String(isFrontActive)) {
          el.dataset.frontActive = isFrontActive ? 'true' : 'false';
        }
      }
    };

    const tick = (now: number) => {
      const rawDt = (now - lastTime) / 16.6667;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.2), 2.5);

      const hoveringCard = hoveredCardIdRef.current !== null;

      if (!isDraggingRef.current) {
        if (hoveringCard) {
          // Immediate rock-solid freeze on direct card hover (zero edge jitter)
          velocityRef.current = 0;
          idleSpeedRef.current = 0;
          stepRemainingRef.current = 0;
        } else {
          // Smooth discrete arrow step interpolation (works even while paused)
          if (Math.abs(stepRemainingRef.current) > 0.0004) {
            const stepSlice = stepRemainingRef.current * Math.min(0.22 * dt, 0.55);
            angleRef.current += stepSlice;
            stepRemainingRef.current -= stepSlice;
          } else {
            stepRemainingRef.current = 0;
          }

          const reduced = prefersReducedMotionRef.current;
          const manuallyPaused = isManuallyPausedRef.current;

          if (manuallyPaused || reduced) {
            idleSpeedRef.current = 0;
            if (Math.abs(velocityRef.current) > 0.00005) {
              angleRef.current += velocityRef.current * dt;
              velocityRef.current *= Math.pow(0.94, dt);
            } else {
              velocityRef.current = 0;
            }
          } else {
            // Smooth ease back up to continuous idle rotation
            idleSpeedRef.current +=
              (TARGET_IDLE_SPEED - idleSpeedRef.current) * (1 - Math.pow(0.92, dt));

            angleRef.current += (idleSpeedRef.current + velocityRef.current) * dt;
            velocityRef.current *= Math.pow(0.94, dt);
            if (Math.abs(velocityRef.current) < 0.00005) {
              velocityRef.current = 0;
            }
          }
        }
      }

      layoutCards();
      rafId = requestAnimationFrame(tick);
    };

    layoutCards();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [projects]);

  // Global pointermove / pointerup listeners for axis-locked dragging & click vs drag discrimination
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (activePointerIdRef.current !== e.pointerId) return;

      const dx = e.clientX - startXRef.current;
      const dy = e.clientY - startYRef.current;
      const dist = Math.hypot(dx, dy);
      if (dist > dragDistRef.current) {
        dragDistRef.current = dist;
      }

      if (axisLockRef.current === null && dist > 6) {
        if (Math.abs(dy) > Math.abs(dx)) {
          // Vertical scroll gesture detected: abort drag so native mobile scroll stays smooth
          axisLockRef.current = 'y';
          isDraggingRef.current = false;
          activePointerIdRef.current = null;
          return;
        } else {
          axisLockRef.current = 'x';
          isDraggingRef.current = true;
          hoveredCardIdRef.current = null;
          velocityRef.current = 0;
          stepRemainingRef.current = 0;
          try {
            stageRef.current?.setPointerCapture(e.pointerId);
          } catch {
            // Ignore if pointer capture is unavailable
          }
        }
      }

      if (axisLockRef.current === 'x') {
        const deltaX = e.clientX - lastXRef.current;
        lastXRef.current = e.clientX;
        const dAngle = deltaX * 0.0058;
        angleRef.current += dAngle;
        velocityRef.current = dAngle;
      }
    };

    const finishDrag = (e: PointerEvent) => {
      if (activePointerIdRef.current !== e.pointerId) return;

      lastClickTravelRef.current = dragDistRef.current;
      if (isDraggingRef.current) {
        try {
          if (stageRef.current?.hasPointerCapture(e.pointerId)) {
            stageRef.current.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
      }

      isDraggingRef.current = false;
      activePointerIdRef.current = null;
      axisLockRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
    };
  }, []);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    hoveredCardIdRef.current = null;
    activePointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    dragDistRef.current = 0;
    lastClickTravelRef.current = 0;
    axisLockRef.current = null;
  };

  const stepRing = (direction: -1 | 1) => {
    hoveredCardIdRef.current = null;
    const stepSize = (Math.PI * 2) / projects.length;
    stepRemainingRef.current += direction * stepSize;
  };

  const toggleManualPause = () => {
    hoveredCardIdRef.current = null;
    const nextPaused = !isManuallyPausedRef.current;
    isManuallyPausedRef.current = nextPaused;
    setIsPausedUI(nextPaused);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepRing(1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepRing(-1);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Orbital Stage: Strictly transform-style: flat, NO stage hover pause */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-label="Interactive 3D orbital project selector. Drag horizontally or use arrow keys to rotate."
        onPointerDown={handleStagePointerDown}
        onKeyDown={handleStageKeyDown}
        style={{ transformStyle: 'flat' }}
        className="relative w-full max-w-5xl h-[350px] sm:h-[385px] md:h-[415px] lg:h-[445px] touch-pan-y select-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4F33]/50 rounded-2xl"
      >
        {/* Subtle orbital ellipse guide ring behind hand for spatial grounding */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-[310px] h-[68px] md:w-[460px] md:h-[88px] lg:w-[630px] lg:h-[112px] rounded-[50%] border border-[#1C261B]/[0.10] -rotate-[8deg]"
        />

        {/* Centerpiece Hand Container pinned at bottom-center, strict z-index: 20 */}
        <div
          style={{ zIndex: 20 }}
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end"
        >
          {!handMissing ? (
            <img
              src="/assets/hero-hand.png"
              alt="Sculptural monochrome hand"
              draggable={false}
              onError={() => setHandMissing(true)}
              style={{
                maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 78%, transparent 100%)',
              }}
              className="h-[275px] sm:h-[310px] md:h-[345px] lg:h-[385px] w-auto object-contain grayscale contrast-125 drop-shadow-[0_18px_32px_rgba(28,38,27,0.16)]"
            />
          ) : (
            <div className="flex flex-col items-center justify-end pb-2">
              <div
                style={{
                  maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 78%, transparent 100%)',
                }}
                className="flex flex-col items-center"
              >
                <svg
                  viewBox="0 0 180 260"
                  className="h-[235px] sm:h-[265px] lg:h-[305px] w-auto"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="pedestalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B4F33" stopOpacity="0.34" />
                      <stop offset="65%" stopColor="#1C261B" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#1C261B" stopOpacity="0.08" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M74 28 C74 16, 86 16, 86 28 L86 96 L92 18 C92 7, 104 7, 104 18 L102 98 L110 26 C110 15, 122 15, 122 26 L116 105 L128 52 C128 42, 139 44, 137 56 L124 128 L138 102 C144 93, 154 99, 149 111 L122 172 L126 258 L54 258 L60 166 C48 148, 45 118, 52 96 L64 62 C68 52, 74 56, 74 68 Z"
                    fill="url(#pedestalGrad)"
                    stroke="#1C261B"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <span className="mt-1 rounded-full border border-[#1C261B]/[0.18] bg-[#FAF8F4]/90 px-3 py-1 font-mono text-[10px] text-[#4F5D4A] shadow-sm">
                Drop transparent PNG at public/assets/hero-hand.png
              </span>
            </div>
          )}
        </div>

        {/* 6 Orbiting Project Cards (Direct children of stage for clean z-index occlusion around z-20 hand) */}
        {projects.map((project, idx) => {
          const isCream = project.orbitVariant === 'cream';

          return (
            <button
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              data-front-active="false"
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') {
                  hoveredCardIdRef.current = project.id;
                }
              }}
              onPointerLeave={() => {
                if (hoveredCardIdRef.current === project.id) {
                  hoveredCardIdRef.current = null;
                }
              }}
              onClick={(e) => {
                // Keyboard click (detail === 0) always opens; pointer click only if travel < 6px
                if (e.detail !== 0 && lastClickTravelRef.current >= 6) {
                  return;
                }
                hoveredCardIdRef.current = null;
                onSelectProject(project);
              }}
              style={{
                left: '50%',
                top: '51%',
                willChange: 'transform, opacity, filter',
              }}
              className={`group absolute w-[154px] md:w-[190px] lg:w-[220px] rounded-xl text-left transition-[box-shadow,border-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B4F33] ${
                isCream
                  ? 'bg-[#FAF8F4]/[0.95] border border-[#1C261B]/[0.22] shadow-[0_18px_42px_-14px_rgba(28,38,27,0.18)] text-[#1C261B] data-[front-active=true]:ring-2 data-[front-active=true]:ring-[#3B4F33]/[0.55]'
                  : 'bg-[#1C261B] border border-[#C8D6AE]/25 shadow-[0_20px_44px_-14px_rgba(28,38,27,0.34)] text-[#F2EFE9] data-[front-active=true]:ring-2 data-[front-active=true]:ring-[#3B4F33]/[0.55]'
              }`}
            >
              {isCream ? (
                <div className="p-3 md:p-3.5 lg:p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-wider text-[#4F5D4A]">
                      {project.index} / {project.year}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[9px] md:text-[10px] font-medium text-[#3B4F33] opacity-0 transition-opacity duration-200 group-data-[front-active=true]:opacity-100">
                      View
                      <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div>
                    <span className="inline-block rounded-md bg-[#3B4F33] px-2 py-0.5 font-mono text-[10px] md:text-[11px] font-medium text-[#FAF8F4]">
                      {project.keyMetric}
                    </span>
                  </div>

                  <div className="pt-0.5">
                    <h3 className="font-display text-sm md:text-base lg:text-[17px] font-bold tracking-[-0.02em] text-[#1C261B] leading-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11px] md:text-xs text-[#4F5D4A] leading-snug">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-0.5 pt-2 border-t border-[#1C261B]/[0.10] flex items-center justify-between">
                    <span className="font-mono text-[9px] md:text-[10px] text-[#4F5D4A] truncate">
                      {project.category}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3B4F33] shrink-0" />
                  </div>
                </div>
              ) : (
                <div className="p-2.5 md:p-3 flex flex-col gap-2">
                  <div className="relative h-[68px] md:h-[82px] lg:h-[94px] w-full overflow-hidden rounded-lg border border-[#F2EFE9]/[0.14]">
                    <DataArtCanvas
                      variant={project.artVariant}
                      theme="dark"
                      imageUrl={project.imageUrl}
                      title={`${project.title} data visualization`}
                      className="h-full w-full"
                    />
                    <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-0.5 rounded bg-[#1C261B]/85 px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#C8D6AE] opacity-0 transition-opacity duration-200 group-data-[front-active=true]:opacity-100">
                      View
                      <ArrowUpRight className="h-2.5 w-2.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="px-0.5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="inline-block rounded bg-[#273525] border border-[#C8D6AE]/25 px-1.5 py-0.5 font-mono text-[10px] md:text-[11px] font-medium text-[#C8D6AE]">
                        {project.keyMetric}
                      </span>
                      <span className="font-mono text-[9px] text-[#C8D6AE]/75">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-display text-sm md:text-base lg:text-[17px] font-bold tracking-[-0.02em] text-[#F2EFE9] leading-tight mt-0.5">
                      {project.title}
                    </h3>
                    <p className="line-clamp-1 text-[11px] md:text-xs text-[#C8D6AE]/80 leading-snug">
                      {project.tagline}
                    </p>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Minimal Control Bar Below the Hand */}
      <div
        className="mt-3 mb-7 flex items-center gap-2"
        role="group"
        aria-label="Orbital selector controls"
      >
        <button
          type="button"
          onClick={() => stepRing(1)}
          aria-label="Rotate orbital selector left"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1C261B]/25 bg-[#FAF8F4] text-[#1C261B] transition-colors hover:border-[#3B4F33] hover:bg-[#3B4F33] hover:text-[#FAF8F4]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={toggleManualPause}
          aria-pressed={isPausedUI}
          aria-label={isPausedUI ? 'Resume orbital rotation' : 'Pause orbital rotation'}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#1C261B]/25 bg-[#FAF8F4] px-3.5 font-mono text-xs font-medium text-[#1C261B] transition-colors hover:border-[#3B4F33] hover:bg-[#3B4F33] hover:text-[#FAF8F4]"
        >
          {isPausedUI ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => stepRing(-1)}
          aria-label="Rotate orbital selector right"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1C261B]/25 bg-[#FAF8F4] text-[#1C261B] transition-colors hover:border-[#3B4F33] hover:bg-[#3B4F33] hover:text-[#FAF8F4]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
