"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Heatwave from "./Heatwave";

interface Token {
  text: string;
  isKeyword: boolean;
}

const OPENING = "I learn best when I have something to build.";
const BIO = "I’m an Information Technology graduate interested in cloud and AI engineering.";
const APPROACH = "When I have an idea, I like to start with a small version, try it out, and see what I’d change.";

function tokenize(text: string, keywords: string[]): Token[] {
  return text.split(" ").map((word) => ({
    text: word,
    isKeyword: keywords.includes(word.replace(/[.,!?]$/, "")),
  }));
}

const PART1_TOKENS = tokenize(OPENING, ["learn", "build"]);
const PART2_TOKENS = tokenize(BIO, ["cloud", "AI"]);
const APPROACH_TOKENS = tokenize(APPROACH, []);

interface WordTokenProps {
  token: Token;
  index: number;
  totalTokens: number;
  progress: MotionValue<number>;
  rangeStart: number;
  rangeEnd: number;
}

function WordToken({
  token,
  index,
  totalTokens,
  progress,
  rangeStart,
  rangeEnd,
}: WordTokenProps) {
  const totalRange = rangeEnd - rangeStart;
  const step = totalRange / totalTokens;
  const start = rangeStart + index * step;
  const end = Math.min(start + step * 1.8, rangeEnd);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const blurValue = useTransform(progress, [start, end], [12, 0]);
  const filter = useTransform(blurValue, (v) => (v <= 0.05 ? "none" : `blur(${v}px)`));
  const y = useTransform(progress, [start, end], [28, 0]);
  const scale = useTransform(progress, [start, end], [0.94, 1]);

  const borderStart = start + (end - start) * 0.5;
  const scaleX = useTransform(progress, [borderStart, end], [0, 1]);

  return (
    <motion.span
      style={{
        opacity,
        filter,
        y,
        scale,
      }}
      className={`relative inline-block whitespace-nowrap transition-colors duration-300 ${
        token.isKeyword
          ? "font-bold text-foreground tracking-tight"
          : "text-foreground"
      }`}
    >
      <span className="relative z-10">{token.text}</span>

      {token.isKeyword && (
        <motion.span
          style={{ scaleX }}
          className="absolute left-0 bottom-0 h-[1px] md:h-[2px] w-full bg-foreground origin-left pointer-events-none block"
        />
      )}
    </motion.span>
  );
}

export function AboutStatement() {
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Tracks scroll progress as About approaches the viewport from hero/marquee
  const { scrollYProgress: approachScrollProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });

  const smoothApproachProgress = useSpring(approachScrollProgress, {
    stiffness: 120,
    damping: 25,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
  });

  // Part 1 Exit: Holds across [0.00, 0.10], Exits Opacity 1 -> 0 across [0.12, 0.18]
  const part1Opacity = useTransform(smoothProgress, [0.12, 0.18], [1, 0]);
  const part1Scale = useTransform(smoothProgress, [0.12, 0.18], [1, 1.05]);
  const part1Visibility = useTransform(smoothProgress, (v) =>
    v >= 0.18 ? "hidden" : "visible"
  );

  // Part 2 Visibility & Reveal
  const part2Opacity = useTransform(smoothProgress, [0.20, 0.22], [0, 1]);
  const part2Visibility = useTransform(smoothProgress, (v) =>
    v < 0.20 ? "hidden" : "visible"
  );

  // Early Parallax Recede: Depth exit across [0.65, 0.85]
  const recedeScale = useTransform(smoothProgress, [0.65, 0.85], [1, 0.85]);
  const recedeOpacity = useTransform(smoothProgress, [0.65, 0.85], [1, 0]);
  const recedeY = useTransform(smoothProgress, [0.65, 0.85], [0, -80]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="about-surface relative h-[400vh] w-full bg-background text-foreground transition-colors duration-500 z-10 motion-reduce:h-auto"
    >
      <div className="relative isolate overflow-hidden px-6 py-24 text-center motion-safe:sr-only">
        <div className="about-copy-frame mx-auto max-w-2xl">
          <p className="mb-6 text-balance text-3xl font-medium tracking-tight sm:text-4xl">{OPENING}</p>
          <p className="text-balance text-xl leading-snug sm:text-2xl">{BIO}</p>
          <p className="mt-4 text-balance text-base leading-relaxed sm:text-lg">{APPROACH}</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-background motion-reduce:hidden"
      >
        <div className="about-waves pointer-events-none absolute -inset-x-[8%] -inset-y-[6%]">
          <Heatwave
            colors={["#080808", "#292929", "#171717", "#686868", "#3d3d3d"]}
            dpr={0.75}
          />
        </div>

        <motion.div
          style={{ scale: recedeScale, opacity: recedeOpacity, y: recedeY }}
          className="relative z-10 w-full max-w-6xl xl:max-w-7xl mx-auto px-6 h-full flex items-center justify-center select-none"
        >
          {/* Part 1: Reveals [0.25, 0.90] on approach, Holds [0.00, 0.10], Exits [0.12, 0.18] */}
          <motion.div
            style={{
              opacity: part1Opacity,
              scale: part1Scale,
              visibility: part1Visibility,
            }}
            className="absolute inset-0 grid place-items-center px-6 text-center pointer-events-none"
          >
            <p className="about-headline w-full max-w-[15ch] text-balance font-display font-extrabold leading-[0.98] tracking-tighter">
              {PART1_TOKENS.map((token, index) => (
                <React.Fragment key={index}>
                  {index > 0 && " "}
                  <WordToken
                    token={token}
                    index={index}
                    totalTokens={PART1_TOKENS.length}
                    progress={smoothApproachProgress}
                    rangeStart={0.25}
                    rangeEnd={0.90}
                  />
                </React.Fragment>
              ))}
            </p>
          </motion.div>

          {/* Part 2: Reveals [0.22, 0.45], Reading Buffer [0.45, 0.65], Early Recede [0.65, 0.85] */}
          <motion.div
            style={{
              opacity: part2Opacity,
              visibility: part2Visibility,
            }}
            className="absolute inset-0 grid place-items-center px-6 text-center pointer-events-none"
          >
            <div className="about-copy-frame w-full max-w-2xl">
              {[PART2_TOKENS, APPROACH_TOKENS].map((tokens, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className={paragraphIndex === 0
                    ? "about-bio text-balance font-display font-bold leading-[1.06] tracking-tight"
                    : "mx-auto mt-4 max-w-[38ch] text-balance text-base leading-relaxed sm:mt-5 sm:text-lg"}
                >
                  {tokens.map((token, index) => (
                    <React.Fragment key={index}>
                      {index > 0 && " "}
                      <WordToken
                        token={token}
                        index={paragraphIndex === 0 ? index : PART2_TOKENS.length + index}
                        totalTokens={PART2_TOKENS.length + APPROACH_TOKENS.length}
                        progress={smoothProgress}
                        rangeStart={0.22}
                        rangeEnd={0.45}
                      />
                    </React.Fragment>
                  ))}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
