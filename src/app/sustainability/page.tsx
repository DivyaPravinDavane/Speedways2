"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  Leaf,
  Zap,
  CheckCircle2,
  ArrowRight,
  BatteryCharging,
  FileCheck,
  Calculator,
  Download,
} from "lucide-react";
import { EV_ROADMAP_STEPS } from "@/data/speedwaysData";

export default function SustainabilityPage() {
  const [dailyKms, setDailyKms] = useState<number>(300);
  const [vehicleCount, setVehicleCount] = useState<number>(10);
  const [selectedPhase, setSelectedPhase] = useState<number>(0);
  const [certDownloaded, setCertDownloaded] = useState<boolean>(false);

  const annualKm = dailyKms * 260 * vehicleCount; // 260 working days
  const annualCo2Kg = Math.round((annualKm * 0.12) / 1000); // Metric tons of CO2 saved
  const treesEquivalent = Math.round(annualCo2Kg * 45); // ~45 trees planted per ton of CO2
  const litersDieselSaved = Math.round(annualKm / 14); // ~14 km/L fuel benchmark

  const handleDownloadCert = () => {
    setCertDownloaded(true);
    setTimeout(() => setCertDownloaded(false), 2500);
  };

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Sustainability & EV Mobility" }]} />
      </div>

      {/* Header Banner */}
      <section className="py-14 md:py-20 border-b border-[#FAED26]/25 bg-[#46344E] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                <Leaf className="w-3.5 h-3.5 text-[#FAED26]" />
                Enterprise ESG Mobility Transition
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#392A40] text-[#F5F2F5] border border-[#5A5560] text-xs font-semibold">
                <Zap className="w-3 h-3 text-[#FAED26] animate-pulse" />
                Zero-Tailpipe Emission Operations
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
              A Practical Roadmap for{" "}
              <span className="text-[#FAED26]">Cleaner Corporate Mobility</span>
            </h1>

            <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
              Transition from conventional ICE sedans to zero-tailpipe-emission electric vehicles with structured route feasibility, campus charging infrastructure, and monthly carbon abatement documentation.
            </p>

            {/* Quick Live ESG Telemetry Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#F5F2F5]">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <CheckCircle2 className="w-4 h-4 text-[#FAED26]" />
                <span>Scope 1 &amp; 2 Decarbonization</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Zap className="w-4 h-4 text-[#FAED26]" />
                <span>Tata EV Fleet Deployments</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <BatteryCharging className="w-4 h-4 text-[#FAED26]" />
                <span>Campus Fast-Charging Setup</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <FileCheck className="w-4 h-4 text-[#FAED26]" />
                <span>Auditable ESG Certificates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase: Electric Fleet Charging at Corporate Campus */}
      <section className="py-14 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/40 bg-[#2E2134] group">
                <Image
                  src="/images/ev-fleet.jpg"
                  alt="Speedways Electric Vehicle Fleet Charging at LEED Certified Corporate Campus"
                  width={750}
                  height={450}
                  className="w-full h-auto object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134]/70 via-[#46344E]/20 to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                Fleet Electrification
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.08]">
                Empowering India&apos;s Corporate Green Commute
              </h2>
              <p className="text-sm text-[#9D8D8F] leading-relaxed">
                As multinational corporations commit to Scope 1, Scope 2, and Scope 3 Net Zero targets, employee ground transportation becomes a prime opportunity for measurable carbon reduction.
              </p>
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-[#F5F2F5] font-medium">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>Tata Tigor EV &amp; Tata Nexon EV deployments</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>Campus fast-charger installation &amp; maintenance coordination</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>Battery State-of-Charge (SoC) smart dispatch algorithms</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                  <span>Auditable monthly carbon offset certificates for ESG filing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Phase EV Transition Plan (Corporate ESG Roadmap) */}
      <section className="py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Structured ESG Phasing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              The 4-Phase Corporate EV Transition Plan
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              We de-risk fleet electrification with phased deployment, avoiding range anxiety and ensuring complete operational continuity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EV_ROADMAP_STEPS.map((step, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPhase(idx)}
                className={`p-7 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  selectedPhase === idx
                    ? "bg-[#46344E] border-[#FAED26] shadow-[0_14px_34px_rgba(250,237,38,0.16)]"
                    : "bg-[#392A40] hover:bg-[#46344E]/70 border-[#5A5560]/60 hover:border-[#FAED26]/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-9 h-9 rounded-lg font-extrabold text-xs flex items-center justify-center ${
                        selectedPhase === idx
                          ? "bg-[#FAED26] text-[#2E2134]"
                          : "bg-[#2E2134] text-[#FAED26] border border-[#5A5560]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-bold text-[#FAED26] bg-[#2E2134] border border-[#FAED26]/35 px-2.5 py-0.5 rounded">
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold uppercase text-[#F5F2F5] mb-2 leading-snug tracking-wide">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#5A5560]/40 text-[11px] font-bold text-[#9D8D8F] uppercase tracking-wider flex items-center justify-between">
                  <span>{step.phase.split(":")[0]}</span>
                  {selectedPhase === idx && (
                    <span className="text-[#FAED26] font-extrabold text-[10px]">Active Selection</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive ESG Carbon Savings Calculator */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
              <Calculator className="w-3.5 h-3.5 text-[#FAED26]" />
              Interactive ESG Modeling Tool
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Corporate Carbon Reduction Estimator
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Estimate the annual carbon emissions avoided and tree plantation equivalence by transitioning your daily corporate commute to Speedways electric vehicles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#2E2134] p-8 sm:p-10 rounded-2xl border border-[#5A5560]/60 shadow-2xl">
            {/* Input Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold text-[#F5F2F5] mb-2">
                  <span>Number of Daily Fleet Vehicles:</span>
                  <span className="text-[#FAED26] font-extrabold text-base">{vehicleCount} Vehicles</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="100"
                  step="2"
                  value={vehicleCount}
                  onChange={(e) => setVehicleCount(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#46344E] rounded-lg cursor-pointer accent-[#FAED26]"
                />
                <div className="flex justify-between text-[11px] text-[#9D8D8F] mt-1">
                  <span>2 Vehicles (Pilot)</span>
                  <span>50 Vehicles</span>
                  <span>100 Vehicles (Campus)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold text-[#F5F2F5] mb-2">
                  <span>Average Daily Kilometers per Vehicle:</span>
                  <span className="text-[#FAED26] font-extrabold text-base">{dailyKms} KM / Day</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="600"
                  step="25"
                  value={dailyKms}
                  onChange={(e) => setDailyKms(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#46344E] rounded-lg cursor-pointer accent-[#FAED26]"
                />
                <div className="flex justify-between text-[11px] text-[#9D8D8F] mt-1">
                  <span>50 KM (Local)</span>
                  <span>300 KM (Standard Shift)</span>
                  <span>600 KM (Intense Commute)</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#392A40] border border-[#5A5560]/60 text-xs text-[#9D8D8F]">
                <span className="font-bold text-[#FAED26] block mb-0.5 uppercase tracking-wider text-[10px]">Methodology Benchmark:</span>
                Calculated on 260 annual working days, comparing 160g CO2/km ICE average against grid-adjusted EV emissions (~40g CO2/km net saving).
              </div>
            </div>

            {/* Calculated Output Stats */}
            <div className="lg:col-span-6 bg-[#261A2C] text-[#F5F2F5] p-8 rounded-2xl border border-[#FAED26]/35 shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FAED26]">
                  Estimated Annual ESG Impact
                </span>
                <div className="mt-3">
                  <div className="font-display text-5xl sm:text-6xl font-bold text-[#F5F2F5] tracking-tight">
                    {annualCo2Kg.toLocaleString()} <span className="text-xl sm:text-2xl font-bold text-[#FAED26]">Metric Tons</span>
                  </div>
                  <div className="text-xs text-[#9D8D8F] mt-1">
                    Direct tailpipe CO2 emissions eliminated annually
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#5A5560]/50">
                <div className="p-3.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/50">
                  <span className="text-[11px] text-[#9D8D8F] block">Tree Equivalent</span>
                  <span className="font-display text-2xl font-bold text-[#FAED26]">
                    ≈ {treesEquivalent.toLocaleString()} Trees
                  </span>
                  <span className="text-[10px] text-[#9D8D8F] block mt-0.5">
                    10-year carbon absorption
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/50">
                  <span className="text-[11px] text-[#9D8D8F] block">Fuel Avoided</span>
                  <span className="font-display text-2xl font-bold text-[#FAED26]">
                    {litersDieselSaved.toLocaleString()} L
                  </span>
                  <span className="text-[10px] text-[#9D8D8F] block mt-0.5">
                    Diesel liters displaced
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleDownloadCert}
                  className="w-full py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_24px_rgba(250,237,38,0.28)]"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {certDownloaded ? "ESG Report Sample Queued!" : "Download Sample ESG Audit Report"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ESG Certification & Scope 1/2 Auditing Box */}
      <section className="py-16 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2E2134] border border-[#FAED26]/35 rounded-2xl p-8 sm:p-12 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                  Monthly Auditable Documentation
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                  Seamless Scope 1 &amp; Scope 2 Corporate Disclosure
                </h3>
                <p className="text-sm text-[#9D8D8F] leading-relaxed">
                  Every month, Speedways generates timestamped, geofenced carbon abatement certificates detailing exact kilometers traveled by electric vehicles, kilowatt-hours consumed, and net greenhouse gas emissions avoided.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-semibold text-[#F5F2F5]">
                  <div className="p-3 bg-[#392A40] rounded-lg border border-[#5A5560]/60 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                    <span>GRI Standard 305 Compliant</span>
                  </div>
                  <div className="p-3 bg-[#392A40] rounded-lg border border-[#5A5560]/60 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                    <span>BRSR Reporting Ready</span>
                  </div>
                  <div className="p-3 bg-[#392A40] rounded-lg border border-[#5A5560]/60 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                    <span>External Auditor Sign-off</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 text-center lg:text-right">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all cursor-pointer"
                >
                  <span>Request EV Pilot RFP</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
