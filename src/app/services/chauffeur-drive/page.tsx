import React from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import SymbolBadge from "@/components/SymbolBadge";
import {
  Car,
  Plane,
  Clock,
  Navigation,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Percent,
  MapPin,
  ArrowRight,
  Fuel,
  CreditCard,
  Check,
} from "lucide-react";

export const metadata = {
  title: "Corporate Car Rental, Airport & Outstation | Speedways",
  description:
    "Enterprise chauffeur-driven mobility solutions: airport transfers, local 4h/8h packages, intercity outstation routes, and long-term fixed leases with 5% GST billing.",
};

export default function ChauffeurDrivePage() {
  const packages = [
    {
      title: "Airport Transfer across India",
      badge: "Flight-Tracked",
      sub: "Terminal Pickups & Drop-offs Across India",
      icon: Plane,
      features: [
        "Live flight delay monitoring",
        "Chauffeur reports 15 mins prior to touchdown",
        "Terminal meet & greet with placard",
        "Zero wait penalty on flight delay",
        "Automated toll & parking capture",
      ],
      idealFor: "Domestic & international business delegates, leadership travel",
    },
    {
      title: "Local Half-Day",
      badge: "4 Hours / 40 KM",
      sub: "City Transit & Client Meetings",
      icon: Clock,
      features: [
        "Dedicated chauffeur & car at disposal",
        "Multiple intermediate corporate stops",
        "Transparent extra km & hr pricing",
        "Digital trip start/end with OTP",
        "Morning or afternoon schedules",
      ],
      idealFor: "Client visits, vendor inspections, local executive errands",
    },
    {
      title: "Local Full-Day",
      badge: "8 Hours / 80 KM",
      sub: "All-Day Corporate Disposal",
      icon: Car,
      features: [
        "Full working day vehicle allocation",
        "Flexible citywide itinerary",
        "Digital duty slip via our technology platform",
        "Chauffeur meal allowance included",
        "Seamless extended hour support",
      ],
      idealFor: "Visiting delegations, board committee tours, full-day meetings",
    },
    {
      title: "Intercity Outstation",
      badge: "Standardized Outstation",
      sub: "Cross-City Industrial Travel",
      icon: Navigation,
      features: [
        "Transparent 250 / 300 km daily benchmark",
        "Highway-certified senior chauffeurs",
        "Toll, state taxes & night fees itemized",
        "High-comfort dual AC sedans & MUVs",
        "24×7 GPS Command Centre tracking",
      ],
      idealFor: "Plant visits, multi-branch factory audits, regional tours",
    },
  ];

  const longTermFeatures = [
    {
      title: "Dedicated Vehicle & Chauffeur",
      desc: "Brand new or pristine car assigned exclusively to your CXO with a full-time verified chauffeur.",
    },
    {
      title: "100% Maintenance & Insurance",
      desc: "Comprehensive insurance, scheduled maintenance, tires, and road tax covered by Speedways.",
    },
    {
      title: "Zero-Downtime Replacement",
      desc: "In event of servicing, a replacement vehicle of identical or higher tier is deployed in 2 hours.",
    },
    {
      title: "Consolidated Monthly MIS",
      desc: "Single monthly invoice with standardized 5% GST corporate billing, replacing asset depreciation and fleet maintenance hassles.",
    },
  ];

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: "Corporate Car Rental & Outstation" },
          ]}
        />
      </div>

      {/* Header Banner */}
      <section className="py-14 md:py-20 border-b border-[#FAED26]/25 bg-[#46344E] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                <Car className="w-3.5 h-3.5 text-[#FAED26]" />
                Chauffeur-Driven Enterprise Mobility
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#392A40] text-[#F5F2F5] border border-[#5A5560] text-xs font-semibold">
                <MapPin className="w-3 h-3 text-[#FAED26]" />
                Spot &amp; Daily Rentals Across 185+ Cities
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
              Corporate Car Rental,{" "}
              <span className="text-[#FAED26]">Airport &amp; Outstation Mobility</span>
            </h1>

            <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
              Standardized spot rentals, hourly in-city disposals, and highway intercity routes across 185+ cities. Governed by transparent tariffs, 5% GST billing, and 24×7 command centre oversight.
            </p>

            {/* Quick Live Telemetry Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#F5F2F5]">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Plane className="w-4 h-4 text-[#FAED26]" />
                <span>Flight Delay Tracking</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Clock className="w-4 h-4 text-[#FAED26]" />
                <span>4h / 8h Local Disposals</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <ShieldCheck className="w-4 h-4 text-[#FAED26]" />
                <span>Verified Chauffeurs</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <CreditCard className="w-4 h-4 text-[#FAED26]" />
                <span>100% Compliant 5% GST Billing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase: Airport Arrival Chauffeur Hero */}
      <section className="py-12 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/40 bg-[#2E2134] relative group">
                <Image
                  src="/images/airport-chauffeur.jpg"
                  alt="Corporate Chauffeur greeting executive at airport terminal with Toyota Innova Hycross"
                  width={800}
                  height={480}
                  className="w-full h-auto object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134]/75 via-[#46344E]/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 bg-[#2E2134]/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-[#FAED26]/45 text-xs font-bold text-[#FAED26] shadow-md">
                  VIP Terminal Paging &amp; Zero-Wait Transfer Desk
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                Executive Airport Arrival
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.08]">
                Punctual, Stress-Free Airport Mobility Nationwide
              </h2>
              <p className="text-sm text-[#9D8D8F] leading-relaxed">
                Never leave your visiting executives waiting at terminal curbs. Our automated flight tracking system syncs with real-time airport schedules, deploying vetted chauffeurs with personalized paging boards.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-extrabold text-xs shrink-0">
                    01
                  </div>
                  <div className="text-xs font-semibold text-[#F5F2F5]">
                    Chauffeur reports 15 minutes prior to scheduled flight touchdown
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-extrabold text-xs shrink-0">
                    02
                  </div>
                  <div className="text-xs font-semibold text-[#F5F2F5]">
                    Live SMS &amp; WhatsApp dispatch with driver name, phone &amp; vehicle registration
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-extrabold text-xs shrink-0">
                    03
                  </div>
                  <div className="text-xs font-semibold text-[#F5F2F5]">
                    Contactless digital duty slip closure with exact toll &amp; parking upload
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Rental Packages Grid */}
      <section className="py-16 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Structured Tariff Packages
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Standardized City &amp; Highway Packages
            </h2>
            <p className="text-[#9D8D8F] text-sm mt-2">
              Clear benchmarks engineered to simplify travel desk approvals and eradicate billing disputes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, idx) => {
              const IconComp = pkg.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#392A40] p-6 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <SymbolBadge icon={IconComp} size="sm" />
                      <span className="text-[11px] font-bold text-[#FAED26] bg-[#2E2134] px-2.5 py-1 rounded border border-[#FAED26]/35">
                        {pkg.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors tracking-wide">
                      {pkg.title}
                    </h3>
                    <div className="text-xs font-semibold text-[#9B786F] mb-4">
                      {pkg.sub}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#5A5560]/40">
                      {pkg.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-[#F5F2F5]/90">
                          <Check className="w-3.5 h-3.5 text-[#FAED26] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 mt-6 border-t border-[#5A5560]/40">
                    <div className="text-[11px] text-[#9D8D8F] bg-[#2E2134] p-3 rounded-lg border border-[#5A5560]/50">
                      <strong className="text-[#FAED26] block font-semibold mb-0.5 uppercase tracking-wider text-[10px]">Ideal for:</strong>
                      {pkg.idealFor}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Long-Term Fixed Leases (LTR) Module */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2E2134] border border-[#FAED26]/35 rounded-2xl p-8 lg:p-12 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#46344E] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                  Executive Dedicated Mobility
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                  Long-Term Rentals &amp; Leases (LTR)
                </h2>
                <p className="text-sm text-[#9D8D8F] leading-relaxed">
                  Eliminate capital expenditure and asset depreciation with Speedways Long-Term Lease program. We supply executive vehicles and vetted chauffeurs on 1 to Any years enterprise contracts.
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all cursor-pointer"
                  >
                    <span>Request LTR Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {longTermFeatures.map((feat, idx) => (
                  <div key={idx} className="bg-[#392A40] p-5 rounded-xl border border-[#5A5560]/60">
                    <h3 className="text-sm font-bold text-[#F5F2F5] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FAED26] shrink-0" />
                      <span>{feat.title}</span>
                    </h3>
                    <p className="text-xs text-[#9D8D8F] mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Executive Cabin Showcase */}
            <div className="mt-8 pt-8 border-t border-[#5A5560]/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative h-56 sm:h-64 rounded-xl overflow-hidden bg-[#221728] border border-[#5A5560]/60 group">
                <Image
                  src="/images/sedan-interior.jpg"
                  alt="Executive Sedan Interior for Long-Term Corporate Leases"
                  fill
                  className="object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 text-[#F5F2F5]">
                  <span className="text-[11px] font-bold text-[#FAED26] uppercase tracking-wider block">Dedicated Executive Vehicle</span>
                  <span className="text-xs font-semibold">Premium dual-zone climate, mobile charging &amp; verified chauffeur</span>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                  Zero Maintenance Hassles, 100% Tax Deductible OPEX
                </h3>
                <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                  Avoid vehicle acquisition capital expenditure, road tax registration, insurance renewals, and driver management. Speedways supplies brand-new or pristine vehicles with comprehensive monthly consolidated billing.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="px-3 py-1 rounded-lg bg-[#392A40] border border-[#FAED26]/35 text-[#FAED26]">
                    Toyota Hycross, Ciaz, City, Fortuner &amp; Mercedes
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#392A40] border border-[#FAED26]/35 text-[#FAED26]">
                    2-Hour Replacement Vehicle SLA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial & Billing Clarity (5% GST Model) */}
      <section className="py-20 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Financial Integrity &amp; Statutory Compliance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Commercial Transparency &amp; The 5% GST Model
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Procurement teams appreciate our straightforward rate matrices and zero-surprise billing practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#2E2134] p-7 rounded-2xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow transition-all group">
              <SymbolBadge icon={Percent} size="md" className="mb-4" />
              <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                5% GST Corporate Structure
              </h3>
              <p className="text-sm text-[#9D8D8F] leading-relaxed">
                Speedways operates on the compliant 5% GST corporate billing structure across India, allowing corporations clean audit trails, predictable budgeting, and direct tax compliance.
              </p>
            </div>

            <div className="bg-[#2E2134] p-7 rounded-2xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow transition-all group">
              <SymbolBadge icon={Fuel} size="md" className="mb-4" />
              <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                Transparent Fuel Adjustment Formula
              </h3>
              <p className="text-sm text-[#9D8D8F] leading-relaxed">
                For contract accounts, fuel escalation or de-escalation is calculated strictly on government-notified fuel rate changes via a clear mathematical formula agreed in the master service agreement.
              </p>
            </div>

            <div className="bg-[#2E2134] p-7 rounded-2xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow transition-all group">
              <SymbolBadge icon={FileText} size="md" className="mb-4" />
              <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                Digital Duty Slip Verification
              </h3>
              <p className="text-sm text-[#9D8D8F] leading-relaxed">
                Every kilometer logged is GPS-stamped through our technology platform. Toll receipts and parking tickets are electronically uploaded with no manual alterations or inflated invoices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#2E2134] text-center border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Need Corporate Rate Cards for Your City?
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base">
              Get an instant rate matrix for economy sedans, executive sedans, Innova Crystas, or luxury vehicles tailored to your monthly trip volume.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all cursor-pointer"
              >
                <span>Request Rate Card</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-semibold text-sm border border-[#FAED26]/55 transition-colors"
              >
                <span>Explore All Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
