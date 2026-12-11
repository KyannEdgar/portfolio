"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDesktopMotion } from "@/lib/desktop-motion";

const TOTAL_DURATION_MS = 3600;
const HOLD_AT_100_MS = 250;
const INTRO_SEEN_KEY = "portfolio_intro_seen";

const PHASES = [
  { threshold: 0, text: "INITIALIZING CORE RUNTIMES" },
  { threshold: 30, text: "SYNCHRONIZING TOPOLOGY & PROTOCOLS" },
  { threshold: 65, text: "MOUNTING INTERFACE MESH" },
  { threshold: 92, text: "SYSTEM ARCHITECTURE READY" },
];

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function Preloader() {
  const desktopMotion = useDesktopMotion();
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (!desktopMotion) return;

    try {
      setShowIntro(sessionStorage.getItem(INTRO_SEEN_KEY) !== "true");
    } catch {
      // Storage can be disabled. Leave the page immediately usable.
      setShowIntro(false);
    }
  }, [desktopMotion]);

  function finishIntro() {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "true");
    } catch {
      // Dismissing the intro and restoring scroll do not depend on storage.
    }
  }

  return desktopMotion && showIntro ? <Intro onFinish={finishIntro} /> : null;
}

function Intro({ onFinish }: { onFinish: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isContentDissolving, setIsContentDissolving] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const rail = railRef.current;
    const counter = counterRef.current;
    const phase = phaseRef.current;
    if (!rail || !counter || !phase) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let frameId = 0;
    let timeoutId = 0;
    let startTime: number | undefined;
    let previousPercent = 0;
    let phaseIndex = 0;
    let exiting = false;

    const updateProgress = (progress: number) => {
      rail.style.transform = `scaleX(${progress})`;
      const percent = Math.floor(progress * 100);
      if (percent === previousPercent) return;

      counter.textContent = `[ ${String(percent).padStart(3, "0")}% ]`;
      previousPercent = percent;
      const nextPhase = PHASES.findLastIndex(({ threshold }) => percent >= threshold);
      if (nextPhase !== phaseIndex) {
        phase.textContent = PHASES[nextPhase].text;
        phaseIndex = nextPhase;
      }
    };

    function beginExit() {
      if (exiting) return;
      exiting = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.removeEventListener("keydown", handleKeyDown);
      skipRef.current = null;
      updateProgress(1);
      setIsContentDissolving(true);
      timeoutId = window.setTimeout(() => setIsVisible(false), 280);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === " " || event.key === "Enter") {
        event.preventDefault();
        beginExit();
      }
    }

    function animateLoop(timestamp: number) {
      startTime ??= timestamp;
      const fraction = Math.min((timestamp - startTime) / TOTAL_DURATION_MS, 1);
      updateProgress(easeInOutCubic(fraction));

      if (fraction < 1) {
        frameId = requestAnimationFrame(animateLoop);
      } else {
        timeoutId = window.setTimeout(beginExit, HOLD_AT_100_MS);
      }
    }

    skipRef.current = beginExit;
    frameId = requestAnimationFrame(animateLoop);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      skipRef.current = null;
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {isVisible && (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 1.15,
              ease: [0.76, 0, 0.24, 1], // Cinematic acceleration & smooth deceleration
            },
          }}
          onClick={() => skipRef.current?.()}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#050507] text-white p-6 sm:p-10 md:p-14 select-none cursor-pointer overflow-hidden will-change-transform"
          title="Click to skip"
        >
          {/* =========================================================================
              INNER CONTENT (Gracefully dissolves upward before curtain pulls up)
              ========================================================================= */}
          <motion.div
            animate={{
              opacity: isContentDissolving ? 0 : 1,
              y: isContentDissolving ? -20 : 0,
              filter: isContentDissolving ? "blur(4px)" : "blur(0px)",
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col justify-between h-full w-full"
          >
            {/* Top Meta Line: Monogram & Location */}
            <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs tracking-widest text-neutral-400 uppercase">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white tracking-wider">KA</span>
                <span className="opacity-40">/</span>
                <span>01</span>
                <span className="opacity-40">//</span>
                <span className="text-neutral-300">BOOT SEQUENCE</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-neutral-400">
                <span>MANILA, PH</span>
                <span className="opacity-40">//</span>
                <span>UTC+08:00</span>
              </div>
            </div>

            {/* Centerpiece: Engineering Title, Specular Progress Rail & Counter */}
            <div className="mx-auto w-full max-w-xl flex flex-col items-center text-center">
              <div className="space-y-1.5">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-white font-sans uppercase">
                  Kian Edgar Abustan
                </h1>
                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-neutral-400">
                  Cloud Infrastructure &amp; Agentic Workflow
                </p>
              </div>

              {/* Progress Rail Track */}
              <div className="mt-8 sm:mt-10 w-full max-w-md">
                <div className="h-[2px] w-full bg-white/10 relative overflow-hidden rounded-full">
                  <div
                    ref={railRef}
                    className="h-full origin-left bg-white"
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>

                {/* Counter & Status Display */}
                <div className="mt-4 flex items-center justify-between font-mono text-xs sm:text-sm">
                  <span ref={phaseRef} className="text-neutral-400 tracking-wider text-[11px] uppercase">
                    {PHASES[0].text}
                  </span>
                  <span ref={counterRef} className="font-semibold text-white tabular-nums tracking-tight">
                    [ 000% ]
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Skip Instruction & Copyright */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] tracking-widest uppercase text-neutral-500">
              <span>[ CLICK ANYWHERE OR PRESS ESC TO SKIP ]</span>
              <span>&copy; {new Date().getFullYear()} KIAN ABUSTAN</span>
            </div>
          </motion.div>

          {/* =========================================================================
              LUMINOUS HORIZON BLADE (Razor-sharp white line cutting into the Hero)
              ========================================================================= */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_24px_rgba(255,255,255,0.8)]"
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
