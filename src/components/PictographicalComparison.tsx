"use client";

import React from "react";
import { Check, X, Shield, Clock, FileText, Radio, Award } from "lucide-react";

export default function PictographicalComparison() {
  const comparisonItems = [
    {
      metric: "Chauffeur Verification",
      icon: Shield,
      traditional: "Self-declared or unknown local drivers with no formal police audit",
      speedways: "Documented police verification, biometric background checks & trained in corporate service standards",
    },
    {
      metric: "Duty Slip & Billing",
      icon: FileText,
      traditional: "Manual paper logbooks, illegible handwriting, inflated KM disputes",
      speedways: "Contactless digital duty slip, GPS timestamps, zero-dispute ERP MIS",
    },
    {
      metric: "On-Time Fulfillment",
      icon: Clock,
      traditional: "Frequent delays, last-minute cancellations, no driver dispatch buffer",
      speedways: "99.8% On-time SLA, chauffeur reporting confirmation sent 90 minutes before scheduled pickup",
    },
    {
      metric: "Live Telemetry & Safety",
      icon: Radio,
      traditional: "No central tracking, zero emergency SOS protocol for female staff",
      speedways: "Continuous 24×7 GPS monitoring, geofence deviation alarms & panic button",
    },
    {
      metric: "Corporate Tax & Invoicing",
      icon: Award,
      traditional: "Unorganized vendors, unregistered bills, audit and compliance vulnerabilities",
      speedways: "Statutory 5% GST corporate billing model with full invoice audit traceability",
    },
  ];

  return (
    <div className="bg-[#2E2134] rounded-2xl border border-[#5A5560]/60 shadow-[0_20px_50px_-14px_rgba(18,10,24,0.85)] overflow-hidden">
      <div className="p-6 sm:p-8 bg-[#261A2C] border-b border-[#5A5560]/60 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded">
            The Enterprise Advantage
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
            Traditional Taxi Desks vs. Speedways Platform
          </h3>
          <p className="text-xs sm:text-sm text-[#9D8D8F] mt-1">
            Why procurement heads and admin managers migrate to our unified corporate governance.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#5A5560]/60 bg-[#2E2134]">
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#9D8D8F] w-1/4">
                Operational Factor
              </th>
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#9B786F] bg-[#392A40]/70 w-3/8">
                ✕ Traditional Local Rental Desks
              </th>
              <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#FAED26] bg-[#46344E]/70 w-3/8">
                ✓ Speedways Enterprise Platform
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#5A5560]/40">
            {comparisonItems.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <tr key={idx} className="hover:bg-[#392A40]/50 transition-colors">
                  <td className="py-4 px-6 font-bold text-[#F5F2F5] flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#46344E] border border-[#5A5560] flex items-center justify-center shrink-0">
                      <IconComp className="w-4 h-4 text-[#FAED26]" />
                    </div>
                    <span>{item.metric}</span>
                  </td>
                  <td className="py-4 px-6 text-xs text-[#9D8D8F] bg-[#392A40]/30">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-[#9B786F] shrink-0 mt-0.5" />
                      <span>{item.traditional}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-xs font-medium text-[#F5F2F5] bg-[#46344E]/40">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                      <span>{item.speedways}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
