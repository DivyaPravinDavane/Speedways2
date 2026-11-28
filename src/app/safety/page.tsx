"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  ShieldCheck,
  UserCheck,
  AlertTriangle,
  Navigation,
  Radio,
  ShieldAlert,
  Wrench,
  FileCheck,
  History,
  Siren,
  ClipboardCheck,
  LifeBuoy,
  Award,
  TrendingDown,
  Calendar,
  Coins,
  CheckCircle,
  Headphones,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Car,
  Users,
  FileText,
  Flag,
} from "lucide-react";
import {
  SAFETY_COMPLIANCE_PILLARS,
  EMERGENCY_RESPONSE_WORKFLOW,
  SUBSCRIPTION_BENEFITS,
} from "@/data/speedwaysData";

export default function SafetyAndCompliancePage() {
  const [activeTab, setActiveTab] = useState<"safety" | "subscription">("safety");
  const [selectedTenure, setSelectedTenure] = useState<"1 Year" | "2 Years" | "3 Years">("2 Years");

  const iconMap: Record<string, React.ElementType> = {
    UserCheck,
    AlertTriangle,
    Navigation,
    Radio,
    ShieldAlert,
    Wrench,
    FileCheck,
    History,
    Siren,
    ClipboardCheck,
    LifeBuoy,
    Award,
    TrendingDown,
    Calendar,
    Coins,
    CheckCircle,
    Car,
    Headphones,
    Users,
    FileText,
    Flag,
  };

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* 1. Breadcrumbs */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Safety & Compliance" }]} />
      </div>

      {/* 2. Hero Header */}
      <section className="relative py-16 sm:py-24 bg-[#46344E] overflow-hidden border-b border-[#5A5560]/50">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Corporate Duty of Care &amp; Statutory Compliance
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
              Safety Built Into <span className="text-[#FAED26]">Every Journey</span>
            </h1>
            <p className="mt-3 text-lg font-bold text-[#F5F2F5]">
              Statutory &amp; Safety Compliance
            </p>
            <p className="mt-2 text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
              A structured compliance framework governs every vehicle and chauffeur deployment, with documented controls designed to maintain regulatory readiness, operational safety and passenger protection throughout the service lifecycle.
            </p>

            {/* Quick Live Telemetry Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-[#F5F2F5]">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <UserCheck className="w-4 h-4 text-[#FAED26]" />
                <span>Police-Verified Chauffeurs</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <AlertTriangle className="w-4 h-4 text-[#FAED26]" />
                <span>In-Vehicle SOS &amp; Panic Button</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Navigation className="w-4 h-4 text-[#FAED26]" />
                <span>Live GPS Journey Tracking</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Radio className="w-4 h-4 text-[#FAED26] animate-pulse" />
                <span>24×7 Command Centre Monitoring</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <ShieldAlert className="w-4 h-4 text-[#FAED26]" />
                <span>Women Safety Protocol</span>
              </div>
            </div>

            {/* Section Switcher Tabs */}
            <div className="mt-10 inline-flex flex-wrap items-center justify-center p-1.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 gap-1">
              <button
                onClick={() => setActiveTab("safety")}
                className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "safety"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-sm"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                Safety &amp; Compliance Pillars
              </button>
              <button
                onClick={() => setActiveTab("subscription")}
                className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === "subscription"
                    ? "bg-[#FAED26] text-[#2E2134] shadow-sm"
                    : "text-[#9D8D8F] hover:text-[#F5F2F5]"
                }`}
              >
                Corporate Car Subscription (LTR - Lease)
              </button>
            </div>
          </div>

          {/* Visual Showcase: Verified Executive Fleet & Chauffeur Protocol */}
          <div className="mt-12 max-w-5xl mx-auto relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134]">
              <Image
                src="/images/hero-sedan.jpg"
                alt="Speedways Executive Chauffeur and Corporate Sedan Staging with Safety Check"
                width={1200}
                height={550}
                className="w-full h-[300px] sm:h-[380px] md:h-[440px] object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-[#F5F2F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="bg-[#2E2134]/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#FAED26]/35">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FAED26] block">
                    Zero-Compromise Security Framework
                  </span>
                  <span className="text-sm font-semibold text-[#F5F2F5]">
                    Identity Verification • Real-Time GPS Tracking • In-Vehicle SOS Buttons
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-2 rounded-lg bg-[#FAED26] text-[#2E2134] font-bold text-xs shadow-md flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>ISO 9001, 27001 &amp; 45001 Aligned Governance</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SAFETY & COMPLIANCE (10 PILLARS) SECTION */}
      {activeTab === "safety" && (
        <section className="py-16 sm:py-24 bg-[#392A40] border-b border-[#5A5560]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
                Enterprise Governance
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] tracking-wide mt-3">
                Pillars of Passenger Safety &amp; Statutory Governance
              </h2>
              <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
                Every vehicle and chauffeur deployment is governed by standardized controls, regulatory readiness, and continuous telemetry oversight nationwide.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SAFETY_COMPLIANCE_PILLARS.map((pillar, idx) => {
                const IconComp = iconMap[pillar.iconName || "ShieldCheck"] || ShieldCheck;

                return (
                  <div
                    key={idx}
                    className="bg-[#2E2134] rounded-2xl p-7 border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Row: Icon */}
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                          <IconComp className="w-6 h-6" />
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors tracking-wide">
                        {pillar.title}
                      </h3>
                      {pillar.subtitle && pillar.subtitle !== pillar.title && (
                        <div className="text-xs font-bold text-[#9B786F] mt-1">
                          {pillar.subtitle}
                        </div>
                      )}

                      {/* Description */}
                      <p className="mt-3 text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Badge */}
                    {pillar.badge && (
                      <div className="mt-5 pt-4 border-t border-[#5A5560]/40 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#FAED26] bg-[#46344E] px-2.5 py-1 rounded border border-[#FAED26]/35">
                          ✓ {pillar.badge}
                        </span>
                        <span className="text-[10px] font-semibold text-[#9D8D8F] uppercase tracking-wider">
                          Documented SOP
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* DEDICATED EMERGENCY RESPONSE & BUSINESS CONTINUITY FRAMEWORK (THE 8 STEPS) */}
            <div className="mt-20 pt-16 border-t border-[#5A5560]/50">
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                  <Siren className="w-3.5 h-3.5 text-[#FAED26]" />
                  24×7 Duty of Care &amp; Incident Lifecycle
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                  Emergency Response &amp; Business Continuity
                </h2>
                <p className="text-[#9D8D8F] text-sm sm:text-base mt-3 leading-relaxed">
                  A proactive 24×7 emergency management framework designed to protect passengers, mobilize the right resources quickly and maintain service continuity through unexpected events. From the first alert to final closure, every critical situation follows a defined process of assessment, escalation, intervention, recovery and review.
                </p>
              </div>

              {/* The 8 Process Stages */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {EMERGENCY_RESPONSE_WORKFLOW.map((wf, idx) => {
                  const stepIcons: Record<string, React.ElementType> = {
                    "01": Radio,
                    "02": ShieldCheck,
                    "03": Users,
                    "04": LifeBuoy,
                    "05": Car,
                    "06": FileText,
                    "07": CheckCircle2,
                    "08": Flag,
                  };
                  const StepIcon = stepIcons[wf.step] || ShieldCheck;

                  return (
                    <div
                      key={idx}
                      className="bg-[#2E2134] rounded-2xl p-6 border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-start mb-4">
                          <div className="w-10 h-10 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center shadow-sm">
                            <StepIcon className="w-5 h-5" />
                          </div>
                        </div>

                        <h4 className="font-display text-lg font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors tracking-wide">
                          {wf.title}
                        </h4>
                        <div className="text-xs font-bold text-[#FAED26] mt-1 mb-2">
                          {wf.tagline}
                        </div>

                        <p className="text-xs text-[#9D8D8F] leading-relaxed">
                          {wf.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[10px] font-semibold text-[#9D8D8F] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26]" />
                        <span>Process Lifecycle Controlled</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. SPEEDWAYS CORPORATE CAR SUBSCRIPTION (LTR - LEASE) SECTION */}
      {activeTab === "subscription" && (
        <section className="py-16 sm:py-24 bg-[#392A40] border-b border-[#5A5560]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
                Long-Term Corporate Fleet Strategy
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Corporate Car Subscription Benefits — Long-Term Rental (LTR Lease)
              </h2>
              <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
                Transform capital expenditure into predictable operating costs with structured 1, 2, or 3-year executive vehicle subscriptions including 100% maintenance, insurance, and 24×7 command centre support.
              </p>

              {/* Tenure Selector */}
              <div className="mt-6 inline-flex items-center gap-2 p-1.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/60">
                <span className="text-xs font-bold text-[#9D8D8F] pl-3">Contract Tenures:</span>
                {(["1 Year", "2 Years", "3 Years"] as const).map((tenure) => (
                  <button
                    key={tenure}
                    onClick={() => setSelectedTenure(tenure)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedTenure === tenure
                        ? "bg-[#FAED26] text-[#2E2134] shadow-xs"
                        : "text-[#F5F2F5] hover:bg-[#46344E]"
                    }`}
                  >
                    {tenure}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SUBSCRIPTION_BENEFITS.map((benefit, idx) => {
                const IconComp = iconMap[benefit.iconName || "CheckCircle"] || CheckCircle;

                return (
                  <div
                    key={idx}
                    className="bg-[#2E2134] rounded-2xl p-7 border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center mb-5 shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                        <IconComp className="w-6 h-6" />
                      </div>

                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FAED26]">
                        {benefit.subtitle}
                      </span>

                      <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mt-1 group-hover:text-[#FAED26] transition-colors tracking-wide">
                        {benefit.title}
                      </h3>

                      <p className="mt-3 text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#5A5560]/40 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#F5F2F5]">
                        {benefit.badge}
                      </span>
                      <span className="text-xs font-bold text-[#FAED26] flex items-center gap-1">
                        Included <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Executive Cabin Standards Showcase */}
            <div className="mt-14 bg-[#2E2134] rounded-2xl border border-[#FAED26]/35 p-5 sm:p-7 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative h-64 sm:h-72 rounded-xl overflow-hidden bg-[#221728] border border-[#5A5560]/60 group">
                <Image
                  src="/images/sedan-interior.jpg"
                  alt="Executive Leather Interior with tablet and climate control"
                  fill
                  className="object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-[#F5F2F5]">
                  <span className="text-[11px] font-bold text-[#FAED26] uppercase tracking-wider block">Executive Cabin Experience</span>
                  <span className="text-xs font-semibold">Ergonomic seating, dual climate zones &amp; spotless maintenance</span>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                  Pristine Fleet Condition
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                  Showroom Vehicle Quality with Dedicated Chauffeurs
                </h3>
                <p className="text-sm text-[#9D8D8F] leading-relaxed">
                  Whether deploying executive sedans for daily director commutes or luxury SUVs for visiting board members, our LTR subscription guarantees immaculate maintenance, zero mechanical downtime, and dedicated white-glove chauffeurs.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-[#F5F2F5] pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FAED26]" />
                    <span>Routine 40-point preventive maintenance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#FAED26]" />
                    <span>Immediate replacement vehicle backup</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subscription Action Form Box */}
            <div className="mt-10 bg-[#261A2C] text-[#F5F2F5] p-8 sm:p-12 rounded-2xl shadow-2xl border border-[#FAED26]/40">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                    Custom Fleet Subscription Consultation
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                    Tailor an LTR Lease Fleet for Your CXOs &amp; Leadership
                  </h3>
                  <p className="text-sm text-[#9D8D8F] mt-2 leading-relaxed">
                    Choose from Toyota Innova Hycross, Mercedes-Benz, BMW, executive sedans, or electric vehicles under a single transparent monthly billing structure with zero depreciation burden.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-[#F5F2F5]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FAED26]" /> 100% Tax Deductible Operating Expense
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FAED26]" /> Guaranteed Replacement Vehicle in 2 Hours
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FAED26]" /> 24×7 Central Command Support
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#2E2134] border border-[#5A5560] p-6 rounded-xl">
                  <h4 className="font-display text-lg font-bold uppercase text-[#FAED26] mb-3 tracking-wide">
                    Request LTR Lease Quote ({selectedTenure} Plan)
                  </h4>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Your Company Name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#261A2C] border border-[#5A5560] text-xs text-[#F5F2F5] placeholder-[#9D8D8F]/70 focus:outline-hidden focus:border-[#FAED26]"
                    />
                    <input
                      type="email"
                      placeholder="Official Corporate Email"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#261A2C] border border-[#5A5560] text-xs text-[#F5F2F5] placeholder-[#9D8D8F]/70 focus:outline-hidden focus:border-[#FAED26]"
                    />
                    <select className="w-full px-3.5 py-2.5 rounded-lg bg-[#261A2C] border border-[#5A5560] text-xs text-[#F5F2F5] focus:outline-hidden focus:border-[#FAED26]">
                      <option value="Hycross">Toyota Innova Hycross / Crysta</option>
                      <option value="Sedan">Executive Sedan (Ciaz / City / Verna)</option>
                      <option value="Luxury">Luxury CXO (Mercedes / BMW / Audi)</option>
                      <option value="EV">EV Green Fleet (Tigor EV / Nexon EV)</option>
                    </select>
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] text-xs font-bold uppercase tracking-wider transition-all"
                    >
                      <span>Connect with Fleet Leasing Desk</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. PAN-INDIA NETWORK PREVIEW */}
      <section className="py-12 bg-[#46344E] border-t border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2E2134] text-[#F5F2F5] rounded-2xl p-8 sm:p-10 shadow-xl border border-[#FAED26]/35 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2E2134] bg-[#FAED26] px-2.5 py-1 rounded inline-block">
                185+ Cities Network
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] tracking-wide pt-1">
                Nationwide Safety SLAs Across 6 Metro Hubs &amp; 185+ Cities
              </h3>
              <p className="text-xs sm:text-sm text-[#9D8D8F]">
                Identical passenger safety standards, police-verified chauffeurs, and 24×7 command centre oversight guaranteed in every city.
              </p>
            </div>
            <Link
              href="/network-safety"
              className="px-6 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] text-xs font-bold uppercase tracking-wider transition-all shrink-0 shadow-[0_8px_24px_rgba(250,237,38,0.28)] flex items-center gap-2"
            >
              <span>View Full Network Map</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CALL TO ACTION */}
      <section className="py-16 bg-[#2E2134] border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
            Ready to Empanel Speedways for Compliant Corporate Mobility?
          </h3>
          <p className="text-[#9D8D8F] text-sm mt-2 max-w-2xl mx-auto">
            185+ cities, 1,200+ verified vehicles, 6 direct metro hubs, and 24×7 command centre monitoring ready to support your organization’s travel desk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all cursor-pointer"
            >
              Initiate Corporate MSA Empanelment
            </Link>
            <a
              href="tel:9820630817"
              className="px-6 py-3.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-bold text-sm border border-[#FAED26]/55 transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>24×7 Operations: 9820630817</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
