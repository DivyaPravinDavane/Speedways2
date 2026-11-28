"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientLogosMarquee from "@/components/ClientLogosMarquee";
import { AnimatedNumber } from "@/components/AnimatedCounter";
import {
  ShieldCheck,
  CheckCircle2,
  Quote,
  Radio,
} from "lucide-react";

export default function CustomersPage() {
  const [activeTab, setActiveTab] = useState<"all" | "it" | "pharma" | "banking" | "mfg">("all");

  const clientList = [
    {
      name: "Tata Steel",
      logo: "/logos/tata-steel.svg",
      sector: "Heavy Industries & Manufacturing",
      category: "mfg",
      scope: "Pan-India Executive & Plant Commute",
      stat: "1,400+ Daily Shifts",
      quote: "Speedways has delivered unflinching punctuality and stringent safety compliance across our manufacturing and corporate operations.",
      author: "VP Administration & Logistics",
    },
    {
      name: "Volvo Group",
      logo: "/logos/volvo.svg",
      sector: "Automotive & Engineering",
      category: "mfg",
      scope: "CXO Mobility & Tech Center Commute",
      stat: "99.8% On-Time SLA",
      quote: "The digital platform telemetry and verified chauffeurs align perfectly with our global safety ethos.",
      author: "Head of Facility Services",
    },
    {
      name: "Aditya Birla Group",
      logo: "/logos/aditya-birla.png",
      sector: "Conglomerate & Metals",
      category: "mfg",
      scope: "Spot Rental & Corporate Outstation",
      stat: "185+ Cities Reach",
      quote: "Consistently seamless airport zero-wait transfers and spot reservations across tier-1 and tier-2 business hubs.",
      author: "Chief Procurement Officer",
    },
    {
      name: "DBS Bank",
      logo: "/logos/dbs.svg",
      sector: "Banking & Financial Services",
      category: "banking",
      scope: "VIP Delegations & Shift Logistics",
      stat: "99.8% SLA Adherence",
      quote: "White-glove chauffeur etiquette and rigorous geofenced digital billing have streamlined our audit trails completely.",
      author: "Executive Director - Corporate Services",
    },
    {
      name: "Merck Group",
      logo: "/logos/merck.svg",
      sector: "Pharmaceuticals & Healthcare",
      category: "pharma",
      scope: "24×7 Research Lab Workforce Commute",
      stat: "Women Safe Commute Protocol",
      quote: "Speedways provides real-time SOS tracking and verified security escorts for our late-night laboratory shifts.",
      author: "Director - Workplace Safety",
    },
    {
      name: "ATPI",
      logo: "/logos/atpi.svg",
      sector: "Global Travel Management (TMC)",
      category: "it",
      scope: "International Delegations & Enterprise Travel",
      stat: "24×7 Rapid Dispatch",
      quote: "Flawless ground transport execution, transparent billing, and exceptional 24×7 command centre coordination.",
      author: "Head of Corporate Mobility Alliances",
    },
    {
      name: "Newspace India",
      logo: "/logos/newspace.svg",
      sector: "Space & Aerospace Technology",
      category: "it",
      scope: "Executive Chauffeur & VIP Transit",
      stat: "99.8% On-Time SLA",
      quote: "Speedways delivers complete reliability with continuous telemetry, sanitized executive vehicles, and dedicated SPOC support.",
      author: "Enterprise Administration Lead",
    },
    {
      name: "DABICO Airport",
      logo: "/logos/dabico-airport.svg",
      sector: "Aviation & Airport Infrastructure",
      category: "mfg",
      scope: "Airport Transfers & Executive Mobility",
      stat: "Zero Wait Time",
      quote: "Live flight tracking and curbside meet-and-greet ensure seamless airport arrivals across all major terminals in India.",
      author: "Operations & Logistics Manager",
    },
    {
      name: "Kimberly-Clark",
      logo: "/logos/kimberly.svg",
      sector: "Global Consumer & Healthcare",
      category: "pharma",
      scope: "Corporate Commute & Chauffeur Services",
      stat: "100% Audit Compliance",
      quote: "Punctual dispatches, rigorous vehicle maintenance, and transparent monthly consolidated billing have exceeded our expectations.",
      author: "Corporate Procurement Lead",
    },
    {
      name: "BCD Travel",
      logo: "/logos/bcd-travel.svg",
      sector: "Global Travel Management (TMC)",
      category: "it",
      scope: "Enterprise Corporate Travel Fulfillment",
      stat: "Direct GDS & Portal Sync",
      quote: "Speedways is our trusted pan-India ground transportation partner for international corporate accounts.",
      author: "Senior Manager - Vendor Alliances",
    },
    {
      name: "CMS Info Systems",
      logo: "/logos/cms-info.png",
      sector: "Cash Management & Financial Tech",
      category: "banking",
      scope: "Dedicated Multi-City Operations",
      stat: "12 Cities Deployed",
      quote: "High-reliability vehicle turnaround and robust preventive maintenance schedules.",
      author: "Head of Supply Chain",
    },
    {
      name: "Mu Sigma",
      logo: "/logos/mu-sigma.webp",
      sector: "Decision Sciences & Big Data",
      category: "it",
      scope: "Campus Commute & Tech Delegations",
      stat: "2,500+ Daily Trips",
      quote: "Automated roster clustering cut our peak commute times by 22% while providing employees complete GPS visibility.",
      author: "VP Infrastructure & Operations",
    },
    {
      name: "LUX INDUSTRY",
      logo: "/logos/lux-industry.svg",
      sector: "Textile & Consumer Goods",
      category: "mfg",
      scope: "Corporate Spot & Factory Logistics",
      stat: "10+ Years Partnership",
      quote: "Decade-long trust built on transparent billing, well-maintained fleets, and exemplary chauffeur courtesy.",
      author: "General Manager - Administration",
    },
    {
      name: "Quona Capital",
      logo: "/logos/quona.svg",
      sector: "Fintech Venture Capital & Advisory",
      category: "banking",
      scope: "VIP Board Meetings & Investor Delegations",
      stat: "Strict Dispatch SLA",
      quote: "Reliable airport transfers, immaculate vehicle standards, and seamless mobility coordination for our investment leadership.",
      author: "Executive Operations Desk",
    },
  ];

  const filteredClients =
    activeTab === "all"
      ? clientList
      : clientList.filter((item) => item.category === activeTab);

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* 1. Breadcrumbs */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Customers & Enterprise Trust" }]} />
      </div>

      {/* 2. Hero Header */}
      <section className="relative py-16 sm:py-24 bg-[#46344E] overflow-hidden border-b border-[#5A5560]/50">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Trusted by Fortune 500 Corporates Since 2012
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
              Powering Mission-Critical Mobility for{" "}
              <span className="text-[#FAED26]">India’s Industry Leaders</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
              From global technology enterprises and manufacturing leaders to leading financial institutions, 156+ Fortune &amp; Enterprise clients rely on Speedways for safe, compliant, and professionally managed corporate mobility.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all cursor-pointer"
              >
                Request Corporate References
              </Link>
              <Link
                href="/network-safety"
                className="px-6 py-3.5 rounded-lg bg-[#2E2134]/75 hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-bold text-sm border border-[#FAED26]/55 transition-all"
              >
                View 185+ Cities Hubs
              </Link>
            </div>
          </div>

          {/* Visual Showcase: Corporate Fleet Lineup & Pan-India Presence */}
          <div className="mt-12 max-w-5xl mx-auto relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134]">
              <Image
                src="/images/vip-fleet-lineup.jpg"
                alt="Speedways Corporate Fleet Lineup outside Convention Centre"
                width={1200}
                height={550}
                className="w-full h-[300px] sm:h-[400px] md:h-[460px] object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-[#F5F2F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="bg-[#2E2134]/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#FAED26]/35">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FAED26] block">
                    Pan-India Enterprise Deployment
                  </span>
                  <span className="text-sm font-semibold text-[#F5F2F5]">
                    Premium Sedans, MUVs &amp; Coaches Serving Fortune 500 Enterprises
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-2 rounded-lg bg-[#FAED26] text-[#2E2134] font-bold text-xs shadow-md">
                    100% Background-Verified Chauffeurs
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Top Badge */}
            <div className="hidden sm:flex absolute -top-4 -right-4 bg-[#2E2134]/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-2xl border border-[#FAED26]/45 items-center gap-2.5">
              <div className="w-10 h-8 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-black text-xs">
                156+
              </div>
              <div className="text-left">
                <div className="text-xs font-black text-[#F5F2F5]">Fortune &amp; Enterprise Clients</div>
                <div className="text-[10px] text-[#9D8D8F]">Documented SLA Adherence Track Record</div>
              </div>
            </div>
          </div>

          {/* Key Metric Highlights */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 card-premium-shadow hover-border-flow text-center transition-all duration-300">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#F5F2F5]">
                <AnimatedNumber value={185} suffix="+" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#FAED26] uppercase tracking-wider mt-1.5">
                Cities Covered
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Tier 1, 2 &amp; 3 Metros</p>
            </div>

            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 card-premium-shadow hover-border-flow text-center transition-all duration-300">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#FAED26]">
                <AnimatedNumber value={99.4} decimals={1} suffix="%" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#F5F2F5] uppercase tracking-wider mt-1.5">
                On-Time SLA
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Guaranteed Lead Times</p>
            </div>

            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 card-premium-shadow hover-border-flow text-center transition-all duration-300">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#F5F2F5]">
                <AnimatedNumber value={1200} format suffix="+" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#FAED26] uppercase tracking-wider mt-1.5">
                Verified Vehicles
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Sedans, MPVs, buses, tempo travellers and coaches</p>
            </div>

            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 card-premium-shadow hover-border-flow text-center transition-all duration-300">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#FAED26]">
                <AnimatedNumber value={100} suffix="%" duration={1400} />
              </div>
              <div className="text-xs font-bold text-[#F5F2F5] uppercase tracking-wider mt-1.5">
                Safety Governance
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Women Safe Commute &amp; SOS Protocol</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Continuous Client Logo Marquee */}
      <section className="py-12 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FAED26]">
            Enterprise Client Portfolio
          </span>
        </div>
        <ClientLogosMarquee fadeColor="from-[#2E2134]" />
      </section>

      {/* 4. Filterable Client Cards & Stories */}
      <section className="py-16 sm:py-24 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#5A5560]/60">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                Client Case Studies &amp; Endorsements
              </h2>
              <p className="text-[#9D8D8F] text-sm mt-1">
                Real operational feedback from corporate procurement, facilities, and administration leaders.
              </p>
            </div>

            {/* Sector Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#2E2134] border border-[#5A5560]/60 rounded-xl">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "all"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-xs"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                All Sectors
              </button>
              <button
                onClick={() => setActiveTab("mfg")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "mfg"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-xs"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                Manufacturing
              </button>
              <button
                onClick={() => setActiveTab("it")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "it"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-xs"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                IT &amp; Tech
              </button>
              <button
                onClick={() => setActiveTab("banking")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "banking"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-xs"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                BFSI
              </button>
              <button
                onClick={() => setActiveTab("pharma")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "pharma"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-xs"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                Healthcare
              </button>
            </div>
          </div>

          {/* Client Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map((client, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#2E2134] border border-[#5A5560]/60 card-premium-shadow hover-border-flow flex flex-col justify-between group transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="h-14 px-3.5 rounded-lg bg-[#F5F2F5] border border-[#5A5560] flex items-center justify-center max-w-[180px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="max-h-10 max-w-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[#2E2134] bg-[#FAED26] px-2.5 py-1 rounded text-right">
                      {client.stat}
                    </span>
                  </div>

                  <div className="text-[11px] font-bold text-[#9B786F] uppercase tracking-wider mb-1">
                    {client.sector}
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-3 tracking-wide group-hover:text-[#FAED26] transition-colors">
                    {client.name}
                  </h3>

                  <div className="relative p-4 rounded-xl bg-[#392A40] border border-[#5A5560]/50 mb-4 text-xs text-[#F5F2F5]/90 italic leading-relaxed">
                    <Quote className="w-4 h-4 text-[#FAED26]/60 mb-1" />
                    &ldquo;{client.quote}&rdquo;
                  </div>
                </div>

                <div className="pt-3 border-t border-[#5A5560]/40 flex items-center justify-between text-xs">
                  <span className="text-[#9D8D8F] font-medium">{client.author}</span>
                  <span className="text-[11px] font-bold text-[#FAED26] flex items-center gap-1">
                    Verified SLA <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Enterprise SLA Governance Banner */}
      <section className="py-16 bg-[#2E2134] text-[#F5F2F5] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FAED26] block mb-2">
                Contractual SLA Guarantee
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-wide leading-[1.08] text-[#F5F2F5]">
                Zero Excuses. Zero Paper. 100% Audit-Ready Compliance.
              </h2>
              <p className="mt-3 text-sm text-[#9D8D8F] leading-relaxed">
                Every corporate agreement includes strict service-level agreements (SLAs), digital duty slip verification (e-DTR), and a dedicated Single Point of Contact (SPOC) backed by our 24×7 Mumbai Operations Control Room.
              </p>

              <div className="mt-6 space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs text-[#F5F2F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>Guaranteed 4-hour local lead time in all metro hubs</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#F5F2F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>ISO 9001 (Quality), ISO 27001 (Data Security) &amp; ISO 45001 Aligned Governance</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#F5F2F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>Standardized corporate tariff cards with zero hidden surge pricing</span>
                </div>
              </div>
            </div>

            <div className="bg-[#392A40] border border-[#FAED26]/35 rounded-2xl overflow-hidden shadow-2xl group flex flex-col justify-between">
              <div className="relative h-48 sm:h-56 w-full bg-[#221728]">
                <Image
                  src="/images/command-center.jpg"
                  alt="24x7 Operations Command Centre Telemetry Desk"
                  fill
                  className="object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#392A40] via-[#46344E]/40 to-transparent" />
                <div className="absolute top-3 left-3 bg-[#2E2134]/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#FAED26]/40 text-xs font-bold text-[#F5F2F5] flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-[#FAED26] animate-pulse" />
                  <span>24×7 Mumbai Operations Control Room</span>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-mono text-[#FAED26] font-bold">LIVE TELEMETRY DESK</span>
                  <div className="text-xs text-[#F5F2F5] font-medium">99.4% Documented On-Time Dispatch SLA</div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide">
                  Schedule an Enterprise Account Consultation
                </h3>
                <p className="text-xs text-[#9D8D8F] mb-6 leading-relaxed">
                  Schedule an exploratory review with our enterprise mobility architects to evaluate tariff structures, roster automation, and pilot fleet trial runs.
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="px-6 py-3 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs tracking-wider uppercase text-center transition-all cursor-pointer shadow-[0_6px_20px_rgba(250,237,38,0.28)]"
                  >
                    Request Consultation &amp; Demo
                  </Link>
                  <Link
                    href="/services"
                    className="px-6 py-3 rounded-lg bg-[#2E2134] hover:bg-[#46344E] text-[#F5F2F5] font-bold text-xs tracking-wider uppercase text-center border border-[#FAED26]/45 transition-all"
                  >
                    View All Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
