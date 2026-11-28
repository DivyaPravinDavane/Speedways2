"use client";

import React from "react";
import { InfoCard } from "@/components/ui/info-card";

export default function SpeedwaysInfoCards() {
  const cards = [
    {
      image: "/images/airport-chauffeur.jpg",
      title: "Airport Transfer across India",
      description:
        "Automated flight-tracked arrivals, dedicated terminal curbside paging, sanitized Toyota Innova Hycross, and zero wait-time penalties.",
      borderColor: "#FAED26",
      borderBgColor: "#5A5560",
      cardBgColor: "#2E2134",
      textColor: "#F5F2F5",
      hoverTextColor: "#2E2134",
      effectBgColor: "#FAED26",
      shadowColor: "#1E1423",
    },
    {
      image: "/images/vip-fleet-lineup.jpg",
      title: "C-Suite Board Summits",
      description:
        "Flagship Mercedes-Benz E-Class, BMW 5 Series & Audi fleet for visiting board directors, international delegations, and MICE summits.",
      borderColor: "#FAED26",
      borderBgColor: "#5A5560",
      cardBgColor: "#2E2134",
      textColor: "#F5F2F5",
      hoverTextColor: "#2E2134",
      effectBgColor: "#FAED26",
      shadowColor: "#1E1423",
    },
    {
      image: "/images/ev-fleet.jpg",
      title: "Campus EV Green Fleet",
      description:
        "Zero-emission electric mobility with Tata Tigor and Nexon EV fleet deployments, fast-charging integration, and auditable ESG CO2 reports.",
      borderColor: "#FAED26",
      borderBgColor: "#5A5560",
      cardBgColor: "#2E2134",
      textColor: "#F5F2F5",
      hoverTextColor: "#2E2134",
      effectBgColor: "#FAED26",
      shadowColor: "#1E1423",
    },
  ];

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded">
            Dynamic Interactive Spotlights
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
            Flagship Enterprise Mobility Highlights
          </h3>
          <p className="text-[#9D8D8F] text-xs sm:text-sm mt-2">
            Hover over the interactive cards below to experience rotating gradient borders, dynamic cursor tracking, and instant service deep-dives.
          </p>
        </div>

        {/* InfoCard Interactive Showcase Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="transition-transform duration-300 hover:scale-102">
              <InfoCard
                image={card.image}
                title={card.title}
                description={card.description}
                borderColor={card.borderColor}
                borderBgColor={card.borderBgColor}
                cardBgColor={card.cardBgColor}
                textColor={card.textColor}
                hoverTextColor={card.hoverTextColor}
                effectBgColor={card.effectBgColor}
                shadowColor={card.shadowColor}
                width={360}
                height={370}
                contentPadding="12px 16px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
