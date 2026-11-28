"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  MapPin,
  Cpu,
  Leaf,
  Award,
  Car,
  Navigation,
} from "lucide-react";

interface Milestone {
  year: string;
  phase: string;
  title: string;
  shortDesc: string;
  metric: string;
  icon: React.ElementType;
  active?: boolean;
}

const MILESTONES: Milestone[] = [
  {
    year: "2012",
    phase: "Phase 01 • Origin",
    title: "Mumbai Launch",
    shortDesc: "15 executive sedans deployed with SLA-backed corporate travel.",
    metric: "15 Fleet Depth",
    icon: Building2,
  },
  {
    year: "2015",
    phase: "Phase 02 • Expansion",
    title: "Metro Hubs",
    shortDesc: "Direct branches in Delhi NCR, Bengaluru, Hyderabad & Chennai.",
    metric: "300+ Dedicated Fleet",
    icon: MapPin,
  },
  {
    year: "2018",
    phase: "Phase 03 • Tech Stack",
    title: "AIS-140 Telemetry",
    shortDesc: "Digital duty slips, real-time GPS tracking & 24×7 Command Centre.",
    metric: "100% Digital Trips",
    icon: Cpu,
  },
  {
    year: "2021",
    phase: "Phase 04 • ESG Rollout",
    title: "Green EV Fleets",
    shortDesc: "Corporate EV mobility launched for Scope 1 & 2 decarbonization.",
    metric: "Zero-Emission Pilot",
    icon: Leaf,
  },
  {
    year: "2026",
    phase: "Present • National Scale",
    title: "Pan-India Grid",
    shortDesc: "1,200+ fleet across 185+ cities serving 156+ Fortune clients.",
    metric: "185+ Cities • 156+ Clients",
    icon: Award,
    active: true,
  },
];

export default function EvolutionRoadmap() {
  const [activeIdx, setActiveIdx] = useState<number>(4);

  return (
    <div className="w-full">
      {/* Header with minimal context */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest mb-3">
          <Navigation className="w-3.5 h-3.5" />
          The Speedways Journey
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] tracking-wide">
          The Evolution of Speedways
        </h2>
        <p className="text-[#9D8D8F] text-xs sm:text-sm mt-2">
          From 15 sedans in Mumbai to a 1,200+ fleet network spanning 185+ cities.
        </p>
      </div>

      {/* DESKTOP ROADMAP (md and above) */}
      <div className="hidden md:block relative py-8 px-2">
        {/* Animated Highway Track Ribbon */}
        <div className="relative mb-8">
          {/* Road Asphalt Bed */}
          <div className="h-10 bg-[#221728] rounded-full shadow-inner relative overflow-hidden flex items-center px-4 border border-[#5A5560]">
            {/* Animated Highway Center Lane Dashes */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between gap-3 overflow-hidden opacity-85">
              {[...Array(32)].map((_, i) => (
                <motion.div
                  key={i}
                  className="h-1 w-6 bg-[#FAED26] rounded-full shrink-0"
                  animate={{ x: [-24, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.2,
                    ease: "linear",
                  }}
                />
              ))}
            </div>

            {/* Glowing Progress Highway Layer */}
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#FAED26]/15 to-[#FAED26]/35 rounded-full transition-all duration-500 pointer-events-none"
              style={{
                width: `${((activeIdx + 1) / MILESTONES.length) * 100}%`,
              }}
            />

            {/* Active Moving Vehicle Indicator */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 z-20"
              animate={{
                left: `calc(${((activeIdx + 0.5) / MILESTONES.length) * 100}% - 22px)`,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <div className="w-11 h-7 rounded-md bg-[#FAED26] text-[#2E2134] flex items-center justify-center shadow-[0_0_18px_rgba(250,237,38,0.65)] border border-white/40">
                <Car className="w-4 h-4" />
              </div>
            </motion.div>
          </div>

          {/* Road Checkpoint Nodes */}
          <div className="grid grid-cols-5 gap-4 mt-4 relative z-10">
            {MILESTONES.map((m, idx) => {
              const isSelected = activeIdx === idx;
              const isCurrent = m.active;
              const Icon = m.icon;

              return (
                <button
                  key={m.year}
                  onClick={() => setActiveIdx(idx)}
                  className="flex flex-col items-center group cursor-pointer text-left focus:outline-hidden"
                >
                  {/* Waypoint Pin */}
                  <motion.div
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className={`relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? "bg-[#FAED26] text-[#2E2134] ring-4 ring-[#FAED26]/25 shadow-[0_0_20px_rgba(250,237,38,0.4)]"
                        : "bg-[#2E2134] text-[#9D8D8F] border border-[#5A5560] group-hover:border-[#FAED26] group-hover:text-[#FAED26]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {isCurrent && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FAED26] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FAED26]"></span>
                      </span>
                    )}
                  </motion.div>

                  {/* Year Tag */}
                  <span
                    className={`mt-2 font-display text-base font-bold tracking-wider transition-colors ${
                      isSelected
                        ? "text-[#FAED26]"
                        : "text-[#F5F2F5] group-hover:text-[#FAED26]"
                    }`}
                  >
                    {m.year}
                  </span>
                  <span className="text-[10px] font-semibold text-[#9D8D8F] tracking-tight">
                    {m.phase.split("•")[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Milestone Detail Cards Grid */}
        <div className="grid grid-cols-5 gap-4 mt-6">
          {MILESTONES.map((m, idx) => {
            const isSelected = activeIdx === idx;
            return (
              <motion.div
                key={m.year}
                onClick={() => setActiveIdx(idx)}
                whileHover={{ y: -3 }}
                className={`p-4 rounded-xl transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#2E2134] border-[#FAED26] shadow-[0_12px_30px_-8px_rgba(250,237,38,0.2)]"
                    : "bg-[#392A40]/80 border-[#5A5560]/60 hover:border-[#FAED26]/60 hover:bg-[#2E2134]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FAED26]">
                      {m.year}
                    </span>
                    {isSelected && (
                      <span className="text-[9px] font-black uppercase text-[#2E2134] bg-[#FAED26] px-1.5 py-0.5 rounded">
                        Selected
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold uppercase text-[#F5F2F5] leading-snug tracking-wide">
                    {m.title}
                  </h3>
                  <p className="text-[11px] text-[#9D8D8F] mt-1.5 leading-relaxed">
                    {m.shortDesc}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#5A5560]/40">
                  <span className="text-[10px] font-bold text-[#F5F2F5] bg-[#46344E] border border-[#5A5560] px-2 py-0.5 rounded inline-block">
                    {m.metric}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* MOBILE & TABLET ROADMAP (under md) */}
      <div className="block md:hidden relative pl-6 pr-2 py-4">
        {/* Vertical Asphalt Road Strip */}
        <div className="absolute left-2 top-2 bottom-2 w-3 bg-[#221728] border border-[#5A5560] rounded-full overflow-hidden flex flex-col items-center py-2">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="w-0.5 h-3 bg-[#FAED26] rounded-full my-1 shrink-0"
              animate={{ y: [-10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          ))}
        </div>

        <div className="space-y-4">
          {MILESTONES.map((m, idx) => {
            const isSelected = activeIdx === idx;
            const Icon = m.icon;

            return (
              <motion.div
                key={m.year}
                onClick={() => setActiveIdx(idx)}
                whileTap={{ scale: 0.98 }}
                className={`ml-4 p-4 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#2E2134] border-[#FAED26] shadow-md"
                    : "bg-[#392A40] border-[#5A5560]/60"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "bg-[#FAED26] text-[#2E2134]"
                        : "bg-[#46344E] text-[#FAED26]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-[#F5F2F5]">
                        {m.year}
                      </span>
                      <span className="text-[10px] font-bold text-[#FAED26]">
                        {m.phase}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-[#F5F2F5]">
                      {m.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-[#9D8D8F] leading-relaxed ml-11">
                  {m.shortDesc}
                </p>

                <div className="mt-2.5 ml-11">
                  <span className="text-[10px] font-bold text-[#F5F2F5] bg-[#46344E] border border-[#5A5560] px-2 py-0.5 rounded">
                    {m.metric}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
