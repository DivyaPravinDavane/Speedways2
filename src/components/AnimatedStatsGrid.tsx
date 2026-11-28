"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Car,
  MapPin,
  Building2,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";

type PrimaryMetric = {
  icon: LucideIcon;
  target: number;
  from?: number;
  suffix?: string;
  format?: boolean;
  label: string;
  desc: string;
  progress: number;
  tag: string;
};

const PRIMARY: PrimaryMetric[] = [
  {
    icon: Car,
    target: 1200,
    suffix: "+",
    format: true,
    label: "Verified Vehicles",
    desc: "Sedans, MPVs, buses, tempo travellers and coaches",
    progress: 92,
    tag: "Fleet",
  },
  {
    icon: MapPin,
    target: 185,
    suffix: "+",
    label: "Cities Covered",
    desc: "Tier-1, Tier-2 & Tier-3 reach",
    progress: 84,
    tag: "Reach",
  },
  {
    icon: Building2,
    target: 156,
    suffix: "+",
    label: "Enterprise Accounts",
    desc: "Fortune 500 & MNCs empanelled",
    progress: 88,
    tag: "Clients",
  },
  {
    icon: CalendarCheck,
    target: 2012,
    label: "Established",
    desc: "Over a decade of enterprise mobility trust",
    progress: 100,
    tag: "Legacy",
  },
];

/** Fires once when the element scrolls into view. */
function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/** Animates a number from `from` to `to` with ease-out once `start` is true. Defaults to `to` for SSR/crawlers. */
function useCountUp(to: number, start: boolean, from = 0, duration = 1800) {
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, from, start, duration]);

  return value;
}

function PrimaryCard({ metric, index, inView }: { metric: PrimaryMetric; index: number; inView: boolean }) {
  const Icon = metric.icon;
  const count = useCountUp(metric.target, inView, metric.from ?? 0, 1600 + index * 150);
  const display = metric.format ? count.toLocaleString("en-IN") : String(count);

  return (
    <div
      className="transition-all duration-700 ease-out"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${index * 110}ms`,
      }}
    >
      <div className="group relative h-full overflow-hidden rounded-xl bg-[#2E2134] p-6 border border-[#5A5560]/60 hover-border-flow card-premium-shadow">
        {/* Top yellow rule */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FAED26] via-[#FAED26]/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

        {/* Oversized faded icon for depth */}
        <Icon
          className="pointer-events-none absolute -right-5 -bottom-5 h-28 w-28 text-[#FAED26]/[0.05] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
          strokeWidth={1.5}
        />

        <div className="relative flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FAED26] text-[#2E2134] shadow-[0_4px_14px_rgba(250,237,38,0.28)] transition-transform duration-300 group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </div>
          <span className="border border-[#5A5560] bg-[#46344E]/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#FAED26] rounded">
            {metric.tag}
          </span>
        </div>

        <div className="relative mt-6">
          <div className="font-display flex items-baseline gap-0.5 text-4xl lg:text-[48px] font-bold tracking-tight text-[#F5F2F5] tabular-nums leading-none">
            <span>{display}</span>
            {metric.suffix && <span className="text-[#FAED26]">{metric.suffix}</span>}
          </div>
          <div className="mt-2.5 text-sm font-bold text-[#F5F2F5] tracking-wide">{metric.label}</div>
        </div>
      </div>
    </div>
  );
}

export default function AnimatedStatsGrid() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="py-12 sm:py-16">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl border border-[#5A5560]/60 bg-gradient-to-br from-[#3A2A42] via-[#2E2134] to-[#261A2C] p-6 sm:p-10 lg:p-12 card-premium-shadow">
          {/* Decorative background: subtle grid + ambient purple/yellow glow */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage: "radial-gradient(rgba(250,237,38,0.22) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage: "linear-gradient(to bottom, black, transparent 75%)",
              WebkitMaskImage: "linear-gradient(to bottom, black, transparent 75%)",
            }}
          />
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FAED26]/10 blur-3xl" />

          {/* Header */}
          <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded border border-[#FAED26]/40 bg-[#46344E]/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#FAED26]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FAED26] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FAED26]" />
                </span>
                Speedways At A Glance
              </span>
              <h2 className="font-display mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide text-[#F5F2F5] leading-[1.08]">
                Enterprise-Grade Mobility Solutions Built for{" "}
                <span className="text-[#FAED26]">
                  Every Industry
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#9D8D8F] leading-relaxed lg:text-right">
              One unified contract covers your entire footprint, from headquarters to regional manufacturing clusters.
            </p>
          </div>

          {/* Primary metrics */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {PRIMARY.map((m, i) => (
              <PrimaryCard key={m.label} metric={m} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
