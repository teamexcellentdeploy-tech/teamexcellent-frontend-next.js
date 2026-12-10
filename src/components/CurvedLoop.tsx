"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";

export interface CurvedLoopProps {
  marqueeText?: string;
  shape?: "arc" | "wave";
  speed?: number;
  curveAmount?: number;
  direction?: "left" | "right";
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  separator?: string;
  outline?: boolean;
  scrollBoost?: number;
  edgeFade?: number;
  interactive?: boolean;
  pauseOnHover?: boolean;
  separatorColor?: string | null;
  color?: string | null;
  className?: string;
}

export default function CurvedLoop({
  marqueeText = "IIT-JEE ✦ NEET-UG ✦ FOUNDATIONS ✦ TEAM EXCELLENT PATNA ✦",
  shape = "arc",
  speed = 2,
  curveAmount = 180,
  direction = "left",
  fontSize = 64,
  fontWeight = 700,
  letterSpacing = 0,
  separator = "",
  outline = false,
  scrollBoost = 0,
  edgeFade = 0,
  interactive = true,
  pauseOnHover = false,
  separatorColor = null,
  color = null,
  className = "",
}: CurvedLoopProps) {
  const uid = useId().replace(/:/g, "");
  const pathId = `curved-loop-path-${uid}`;
  const maskId = `curved-loop-fade-${uid}`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);

  const [spacing, setSpacing] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const offsetRef = useRef(0);
  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const hoveredRef = useRef(false);
  const dirRef = useRef<"left" | "right">(direction);
  const boostRef = useRef(0);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  const normalizedSegment = useMemo(() => {
    const trimmed = marqueeText.trim();
    if (!trimmed) return "";
    if (separator) {
      return `${trimmed} ${separator} `;
    }
    return `${trimmed} `;
  }, [marqueeText, separator]);

  const viewBoxHeight = useMemo(() => {
    const topPad = fontSize * 1.1 + 16;
    const bottomPad = fontSize * 0.55 + 24;
    if (shape === "wave") {
      return Math.ceil(topPad + Math.abs(curveAmount) * 0.35 + bottomPad);
    }
    return Math.ceil(topPad + Math.max(0, curveAmount) * 0.5 + bottomPad);
  }, [shape, curveAmount, fontSize]);

  const pathD = useMemo(() => {
    const topPad = fontSize * 1.1 + 16;
    const startY =
      curveAmount >= 0 ? topPad : topPad + Math.abs(curveAmount) * 0.35;
    if (shape === "wave") {
      const midY = startY + curveAmount * 0.35;
      const altY = startY - curveAmount * 0.35;
      return `M-100,${startY} C280,${midY} 620,${altY} 960,${startY} C1220,${midY} 1420,${altY} 1640,${startY}`;
    }
    return `M-100,${startY} Q720,${startY + curveAmount} 1540,${startY}`;
  }, [shape, curveAmount, fontSize]);

  const repeatedChunks = useMemo(() => {
    if (!spacing || !normalizedSegment) return [normalizedSegment];
    const count = Math.max(4, Math.ceil(2200 / spacing) + 2);
    return Array.from({ length: count }, () => normalizedSegment);
  }, [spacing, normalizedSegment]);

  // Measure single segment length
  useEffect(() => {
    if (!measureRef.current) return;
    const len = measureRef.current.getComputedTextLength();
    if (len > 0) {
      setSpacing(len);
      offsetRef.current = -len;
      if (textPathRef.current) {
        textPathRef.current.setAttribute("startOffset", `${-len}px`);
      }
    }
  }, [normalizedSegment, fontSize, fontWeight, letterSpacing]);

  // Pause animation when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Optional scroll velocity boost
  useEffect(() => {
    if (!scrollBoost) return;
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      boostRef.current = Math.min(12, delta * 0.08 * scrollBoost);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollBoost]);

  // Animation loop
  useEffect(() => {
    if (!spacing || !isVisible) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let frameId = 0;
    const step = () => {
      if (!dragRef.current && !(pauseOnHover && hoveredRef.current) && textPathRef.current) {
        const deltaSpeed = speed + boostRef.current;
        boostRef.current *= 0.92;
        const delta = dirRef.current === "right" ? deltaSpeed : -deltaSpeed;
        let next = offsetRef.current + delta;
        if (next <= -spacing) next += spacing;
        if (next > 0) next -= spacing;
        offsetRef.current = next;
        textPathRef.current.setAttribute("startOffset", `${next}px`);
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [spacing, speed, isVisible, pauseOnHover]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !dragRef.current || !spacing || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    let next = offsetRef.current + dx;
    if (next <= -spacing) next += spacing;
    if (next > 0) next -= spacing;
    offsetRef.current = next;
    textPathRef.current.setAttribute("startOffset", `${next}px`);
    if (dx !== 0) {
      dirRef.current = dx > 0 ? "right" : "left";
    }
  };

  const handlePointerUp = () => {
    dragRef.current = false;
  };

  const fillColor = outline ? "transparent" : color ?? "#1E1B4B";
  const strokeColor = outline ? color ?? "#522871" : "none";
  const fadePercent = Math.max(0, Math.min(45, edgeFade));

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={`w-full overflow-hidden select-none ${
        interactive ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
    >
      <svg
        viewBox={`0 0 1440 ${viewBoxHeight}`}
        className="w-full h-auto block"
      >
        <defs>
          <path id={pathId} d={pathD} fill="none" stroke="none" />
          {fadePercent > 0 && (
            <linearGradient id={maskId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset={`${fadePercent}%`} stopColor="white" stopOpacity="1" />
              <stop offset={`${100 - fadePercent}%`} stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          )}
          {fadePercent > 0 && (
            <mask id={`${maskId}-mask`}>
              <rect
                x="0"
                y="0"
                width="1440"
                height={viewBoxHeight}
                fill={`url(#${maskId})`}
              />
            </mask>
          )}
        </defs>

        {/* Hidden text for exact length measurement */}
        <text
          ref={measureRef}
          xmlSpace="preserve"
          style={{
            visibility: "hidden",
            opacity: 0,
            pointerEvents: "none",
            fontSize,
            fontWeight,
            letterSpacing,
          }}
        >
          {normalizedSegment}
        </text>

        <g mask={fadePercent > 0 ? `url(#${maskId}-mask)` : undefined}>
          <text
            xmlSpace="preserve"
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={outline ? 1.5 : 0}
            style={{
              fontSize,
              fontWeight,
              letterSpacing,
            }}
          >
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset="0px"
              xmlSpace="preserve"
            >
              {repeatedChunks.map((chunk, idx) => {
                if (separator && separatorColor) {
                  const parts = chunk.split(separator);
                  return (
                    <React.Fragment key={idx}>
                      {parts.map((part, pIdx) => (
                        <React.Fragment key={pIdx}>
                          {part}
                          {pIdx < parts.length - 1 && (
                            <tspan fill={separatorColor}>{separator}</tspan>
                          )}
                        </React.Fragment>
                      ))}
                    </React.Fragment>
                  );
                }
                return <React.Fragment key={idx}>{chunk}</React.Fragment>;
              })}
            </textPath>
          </text>
        </g>
      </svg>
    </div>
  );
}
