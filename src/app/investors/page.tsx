"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import { AnimatedNumber } from "@/components/AnimatedCounter";
import {
  TrendingUp,
  ShieldCheck,
  Leaf,
  FileCheck,
  ArrowRight,
  PhoneCall,
  Mail,
} from "lucide-react";

export default function InvestorsPage() {
  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* 1. Breadcrumbs */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Investors & Corporate Governance" }]} />
      </div>

      {/* 2. Hero Section */}
      <section className="relative py-16 sm:py-24 bg-[#46344E] overflow-hidden border-b border-[#5A5560]/50">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                <TrendingUp className="w-3.5 h-3.5 text-[#FAED26]" />
                Corporate Governance &amp; Growth Architecture
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
                Sustainable Scale, Zero-Incident Culture, and{" "}
                <span className="text-[#FAED26]">Institutional Integrity</span>
              </h1>
              <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
                Founded in 2012, Speedways Fleet &amp; Travel Management Pvt. Ltd. operates one of India’s most resilient enterprise mobility operations, combining tech-enabled SaaS dispatch with certified Pan-India ground execution.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_8px_24px_rgba(250,237,38,0.28)]"
                >
                  Connect with Board Office
                </Link>
                <Link
                  href="/sustainability"
                  className="px-6 py-3.5 rounded-lg bg-[#2E2134]/75 hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-bold text-xs uppercase tracking-wider border border-[#FAED26]/55 transition-all flex items-center gap-2 group"
                >
                  <Leaf className="w-4 h-4 text-[#FAED26] group-hover:text-[#2E2134] transition-colors" />
                  <span>ESG Transition Roadmap</span>
                </Link>
              </div>
            </div>

            {/* Right Showcase: Executive Fleet Presence */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134]">
                <Image
                  src="/images/vip-fleet-lineup.jpg"
                  alt="Speedways Institutional Fleet Staging and Enterprise Governance"
                  width={720}
                  height={480}
                  className="w-full h-[300px] sm:h-[360px] object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-[#F5F2F5] text-xs flex items-center justify-between gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-[#2E2134]/85 backdrop-blur-md border border-[#FAED26]/35 font-semibold">
                    185+ Cities Network Scale
                  </span>
                  <span className="px-3 py-1 rounded bg-[#FAED26] text-[#2E2134] font-mono font-extrabold text-[11px] shadow-md">
                    Est. 2012
                  </span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-5 bg-[#2E2134]/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-2xl border border-[#FAED26]/45 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-extrabold text-xs">
                  SLA
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F5F2F5]">96.8% Client Retention Rate</div>
                  <div className="text-[10px] text-[#9D8D8F]">Long-Term Master Service Agreements</div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Operational Pillars */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#F5F2F5]">
                <AnimatedNumber value={14} suffix="+" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#FAED26] uppercase tracking-wider mt-1.5">
                Years Operating
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Established in 2012</p>
            </div>

            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#FAED26]">
                <AnimatedNumber value={185} suffix="+" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#F5F2F5] uppercase tracking-wider mt-1.5">
                Cities Network
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Tier 1, 2 &amp; 3 Metros</p>
            </div>

            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#F5F2F5]">
                <AnimatedNumber value={96.8} decimals={1} suffix="%" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#FAED26] uppercase tracking-wider mt-1.5">
                Client Retention
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">Long-term Master Service Agreements</p>
            </div>

            <div className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow">
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#FAED26]">
                <AnimatedNumber value={100} suffix="%" duration={1600} />
              </div>
              <div className="text-xs font-bold text-[#F5F2F5] uppercase tracking-wider mt-1.5">
                Statutory Compliance
              </div>
              <p className="text-[11px] text-[#9D8D8F] mt-0.5">ISO 9001, 14001 &amp; 27001</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Operational Governance & Compliance Grid */}
      <section className="py-16 sm:py-24 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block mb-3">
              Enterprise Governance Model
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Institutional Rigor &amp; Audited Transparency
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Speedways enforces zero-compromise audit standards across vehicle roadworthiness, chauffeur statutory verification, client data privacy, and GST compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-2xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center mb-6 shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                  Quality &amp; Environment (ISO 9001 &amp; 14001)
                </h3>
                <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                  Standard operating procedures governing preventive maintenance schedules, tire tread depth limits, vehicle hygiene sanitization, and green fleet procurement guidelines.
                </p>
              </div>
              <div className="pt-6 border-t border-[#5A5560]/40 mt-6 flex items-center justify-between text-xs">
                <span className="text-[#9D8D8F] font-medium">Standardized Quality</span>
                <span className="font-bold text-[#FAED26]">Certified Audits</span>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center mb-6 shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                  <FileCheck className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                  Information Security (ISO 27001)
                </h3>
                <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                  End-to-end encryption of employee commuter rosters, geofenced OTP duty slips, trip telemetry logs, and customer corporate travel payment records.
                </p>
              </div>
              <div className="pt-6 border-t border-[#5A5560]/40 mt-6 flex items-center justify-between text-xs">
                <span className="text-[#9D8D8F] font-medium">Data Privacy &amp; e-DTR</span>
                <span className="font-bold text-[#FAED26]">Encrypted Cloud</span>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center mb-6 shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                  Net-Zero EV Fleet Transition
                </h3>
                <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                  Capital deployment plan committing to 60% electric fleet expansion across major IT campus corridors by 2028, delivering actionable Scope 1 &amp; 2 carbon abatement data.
                </p>
              </div>
              <div className="pt-6 border-t border-[#5A5560]/40 mt-6 flex items-center justify-between text-xs">
                <span className="text-[#9D8D8F] font-medium">ESG Alignment</span>
                <span className="font-bold text-[#FAED26]">Scope 1/2 Reductions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Contact & Inquiries */}
      <section className="py-16 bg-[#2E2134] border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FAED26] block mb-2">
              Investor Relations &amp; Corporate Inquiries
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Speedways Fleet &amp; Travel Management Pvt. Ltd.
            </h2>
            <p className="text-xs sm:text-sm text-[#9D8D8F] mt-2">
              Registered Corporate Office: Mumbai, Maharashtra, India.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F5F2F5]">
                <PhoneCall className="w-4 h-4 text-[#FAED26]" />
                <span>Executive Office Hotline: +91 9820630817</span>
              </div>
              <div className="flex items-center gap-3 text-xs sm:text-sm text-[#F5F2F5]">
                <Mail className="w-4 h-4 text-[#FAED26]" />
                <span>Corporate Email: info@speedwaysftm.com</span>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_8px_24px_rgba(250,237,38,0.28)]"
              >
                <span>Request Governance Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
