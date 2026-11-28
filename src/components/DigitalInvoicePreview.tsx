"use client";

import React, { useState } from "react";
import {
  MapPin,
  CheckCircle2,
  Clock,
  QrCode,
  ShieldCheck,
  ExternalLink,
  Navigation,
} from "lucide-react";

export default function DigitalInvoicePreview() {
  const [activeTab, setActiveTab] = useState<"invoice" | "gpsRoute">("invoice");
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyInvoiceNumber = () => {
    navigator.clipboard.writeText("SW-INV-2024-BOM-88492");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-[#2E2134] rounded-2xl border border-[#5A5560]/60 shadow-[0_22px_50px_-14px_rgba(18,10,24,0.85)] overflow-hidden">
      {/* Top Header Bar of the Mockup Window */}
      <div className="bg-[#221728] text-[#F5F2F5] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#5A5560]/50">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#9B786F] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#FAED26] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#9D8D8F] inline-block" />
          </div>
          <span className="text-xs text-[#9D8D8F] font-mono pl-2 border-l border-[#5A5560]">
            portal.speedways.in/invoice/SW-INV-2024-BOM-88492
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-[#392A40] p-0.5 rounded-lg text-xs font-semibold border border-[#5A5560]/60">
            <button
              type="button"
              onClick={() => setActiveTab("invoice")}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === "invoice"
                  ? "bg-[#FAED26] text-[#2E2134] font-bold"
                  : "text-[#9D8D8F] hover:text-[#F5F2F5]"
              }`}
            >
              e-Invoice &amp; Duty Slip
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("gpsRoute")}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer flex items-center gap-1 ${
                activeTab === "gpsRoute"
                  ? "bg-[#FAED26] text-[#2E2134] font-bold"
                  : "text-[#9D8D8F] hover:text-[#F5F2F5]"
              }`}
            >
              <Navigation className="w-3 h-3" />
              <span>GPS Route &amp; Map</span>
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopyInvoiceNumber}
            className="px-2.5 py-1 rounded-lg bg-[#46344E] hover:bg-[#5A5560] text-[#FAED26] text-xs font-mono border border-[#5A5560] transition-colors cursor-pointer"
            title="Copy Invoice ID"
          >
            {isCopied ? "✓ Copied" : "#88492"}
          </button>
        </div>
      </div>

      {/* Main Invoice Preview Card */}
      <div className="p-6 sm:p-8">
        {activeTab === "invoice" ? (
          <div className="space-y-6">
            {/* Invoice Top Branding */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#5A5560]/50">
              <div className="space-y-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/speedways-wordmark.png"
                  alt="Speedways Fleet & Travel Management"
                  className="h-6 w-auto object-contain brightness-0 invert"
                />
                <div className="text-[11px] text-[#F5F2F5] font-medium">
                  SPEEDWAYS FLEET &amp; TRAVEL MANAGEMENT PVT. LTD.
                </div>
                <div className="text-[10px] text-[#9D8D8F] font-mono">
                  GSTIN: 27AABCS8891M1Z4 • PAN: AABCS8891M • SAC Code: 996601
                </div>
              </div>

              <div className="text-left sm:text-right space-y-0.5">
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#FAED26] text-[#2E2134] font-bold text-[10px] uppercase tracking-wider mb-1">
                  100% Tax Compliant (5% GST)
                </span>
                <div className="text-base font-black text-[#F5F2F5] font-mono">
                  SW-INV-2024-BOM-88492
                </div>
                <div className="text-xs text-[#9D8D8F]">Duty Date: 14 Oct 2024 • Dispatch Hub: Mumbai</div>
              </div>
            </div>

            {/* Trip Particulars Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#392A40] border border-[#5A5560]/50 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9D8D8F] block">Corporate Client</span>
                <strong className="text-[#F5F2F5] font-bold">Tata Steel Ltd.</strong>
                <span className="text-[10px] text-[#9D8D8F] block">Cost Center: CC-CORP-409</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9D8D8F] block">Passenger</span>
                <strong className="text-[#F5F2F5] font-bold">Dr. V. Ramanathan</strong>
                <span className="text-[10px] text-[#9D8D8F] block">VP - Global Procurement</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9D8D8F] block">Allocated Vehicle</span>
                <strong className="text-[#F5F2F5] font-bold">Toyota Innova Hycross</strong>
                <span className="text-[10px] text-[#9D8D8F] font-mono block">MH 01 DX 4920 (Hybrid)</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9D8D8F] block">Verified Chauffeur</span>
                <strong className="text-[#F5F2F5] font-bold flex items-center gap-1">
                  Rajesh Kumar
                  <CheckCircle2 className="w-3 h-3 text-[#FAED26]" />
                </strong>
                <span className="text-[10px] text-[#FAED26] block font-semibold">Police Cleared #MH-PV-8831</span>
              </div>
            </div>

            {/* Digital Duty Slip & GPS Log */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#392A40] border border-[#FAED26]/30 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#F5F2F5] border-b border-[#5A5560]/50 pb-2">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FAED26]" />
                    e-DTR Trip Telemetry Summary
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#FAED26] text-[#2E2134] font-mono font-bold">
                    OTP Verified
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-[#9D8D8F] block">Start Reading (OTP #4928)</span>
                    <strong className="text-[#F5F2F5] font-mono font-bold block">08:30 AM • 42,100 KM</strong>
                    <span className="text-[10px] text-[#9D8D8F]">Mumbai Airport T2 VIP Gate</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#9D8D8F] block">Close Reading (OTP #7104)</span>
                    <strong className="text-[#F5F2F5] font-mono font-bold block">05:45 PM • 42,215 KM</strong>
                    <span className="text-[10px] text-[#9D8D8F]">BKC Corporate Tower C</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#5A5560]/50 flex items-center justify-between text-xs text-[#9D8D8F] font-semibold">
                  <span>Duration: <strong className="text-[#F5F2F5] font-mono">9h 15m</strong></span>
                  <span>Distance: <strong className="text-[#F5F2F5] font-mono">115 KM</strong></span>
                  <span className="text-[#FAED26] font-bold">Zero Route Deviation</span>
                </div>
              </div>

              {/* Embedded Route Snapshot */}
              <div
                onClick={() => setActiveTab("gpsRoute")}
                className="relative rounded-xl overflow-hidden border border-[#5A5560] hover:border-[#FAED26] bg-[#221728] p-4 text-[#F5F2F5] cursor-pointer group flex flex-col justify-between transition-colors"
              >
                <div className="flex items-center justify-between z-10">
                  <span className="text-xs font-bold flex items-center gap-1.5 text-[#FAED26]">
                    <Navigation className="w-3.5 h-3.5" />
                    AIS-140 GPS Route Polyline
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#46344E] group-hover:bg-[#FAED26] text-[#F5F2F5] group-hover:text-[#2E2134] font-bold transition-colors flex items-center gap-1">
                    <span>Enlarge Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>

                {/* Stylized vector map graphic */}
                <div className="py-4 my-auto">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#F5F2F5]">
                    <span className="flex items-center gap-1 text-[#FAED26]">
                      <span className="w-2 h-2 rounded-full bg-[#FAED26] animate-ping inline-block" />
                      T2 Airport (08:30)
                    </span>
                    <span className="text-[#5A5560]">•••• WE Highway ••••</span>
                    <span className="text-[#9B786F]">Sea Link (09:15)</span>
                    <span className="text-[#5A5560]">••••</span>
                    <span className="flex items-center gap-1 text-[#F5F2F5]">
                      <MapPin className="w-3 h-3 text-[#FAED26]" />
                      BKC HQ (17:45)
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[#392A40] overflow-hidden relative">
                    <div className="h-full bg-gradient-to-r from-[#FAED26] via-[#9B786F] to-[#FAED26] w-full" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-[#9D8D8F] z-10 pt-2 border-t border-[#5A5560]/40">
                  <span>Average Speed: 42 km/h (No Overspeed)</span>
                  <span className="text-[#FAED26] font-mono">100% Geofence Compliant</span>
                </div>
              </div>
            </div>

            {/* Itemized Commercial Table */}
            <div className="border border-[#5A5560]/60 rounded-xl overflow-hidden overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#261A2C] text-[#FAED26] uppercase font-bold text-[10px] tracking-wider border-b border-[#5A5560]/60">
                  <tr>
                    <th className="py-2.5 px-4">Billing Item / Tariff Component</th>
                    <th className="py-2.5 px-4 text-center">Basis</th>
                    <th className="py-2.5 px-4 text-center">Units</th>
                    <th className="py-2.5 px-4 text-right">Rate (₹)</th>
                    <th className="py-2.5 px-4 text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#5A5560]/35 text-[#F5F2F5] font-medium bg-[#392A40]/50">
                  <tr>
                    <td className="py-2.5 px-4">
                      <strong className="block text-[#F5F2F5] font-semibold">Base Corporate Package (8 Hrs / 80 KMs)</strong>
                      <span className="text-[10px] text-[#9D8D8F]">Toyota Innova Hycross • Executive Chauffeur</span>
                    </td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">Daily Slab</td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">1 Day</td>
                    <td className="py-2.5 px-4 text-right font-mono">2,800.00</td>
                    <td className="py-2.5 px-4 text-right font-mono font-bold">2,800.00</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4">
                      <span>Extra Distance Covered (115 km - 80 km)</span>
                    </td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">Per KM</td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">35 KM</td>
                    <td className="py-2.5 px-4 text-right font-mono">22.00</td>
                    <td className="py-2.5 px-4 text-right font-mono">770.00</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4">
                      <span>Extra Hours Elapsed (9.25 hrs - 8.00 hrs)</span>
                    </td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">Per Hour</td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">1.25 Hrs</td>
                    <td className="py-2.5 px-4 text-right font-mono">250.00</td>
                    <td className="py-2.5 px-4 text-right font-mono">312.50</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4">
                      <span className="flex items-center gap-1">
                        Fastag Toll &amp; Parking (Bandra-Worli Sea Link e-Receipt auto-captured)
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">Actuals</td>
                    <td className="py-2.5 px-4 text-center text-[#9D8D8F]">1 Pass</td>
                    <td className="py-2.5 px-4 text-right font-mono">230.00</td>
                    <td className="py-2.5 px-4 text-right font-mono">230.00</td>
                  </tr>
                </tbody>
                <tfoot className="bg-[#261A2C] border-t border-[#5A5560]/60 text-xs">
                  <tr>
                    <td colSpan={3} className="py-2 px-4 text-right text-[#9D8D8F] font-medium">
                      Subtotal (Taxable Value):
                    </td>
                    <td colSpan={2} className="py-2 px-4 text-right font-mono font-bold text-[#F5F2F5]">
                      ₹ 4,112.50
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="py-1 px-4 text-right text-[#9D8D8F]">
                      CGST @ 2.5%:
                    </td>
                    <td colSpan={2} className="py-1 px-4 text-right font-mono text-[#9D8D8F]">
                      ₹ 97.06
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="py-1 px-4 text-right text-[#9D8D8F]">
                      SGST @ 2.5%:
                    </td>
                    <td colSpan={2} className="py-1 px-4 text-right font-mono text-[#9D8D8F]">
                      ₹ 97.06
                    </td>
                  </tr>
                  <tr className="bg-[#46344E] border-t border-[#FAED26]/40">
                    <td colSpan={3} className="py-3 px-4 text-right font-bold text-[#F5F2F5]">
                      Total Invoice Payable (5% GST Compliant):
                    </td>
                    <td colSpan={2} className="py-3 px-4 text-right font-mono font-black text-[#FAED26] text-sm">
                      ₹ 4,306.62
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Bottom Footer Verification Stamp */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#5A5560]/50 text-xs text-[#9D8D8F]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#392A40] flex items-center justify-center text-[#FAED26] font-mono text-xs border border-[#5A5560]">
                  <QrCode className="w-5 h-5 text-[#FAED26]" />
                </div>
                <div>
                  <div className="font-bold text-[#F5F2F5]">Govt. e-Invoice IRN Verified</div>
                  <div className="text-[10px] font-mono text-[#9D8D8F]">
                    IRN: 8a42f6...e190 | Digital Sign: Speedways Cloud System
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#FAED26] text-[#2E2134] text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E2134]" />
                  Audited &amp; Approved
                </span>
                <span className="text-[#9D8D8F] font-mono text-[11px]">ERP/SAP Ready</span>
              </div>
            </div>
          </div>
        ) : (
          /* GPS MAP & ROUTE VIEW */
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-[#F5F2F5] flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#FAED26]" />
                  Continuous AIS-140 GPS Route Replay &amp; Telemetry Trace
                </h4>
                <p className="text-xs text-[#9D8D8F] mt-0.5">
                  Trip ID: SW-TRIP-74921 • Chauffeur: Rajesh Kumar • Vehicle: MH 01 DX 4920
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("invoice")}
                className="px-3 py-1.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] text-xs font-bold border border-[#5A5560] transition-colors cursor-pointer"
              >
                ← Back to Invoice
              </button>
            </div>

            {/* Simulated Live Route Map Box */}
            <div className="relative rounded-xl bg-[#221728] border border-[#5A5560]/60 p-6 text-[#F5F2F5] min-h-[340px] flex flex-col justify-between overflow-hidden">
              {/* Background Map Grid Graphic */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(#FAED26 1px, transparent 1px), radial-gradient(#9D8D8F 1px, #221728 1px)",
                  backgroundSize: "28px 28px",
                  backgroundPosition: "0 0, 14px 14px",
                }}
              />

              {/* Map Route SVG Illustration */}
              <div className="relative z-10 w-full max-w-2xl mx-auto my-4">
                <svg
                  viewBox="0 0 600 180"
                  className="w-full h-auto drop-shadow-[0_0_12px_rgba(250,237,38,0.35)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Road backdrop */}
                  <path
                    d="M 30 140 Q 120 40, 220 100 T 380 70 T 570 40"
                    stroke="#46344E"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  {/* Active Yellow Travel Polyline */}
                  <path
                    d="M 30 140 Q 120 40, 220 100 T 380 70 T 570 40"
                    stroke="#FAED26"
                    strokeWidth="4"
                    strokeDasharray="6 4"
                    strokeLinecap="round"
                  />

                  {/* Point 1: Pickup */}
                  <circle cx="30" cy="140" r="8" fill="#FAED26" />
                  <circle cx="30" cy="140" r="14" stroke="#FAED26" strokeWidth="2" opacity="0.6" />
                  <text x="30" y="170" fill="#FAED26" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    START: Airport T2 (08:30)
                  </text>

                  {/* Waypoint 1 */}
                  <circle cx="220" cy="100" r="5" fill="#9D8D8F" />
                  <text x="220" y="125" fill="#F5F2F5" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    WE Highway (48 km/h)
                  </text>

                  {/* Waypoint 2 */}
                  <circle cx="380" cy="70" r="5" fill="#9B786F" />
                  <text x="380" y="95" fill="#F5F2F5" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Sea Link Toll (Toll Cleared)
                  </text>

                  {/* Point 2: Drop */}
                  <circle cx="570" cy="40" r="8" fill="#9B786F" />
                  <circle cx="570" cy="40" r="14" stroke="#FAED26" strokeWidth="2" opacity="0.7" />
                  <text x="540" y="25" fill="#FAED26" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    DROP: BKC Towers (17:45)
                  </text>
                </svg>
              </div>

              {/* Telemetry Stats Bar */}
              <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#2E2134]/95 border border-[#5A5560]/60 text-xs">
                <div>
                  <span className="text-[10px] text-[#9D8D8F] block">Total GPS Distance</span>
                  <span className="font-mono font-bold text-[#FAED26] text-sm">115.42 KM</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#9D8D8F] block">Max Speed Recorded</span>
                  <span className="font-mono font-bold text-[#F5F2F5] text-sm">62 KM/H (Limit: 80)</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#9D8D8F] block">Geofence Compliance</span>
                  <span className="font-mono font-bold text-[#FAED26] text-sm">100% On-Track</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#9D8D8F] block">SOS / Panic Triggers</span>
                  <span className="font-mono font-bold text-[#F5F2F5] text-sm">0 (Normal)</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 text-xs text-[#9D8D8F] flex items-center justify-between">
              <span>
                💡 Every digital invoice generated through Speedways is permanently attached with this exact GPS breadcrumb trail and toll metadata.
              </span>
              <button
                type="button"
                onClick={() => setActiveTab("invoice")}
                className="text-[#FAED26] font-bold hover:underline shrink-0 ml-4 cursor-pointer"
              >
                View Duty Slip &amp; Cost Breakdown →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
