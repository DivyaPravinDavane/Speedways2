"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PillarItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const PILLARS: PillarItem[] = [
  {
    id: "vision",
    tag: "OUR VISION",
    title: "A Legacy of Excellence in Every Journey.",
    description:
      "To be recognised as a distinguished name in the mobility industry, setting benchmarks in service excellence, trust, and sophistication. We aspire to shape a future where every journey represents the finest standards of comfort, reliability, and seamless mobility.",
    image: "/images/vision.jpg",
    alt: "Speedways Vision - Executive Mercedes sedan cruising modern corporate district",
  },
  {
    id: "mission",
    tag: "OUR MISSION",
    title: "Excellence, Delivered with Purpose.",
    description:
      "To create exceptional mobility experiences through meticulously managed transportation solutions, professional service, and an uncompromising focus on quality. We endeavour to anticipate the needs of our clients, exceed their expectations, and make every journey effortless through precision, care, and consistency.",
    image: "/images/mission.jpg",
    alt: "Speedways Mission - Professional chauffeur in black-tie hospitality welcoming VIP guest",
  },
  {
    id: "promise",
    tag: "OUR PROMISE",
    title: "A Promise of Trust. A Standard of Distinction.",
    description:
      "Our promise is reflected in every detail of the experience we deliver. From the first interaction to the final destination, we are committed to upholding the highest standards of safety, punctuality, comfort, and professionalism. We believe trust is earned through consistency, and excellence is demonstrated through every service, every interaction, and every journey.",
    image: "/images/promise.jpg",
    alt: "Speedways Promise - Dedicated chauffeur opening door for luxury corporate passenger",
  },
];

export default function VisionMissionPromiseAnimated() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <div className="w-full">
      {/* 3 Pillars Animated Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
      >
        {PILLARS.map((pillar, idx) => {
          return (
            <motion.div
              key={pillar.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative flex flex-col justify-between rounded-xl overflow-hidden bg-[#2E2134] border border-[#5A5560]/60 shadow-[0_18px_40px_-14px_rgba(18,10,24,0.75)] hover:border-[#FAED26]/75 transition-all duration-300 group"
            >
              {/* Upper Portion: Cinematic Photography with Deep Purple Blend */}
              <div className="relative w-full h-[230px] sm:h-[250px] overflow-hidden bg-[#261A2C]">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  className="object-cover cinematic-photo-grade group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={idx === 0}
                />

                {/* Moody purple directional vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/30 pointer-events-none" />

                {/* Top Editorial Tag */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-[#2E2134]/85 backdrop-blur-md border border-[#FAED26]/45 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FAED26]">
                    {pillar.tag}
                  </span>
                </div>
              </div>

              {/* Lower Portion: Editorial Dark Purple Typography */}
              <div className="relative p-6 sm:p-7 flex-1 flex flex-col justify-between bg-[#2E2134]">
                <div>
                  {/* Headline */}
                  <h3 className="font-display text-2xl sm:text-[26px] font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.12] mb-3 group-hover:text-[#FAED26] transition-colors">
                    {pillar.title}
                  </h3>

                  {/* Narrative Copy */}
                  <p className="text-[#9D8D8F] text-xs sm:text-sm leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                {/* Signature Reference Accent Line + Terminal Dot */}
                <div className="mt-6 pt-3 flex items-center gap-2">
                  <div className="h-[2px] flex-1 bg-gradient-to-r from-[#FAED26] via-[#FAED26]/70 to-[#FAED26]/20" />
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-[#FAED26] bg-[#2E2134] shadow-[0_0_8px_rgba(250,237,38,0.8)]" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
