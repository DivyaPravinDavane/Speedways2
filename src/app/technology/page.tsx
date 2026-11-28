"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import LiveTelemetrySimulator from "@/components/LiveTelemetrySimulator";
import {
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PLATFORM_STAGES, SLA_BENCHMARKS } from "@/data/speedwaysData";

export default function TechnologyPage() {
  const [activeStage, setActiveStage] = useState<number>(0);

  const currentStage = PLATFORM_STAGES[activeStage];

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Technology Platform" }]} />
      </div>

      {/* Header Banner with Command Centre & SaaS Engine Showcase */}
      <section className="py-14 md:py-20 border-b border-[#FAED26]/25 bg-[#46344E] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-[#2E2134] border border-[#FAED26]/40 text-[#FAED26] text-xs font-bold uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#FAED26] animate-pulse"></span>
                <span>ENTERPRISE MOBILITY CLOUD • PROPRIETARY SAAS ENGINE</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
                Enterprise Mobility Engine:{" "}
                <span className="text-[#FAED26]">From Booking to Automated MIS</span>
              </h1>
              <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
                Experience zero paper log sheets, real-time GPS telemetry, algorithmic driver dispatch, and instant ERP-ready corporate invoicing across single or multi-city accounts.
              </p>

              {/* Quick-Glance Architecture Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <span className="px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560] text-xs font-bold text-[#F5F2F5] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                  4h Local Lead Time
                </span>
                <span className="px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560] text-xs font-bold text-[#F5F2F5] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                  99.8% On-Time SLA
                </span>
                <span className="px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560] text-xs font-bold text-[#F5F2F5] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                  Contactless OTP Duty Slips
                </span>
                <span className="px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560] text-xs font-bold text-[#F5F2F5] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                  SAP / Oracle MIS Exports
                </span>
              </div>
            </div>

            {/* Right Showcase: Live Operations Console */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134]">
                <Image
                  src="/images/command-center.jpg"
                  alt="Speedways Enterprise Mobility Cloud and Command Center Telemetry Engine"
                  width={720}
                  height={480}
                  className="w-full h-[320px] sm:h-[380px] object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-[#F5F2F5] text-xs flex items-center justify-between gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-[#2E2134]/85 backdrop-blur-md border border-[#FAED26]/35 font-semibold">
                    Proprietary SaaS Telemetry Desk
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#FAED26] text-[#2E2134] font-mono font-extrabold text-[11px] shadow-xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2E2134] animate-pulse"></span>
                    ONLINE
                  </span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-5 bg-[#2E2134]/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-2xl border border-[#FAED26]/45 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-extrabold text-xs">
                  API
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F5F2F5]">Real-Time ERP Sync</div>
                  <div className="text-[10px] text-[#9D8D8F]">SAP, Oracle &amp; Workday Compatible</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 5-Stage Trip Lifecycle Stepper */}
      <section className="py-16 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              End-to-End Digital Workflow
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              The 5-Stage Automated Trip Lifecycle
            </h2>
            <p className="text-[#9D8D8F] text-sm mt-2">
              Click through the lifecycle stages below to explore the digital controls that guarantee on-time reporting and eliminate billing disputes.
            </p>
          </div>

          {/* Stepper Navigation Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
            {PLATFORM_STAGES.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                  activeStage === idx
                    ? "bg-[#FAED26] border-[#FAED26] shadow-[0_10px_28px_rgba(250,237,38,0.25)] text-[#2E2134]"
                    : "bg-[#2E2134] hover:bg-[#46344E] border-[#5A5560]/60 text-[#F5F2F5]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${
                      activeStage === idx
                        ? "bg-[#2E2134] text-[#FAED26]"
                        : "bg-[#46344E] text-[#FAED26]"
                    }`}
                  >
                    {s.step}
                  </span>
                  <span className={`text-[10px] uppercase font-bold ${activeStage === idx ? "text-[#2E2134]/80" : "text-[#9D8D8F]"}`}>
                    Stage {idx + 1}
                  </span>
                </div>
                <div className={`font-display text-base font-bold uppercase line-clamp-1 tracking-wide ${activeStage === idx ? "text-[#2E2134]" : "text-[#F5F2F5]"}`}>
                  {s.title}
                </div>
                <div className={`text-[11px] line-clamp-1 mt-0.5 ${activeStage === idx ? "text-[#2E2134]/80" : "text-[#9D8D8F]"}`}>
                  {s.subtitle}
                </div>
              </button>
            ))}
          </div>

          {/* Active Stage Deep-Dive Card */}
          <div className="bg-[#2E2134] rounded-2xl p-8 sm:p-10 border border-[#FAED26]/40 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#FAED26] text-[#2E2134] font-extrabold flex items-center justify-center text-base">
                  {currentStage.step}
                </span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#FAED26]">
                    Stage {currentStage.step} of 05
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                    {currentStage.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#F5F2F5] leading-relaxed font-semibold">
                {currentStage.subtitle}
              </p>

              <p className="text-sm text-[#9D8D8F] leading-relaxed">
                {currentStage.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                {currentStage.details.map((detail, dIdx) => (
                  <div
                    key={dIdx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#392A40] border border-[#5A5560]/60 text-xs text-[#F5F2F5]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                    <span className="font-medium">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Simulated Mockup Card */}
            <div className="lg:col-span-5 bg-[#261A2C] text-[#F5F2F5] p-6 rounded-xl border border-[#5A5560] shadow-inner relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-[#5A5560]/60 text-xs text-[#9D8D8F]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FAED26] animate-ping"></span>
                  <span className="text-[#F5F2F5] font-mono font-bold">Speedways Cloud Hub</span>
                </div>
                <span className="font-mono text-[11px] text-[#FAED26]">STATUS: 200 OK</span>
              </div>

              <div className="py-4 space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-[#2E2134] border border-[#5A5560]/70">
                  <div className="text-[#9D8D8F] text-[10px]">CURRENT STAGE</div>
                  <div className="text-[#FAED26] font-bold text-sm">
                    {currentStage.step} • {currentStage.title.toUpperCase()}
                  </div>
                  <div className="text-[#F5F2F5]/90 text-[11px] mt-1">
                    {currentStage.subtitle}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 rounded bg-[#2E2134] border border-[#5A5560]/50">
                    <span className="text-[#9D8D8F] block text-[9px]">OTP STATUS</span>
                    <span className="text-[#F5F2F5] font-semibold">Verified via SMS</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#2E2134] border border-[#5A5560]/50">
                    <span className="text-[#9D8D8F] block text-[9px]">GPS PING</span>
                    <span className="text-[#FAED26] font-semibold">Live (4s latency)</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#46344E] border border-[#FAED26]/40 text-[11px] text-[#F5F2F5]">
                  <span className="font-bold text-[#FAED26]">Automated MIS Export:</span>
                  <span className="block text-[10px] text-[#F5F2F5]/85 mt-0.5">
                    Syncs to SAP, Oracle, Zoho &amp; Workday via REST API.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Interactive Telemetry Simulator Widget */}
          <div className="mt-14">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                Interactive Telemetry Sandbox
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Live Cloud Dispatch Console Simulation
              </h3>
              <p className="text-xs text-[#9D8D8F] mt-1">
                Toggle between Airport VIP, Campus ETS, and Highway trips to simulate live speed gauges and OTP validation.
              </p>
            </div>
            <LiveTelemetrySimulator />
          </div>
        </div>
      </section>

      {/* SLA Reference Standards Grid */}
      <section className="py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Contractual Benchmark Commitments
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              SLA Reference Standards Guaranteed by Technology
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Our technology platform infrastructure holds every driver, fleet vehicle, and dispatcher to strict time-bound performance metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SLA_BENCHMARKS.map((sla, idx) => (
              <div
                key={idx}
                className="bg-[#392A40] p-7 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="font-display text-4xl font-bold text-[#FAED26] tracking-wide mb-1">
                    {sla.metric}
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase text-[#F5F2F5] mb-1 tracking-wide group-hover:text-[#FAED26] transition-colors">
                    {sla.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                    {sla.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#5A5560]/40 flex items-center gap-1.5 text-xs font-semibold text-[#FAED26]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                  <span>SLA Governed</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Architecture Dashboard Showcase */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/40 bg-[#2E2134] group">
                <Image
                  src="/images/command-center.jpg"
                  alt="Enterprise Fleet Telemetry & Operations Console"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134]/70 via-[#46344E]/20 to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                Enterprise MIS &amp; Analytics
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.08]">
                Single Corporate Dashboard for All Indian Cities
              </h2>
              <p className="text-sm sm:text-base text-[#9D8D8F] leading-relaxed">
                Whether you have travel operations in Mumbai, Chennai, or a Tier-3 industrial hub, all trip data flows into a unified corporate analytics portal.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3 text-sm text-[#F5F2F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                  <span><strong className="text-[#FAED26]">Cost Center Segregation:</strong> Tag trips by business unit, project code, or employee department for exact budget allocation.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#F5F2F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                  <span><strong className="text-[#FAED26]">Digital Slip Verification:</strong> View chauffeur digital signature, passenger OTP stamp, and GPS route map for any completed duty.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-[#F5F2F5]">
                  <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                  <span><strong className="text-[#FAED26]">One-Click Tax Exports:</strong> Download monthly GST invoices with itemized tax breakdowns ready for automated ERP reconciliation.</span>
                </div>
              </div>

              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all"
                >
                  <span>Schedule Platform Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-16 bg-[#2E2134] text-center border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Ready to Modernize Your Travel Desk?
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base">
              Say goodbye to manual paper duty slips, misplaced parking tickets, and endless invoice reconciliation calls.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all"
              >
                <span>Request Corporate Empanelment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/network-safety"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-semibold text-sm border border-[#FAED26]/55 transition-colors"
              >
                <span>View Pan-India Network</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
