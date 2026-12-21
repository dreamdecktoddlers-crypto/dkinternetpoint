"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function GsapReveal({
  children,
  variant = "fade-up",
  stagger = 0,
  delay = 0,
  className = "",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const targets = stagger > 0 ? el.children : el;

      const fromVars = {
        opacity: 0,
        ...(variant === "fade-up" && { y: 24 }),
        ...(variant === "fade-left" && { x: -28 }),
        ...(variant === "fade-right" && { x: 28 }),
        ...(variant === "scale-up" && { scale: 0.96, y: 16 }),
        ...(variant === "clip-reveal" && {
          clipPath: "inset(0 0 100% 0)",
          opacity: 1,
        }),
      };

      const toVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        ...(variant === "clip-reveal" && { clipPath: "inset(0 0 0% 0)" }),
        duration: 0.65,
        delay,
        ease: "power3.out",
        ...(stagger > 0 && { stagger }),
        clearProps: "transform,clipPath",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      };

      gsap.fromTo(targets, fromVars, toVars);
    }, ref);

    return () => ctx.revert();
  }, [variant, stagger, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
