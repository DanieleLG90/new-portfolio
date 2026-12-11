"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedTitleProps {
  lines: string[];
  className?: string;
  initialDelay?: number;
  staggerDelay?: number;
  as?: "h1" | "h2" | "h3";
}

declare global {
  interface Window {
    __dlgHeroTitleAnimated?: boolean;
  }
}

function getAlreadyAnimated(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.__dlgHeroTitleAnimated);
}

export default function AnimatedTitle({
  lines,
  className = "",
  initialDelay = 120,
  staggerDelay = 185,
  as: Tag = "h1",
}: AnimatedTitleProps) {
  const [skipAnimation, setSkipAnimation] = useState<boolean>(() =>
    getAlreadyAnimated()
  );
  const [isVisible, setIsVisible] = useState<boolean>(() =>
    getAlreadyAnimated()
  );
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (getAlreadyAnimated()) {
      setSkipAnimation(true);
      setIsVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.__dlgHeroTitleAnimated = true;
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, index) => {
        const shouldAnimate = isVisible && !skipAnimation;

        return (
          <span
            key={index}
            className={`block ${
              skipAnimation
                ? "opacity-100"
                : shouldAnimate
                ? "opacity-0 animate-slide-in-left"
                : "opacity-0"
            }`}
            style={{
              animationDelay: shouldAnimate
                ? `${initialDelay + index * staggerDelay}ms`
                : undefined,
            }}
          >
            {line}
          </span>
        );
      })}
    </Tag>
  );
}