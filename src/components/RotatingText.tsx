"use client";

import React, { useEffect, useMemo, useState } from "react";

export interface RotatingTextProps {
  texts: string[];
  effect?: "slide" | "fade";
  direction?: "up" | "down";
  highlight?: boolean;
  highlightColor?: string;
  staggerFrom?: "first" | "last" | "center";
  staggerDuration?: number;
  splitLevelClassName?: string;
  rotationInterval?: number;
  className?: string;
}

export default function RotatingText({
  texts,
  effect = "slide",
  direction = "up",
  highlight = true,
  highlightColor = "#522871",
  staggerFrom = "last",
  staggerDuration = 0.025,
  splitLevelClassName = "overflow-hidden pb-0.5 sm:pb-1 md:pb-1",
  rotationInterval = 2000,
  className = "",
}: RotatingTextProps) {
  const safeTexts = useMemo(
    () => (texts.length > 0 ? texts : [""]),
    [texts]
  );
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "exit" | "enter">("idle");

  useEffect(() => {
    if (safeTexts.length <= 1) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    let enterTimer: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setPhase("exit");
      exitTimer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % safeTexts.length);
        setPhase("enter");
        enterTimer = setTimeout(() => {
          setPhase("idle");
        }, 30);
      }, 220);
    }, rotationInterval);

    return () => {
      clearInterval(interval);
      if (exitTimer) clearTimeout(exitTimer);
      if (enterTimer) clearTimeout(enterTimer);
    };
  }, [safeTexts.length, rotationInterval]);

  const currentText = safeTexts[index] ?? "";
  const words = useMemo(() => currentText.split(" "), [currentText]);

  const getDelayMs = (wordIdx: number, total: number) => {
    if (!staggerDuration || total <= 1) return 0;
    const stepMs = staggerDuration * 1000;
    if (staggerFrom === "last") {
      return (total - 1 - wordIdx) * stepMs;
    }
    if (staggerFrom === "center") {
      const center = (total - 1) / 2;
      return Math.abs(center - wordIdx) * stepMs;
    }
    return wordIdx * stepMs;
  };

  const getTransform = () => {
    if (effect === "fade" || phase === "idle") {
      return "translateY(0%)";
    }
    if (phase === "exit") {
      return direction === "up" ? "translateY(-110%)" : "translateY(110%)";
    }
    return direction === "up" ? "translateY(110%)" : "translateY(-110%)";
  };

  const opacityClass = phase === "idle" ? "opacity-100" : "opacity-0";

  return (
    <span
      className={`inline-flex flex-wrap items-baseline rounded-lg ${
        highlight ? "px-2.5 py-0.5 text-white" : ""
      } ${className}`}
      style={highlight ? { backgroundColor: highlightColor } : undefined}
    >
      <span className="sr-only">{safeTexts[0]}</span>
      <span
        aria-hidden="true"
        className={`inline-flex flex-wrap items-baseline gap-x-[0.26em] ${splitLevelClassName}`}
      >
        {words.map((word, wordIdx) => (
          <span
            key={`${index}-${wordIdx}-${word}`}
            className={`inline-block transition-all duration-300 ease-out ${opacityClass}`}
            style={{
              transform: getTransform(),
              transitionDelay: `${getDelayMs(wordIdx, words.length)}ms`,
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
