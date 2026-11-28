"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import IndiaNetworkMap from "@/components/IndiaNetworkMap";
import {
  MapPin,
  ShieldCheck,
  Radio,
  MonitorCheck,
  UserCheck,
  Headphones,
  AlertTriangle,
  Globe,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Building,
  Award,
  Search,
  Check,
  Download,
} from "lucide-react";
import {
  COMMAND_CENTRE_PILLARS,
} from "@/data/speedwaysData";

export default function NetworkSafetyPage() {
  const [citySearchQuery, setCitySearchQuery] = useState<string>("");
  const [activeIsoTab, setActiveIsoTab] = useState<number>(0);

  const networkCities = [
    "Mumbai", "Delhi NCR", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Pune",
    "Ahmedabad", "Jaipur", "Chandigarh", "Lucknow", "Kochi", "Indore", "Coimbatore",
    "Vadodara", "Bhubaneswar", "Visakhapatnam", "Nagpur", "Surat", "Patna", "Guwahati",
    "Bhopal", "Ludhiana", "Agra", "Varanasi", "Mysuru", "Nashik", "Rajkot", "Dehradun",
    "Ranchi", "Thiruvananthapuram", "Mangaluru", "Jamshedpur", "Vijayawada", "Aurangabad"
  ];

  const filteredCities = networkCities.filter((c) =>
    c.toLowerCase().includes(citySearchQuery.toLowerCase())
  );

  const isoStandards = [
    {
      code: "ISO 9001",
      name: "Quality Management Systems",
      desc: "Standardized SLA workflows, preventive fleet inspection schedules, and trip dispatch consistency nationwide.",
      scope: "Pan-India Corporate Mobility & Fleet Management Operations",
      certifiedSince: "2016",
    },
    {
      code: "ISO 27001",
      name: "Information Security & Data Protection",
      desc: "Corporate passenger contact information, travel itineraries, and billing data encrypted under AES-256 standards.",
      scope: "Enterprise Cloud Infrastructure & Passenger Personal Data Privacy",
      certifiedSince: "2019",
    },
    {
      code: "ISO 45001",
      name: "Occupational Health & Safety",
      desc: "Continuous driver health checks, fatigue monitoring algorithms, mandatory seatbelt enforcement, and emergency SOS response.",
      scope: "Chauffeur Working Hours, Fleet Roadworthiness & Safety Operations",
      certifiedSince: "2018",
    },
    {
      code: "ISO 14001",
      name: "Environmental Management Systems",
      desc: "Carbon footprint auditing, route clustering to cut dead-kms, and accelerated transition to EV corporate commute fleets.",
      scope: "Fleet Carbon Abatement, Electric Vehicle Deployments & ESG Reporting",
      certifiedSince: "2021",
    },
    {
      code: "ISO 22301",
      name: "Business Continuity Management",
      desc: "Dual command center redundancy, backup telecommunications, and fail-safe corporate transport continuity during regional disruptions.",
      scope: "24×7 Operations Command Resilience & Emergency Escalation Protocol",
      certifiedSince: "2020",
    },
  ];

  const escalationMatrix = [
    { tier: "Level 1: Immediate", eta: "0 - 15 Mins", owner: "24×7 Command Centre Desk", phone: "9820630817", action: "Live route re-routing, vehicle replacement dispatch, flight delay update" },
    { tier: "Level 2: City Supervisor", eta: "Within 30 Mins", owner: "City Regional Operations Lead", phone: "Direct SPOC", action: "Chauffeur escalation, airport curbside intervention, local traffic mitigation" },
    { tier: "Level 3: Strategic Account Head", eta: "Within 60 Mins", owner: "Dedicated Corporate Account SPOC", phone: "Dedicated Lead", action: "SLA compliance audit, contractual billing adjustment, VIP protocol resolution" },
    { tier: "Level 4: Executive Leadership", eta: "Within 2 Hours", owner: "Managing Director & Head of Operations", phone: "Executive Office", action: "Enterprise review, systemic SOP refinement, senior management reporting" },
  ];

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Network, Command Centre & Safety" }]} />
      </div>

      {/* Header Banner with High-Tech Command Centre Visual */}
      <section className="py-14 md:py-20 border-b border-[#FAED26]/25 bg-[#46344E] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                  <Globe className="w-3.5 h-3.5 text-[#FAED26]" />
                  Pan-India Reach &amp; Unified Governance
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#392A40] text-[#F5F2F5] border border-[#5A5560] text-xs font-semibold">
                  <Radio className="w-3 h-3 text-[#FAED26] animate-pulse" />
                  Live 24×7 Command Centre Active
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
                185+ City Network, 24×7 Command Centre &amp;{" "}
                <span className="text-[#FAED26]">ISO Safety</span>
              </h1>

              <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
                Consolidate single or multi-city corporate accounts under 6 direct metro hubs (Mumbai, Bengaluru, Hyderabad, Chennai, Delhi NCR, Pune), 185+ managed partner cities, continuous live telemetry, and ISO-aligned quality standards.
              </p>

              {/* Quick Live Telemetry Chips */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#F5F2F5]">
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <MapPin className="w-4 h-4 text-[#FAED26]" />
                  <span>185+ Managed Cities</span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <Building className="w-4 h-4 text-[#FAED26]" />
                  <span>6 Direct Metro Hubs</span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <ShieldCheck className="w-4 h-4 text-[#FAED26]" />
                  <span>5 ISO Standards Compliant</span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <Radio className="w-4 h-4 text-[#FAED26] animate-pulse" />
                  <span>24×7 Centralized Ops</span>
                </div>
              </div>
            </div>

            {/* Right Showcase: 24x7 Operations Command Centre */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134]">
                <Image
                  src="/images/command-center.jpg"
                  alt="Speedways 24x7 Operations Command Centre and Live Telemetry Desk in Mumbai"
                  width={720}
                  height={480}
                  className="w-full h-[320px] sm:h-[380px] object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-[#F5F2F5] text-xs flex items-center justify-between gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-[#2E2134]/85 backdrop-blur-md border border-[#FAED26]/35 font-semibold">
                    Mumbai Operations Command Centre
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#FAED26] text-[#2E2134] font-mono font-extrabold text-[11px] shadow-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2E2134] animate-pulse"></span>
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Floating Telemetry Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-5 bg-[#2E2134]/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-2xl border border-[#FAED26]/45 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center shrink-0">
                  <Radio className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F5F2F5]">Live AIS-140 GPS Tracking</div>
                  <div className="text-[10px] text-[#9D8D8F]">Continuous 24×7 Network Oversight</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive India Network & 6 Metro Hubs */}
      <section className="py-14 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <IndiaNetworkMap />
        </div>
      </section>

      {/* Searchable 185+ Cities Directory Drawer */}
      <section className="py-12 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2E2134] p-6 sm:p-8 rounded-2xl border border-[#5A5560]/60 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-2.5 py-1 rounded inline-block">
                  National Footprint
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2F5] mt-2 tracking-wide">
                  185+ Managed Cities Directory
                </h3>
                <p className="text-xs text-[#9D8D8F]">
                  Type any city to verify immediate corporate mobility support and partner network dispatch.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#FAED26] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={citySearchQuery}
                  onChange={(e) => setCitySearchQuery(e.target.value)}
                  placeholder="Search city (e.g. Pune, Jaipur)..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-[#5A5560] bg-[#261A2C] text-xs font-medium text-[#F5F2F5] placeholder-[#9D8D8F]/70 focus:outline-none focus:border-[#FAED26]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
              {filteredCities.map((city, cIdx) => (
                <span
                  key={cIdx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#392A40] hover:bg-[#46344E] text-[#F5F2F5] hover:text-[#FAED26] border border-[#5A5560]/70 hover:border-[#FAED26]/60 text-xs font-semibold transition-colors"
                >
                  <MapPin className="w-3 h-3 text-[#FAED26]" />
                  <span>{city}</span>
                </span>
              ))}
              {filteredCities.length === 0 && (
                <div className="text-xs text-[#9D8D8F] py-4 w-full text-center">
                  No cities matching &ldquo;{citySearchQuery}&rdquo;. Speedways operates in 185+ cities nationwide — contact operations desk for custom dispatch.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 24×7 Command Centre: The 6 Operational Control Pillars */}
      <section className="py-20 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Centralised Operational Nerve Centre
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              The 6 Pillars of the 24×7 Command Centre
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Based at Mumbai Head Office, our command center provides round-the-clock telemetry, driver monitoring, and escalation control across all 185+ cities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMAND_CENTRE_PILLARS.map((p, idx) => {
              const icons = [MonitorCheck, UserCheck, Radio, Headphones, AlertTriangle, Globe];
              const IconComp = icons[idx];
              return (
                <div
                  key={idx}
                  className="bg-[#2E2134] p-7 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center mb-4 shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#5A5560]/40 text-[11px] font-bold text-[#FAED26] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Continuous 24×7 Telemetry</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Tier ISO Certification & Auditable Standards */}
      <section className="py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Enterprise Compliance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              5 ISO Certifications for Corporate Peace of Mind
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Every operation from chauffeur hiring to GPS encryption is externally audited against international standards.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ISO Selector Pills */}
            <div className="lg:col-span-4 space-y-2.5">
              {isoStandards.map((std, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIsoTab(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    activeIsoTab === idx
                      ? "bg-[#FAED26] border-[#FAED26] shadow-[0_10px_28px_rgba(250,237,38,0.25)] text-[#2E2134]"
                      : "bg-[#392A40] hover:bg-[#46344E] border-[#5A5560]/60 text-[#F5F2F5]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono font-black text-sm ${activeIsoTab === idx ? "text-[#2E2134]" : "text-[#FAED26]"}`}>
                      {std.code}
                    </span>
                    <span className={`text-[10px] font-semibold ${activeIsoTab === idx ? "text-[#2E2134]/80" : "text-[#9D8D8F]"}`}>
                      Since {std.certifiedSince}
                    </span>
                  </div>
                  <div className={`text-xs font-bold mt-1 line-clamp-1 ${activeIsoTab === idx ? "text-[#2E2134]" : "text-[#F5F2F5]"}`}>
                    {std.name}
                  </div>
                </button>
              ))}
            </div>

            {/* Active ISO Detail Card */}
            <div className="lg:col-span-8 bg-[#392A40] p-8 sm:p-10 rounded-2xl border border-[#FAED26]/40 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#5A5560]/50">
                <div>
                  <span className="text-xs font-extrabold text-[#FAED26] uppercase tracking-wider">
                    {isoStandards[activeIsoTab].code} Standard
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-1 tracking-wide">
                    {isoStandards[activeIsoTab].name}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-bold shrink-0">
                  <Award className="w-6 h-6" />
                </div>
              </div>

              <p className="text-sm text-[#F5F2F5]/90 leading-relaxed">
                {isoStandards[activeIsoTab].desc}
              </p>

              <div className="p-4 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 space-y-2.5 text-xs">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                  <div className="text-[#9D8D8F]">
                    <strong className="text-[#F5F2F5]">Audited Scope:</strong> {isoStandards[activeIsoTab].scope}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                  <div className="text-[#9D8D8F]">
                    <strong className="text-[#F5F2F5]">Annual Surveillance Audit:</strong> Certified &amp; in good standing through 2026.
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#5A5560]/50 flex flex-wrap items-center justify-between gap-3">
                {isoStandards[activeIsoTab].code === "ISO 9001" ? (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href="/certificates/iso-9001-2015-certificate.pdf"
                      download="ISO-9001-2015-Speedways-Certificate.pdf"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs shadow-xs transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Certificate (PDF)</span>
                    </a>
                    <a
                      href="/certificates/iso-9001-2015-certificate.png"
                      download="ISO-9001-2015-Speedways-Certificate.png"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#2E2134] hover:bg-[#46344E] text-[#F5F2F5] font-bold text-xs border border-[#FAED26]/40 transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#FAED26]" />
                      <span>Download PNG</span>
                    </a>
                  </div>
                ) : (
                  <Link
                    href="/contact"
                    className="text-xs font-bold text-[#FAED26] hover:underline flex items-center gap-1.5"
                  >
                    <span>Request ISO Certificate Copy for RFP</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
                <span className="text-xs font-mono text-[#9D8D8F]">Verified by Bureau Veritas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Escalation Protocol Matrix */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Rapid Incident Response
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              4-Tier Emergency Escalation Protocol
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              In any unforeseen travel event (flight cancellation, accident, vehicle breakdown), our escalation tree triggers immediate resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {escalationMatrix.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#2E2134] p-6 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black text-[#2E2134] bg-[#FAED26] px-2.5 py-0.5 rounded">
                      {item.eta}
                    </span>
                    <span className="text-[10px] font-bold text-[#9D8D8F] uppercase">
                      Tier 0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold uppercase text-[#F5F2F5] mb-1 tracking-wide group-hover:text-[#FAED26] transition-colors">
                    {item.tier}
                  </h4>
                  <div className="text-xs font-semibold text-[#9B786F] mb-3">
                    {item.owner}
                  </div>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    {item.action}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#5A5560]/40 flex items-center justify-between text-xs font-bold text-[#FAED26]">
                  <PhoneCall className="w-3.5 h-3.5 text-[#FAED26]" />
                  <span>{item.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact Banner */}
      <section className="py-16 bg-[#2E2134] text-center border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Connect With the 24×7 Operations Desk
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base">
              Speak directly with our centralized command centre lead for urgent trip dispatches, airport VIP coordination, or nationwide fleet contracting.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <a
                href="tel:9820630817"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Hotline: 9820630817</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-semibold text-sm border border-[#FAED26]/55 transition-colors"
              >
                <span>Request Enterprise SLA Matrix</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
