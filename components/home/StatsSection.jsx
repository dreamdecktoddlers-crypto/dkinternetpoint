"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Users, ThumbsUp, BadgeCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";

const iconMap = {
  Award,
  Users,
  ThumbsUp,
  BadgeCheck,
};

function CountUpValue({ value, animate }) {
  const match = value.match(/^([\d,]+)(.*)$/);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ""), 10) : 0;
  const suffix = match ? match[2] : "";
  const [displayNum, setDisplayNum] = useState(0);

  useEffect(() => {
    if (!animate || !targetNum) return;

    let frameId;
    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * targetNum));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [animate, targetNum]);

  if (!match) return <span>{value}</span>;
  const formatted = animate ? displayNum.toLocaleString("en-IN") : "0";
  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#EFF6FF] border-y border-[#DCE6F2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#C1C7D2]">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#835500]">
              TRUST &amp; EXPERIENCE
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0052CC]">
              Proven local service backed by years of everyday reliability.
            </h2>
          </div>
          <p className="font-sans text-sm text-[#475569] max-w-sm">
            Consistent accuracy across government portals, travel bookings, and
            high-volume document printing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 items-stretch">
          {siteConfig.stats.map((stat) => {
            const Icon = iconMap[stat.icon] || BadgeCheck;
            return (
              <article
                key={stat.label}
                className="bg-white border border-[#DCE6F2] rounded-sm p-8 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                    {stat.label}
                  </span>
                  <Icon className="w-5 h-5 text-[#0052CC]" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-heading text-3xl lg:text-4xl font-bold text-[#0052CC] tabular-nums">
                    <CountUpValue value={stat.value} animate={hasAnimated} />
                  </span>
                  <span className="font-sans text-sm text-[#475569]">
                    {stat.description}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
