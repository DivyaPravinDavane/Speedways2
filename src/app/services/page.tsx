"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import SpeedwaysInfoCards from "@/components/SpeedwaysInfoCards";
import {
  Compass,
  Plane,
  Clock,
  Navigation,
  Calendar,
  Users,
  Shield,
  Gem,
  Building,
  Zap,
  HandMetal,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Filter,
  Car,
  MapPin,
  ShieldCheck,
  Radio,
  FileCheck,
  Check,
  X,
  Send,
} from "lucide-react";
import { SERVICES_CATALOG } from "@/data/speedwaysData";

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeInquiryService, setActiveInquiryService] = useState<string | null>(null);
  const [inquiryCity, setInquiryCity] = useState<string>("Mumbai");
  const [inquirySubmitted, setInquirySubmitted] = useState<boolean>(false);

  const categories = [
    { label: "All", count: SERVICES_CATALOG.length },
    { label: "Rental", count: SERVICES_CATALOG.filter((s) => s.category === "Rental").length },
    { label: "Commute", count: SERVICES_CATALOG.filter((s) => s.category === "Commute").length },
    { label: "Executive", count: SERVICES_CATALOG.filter((s) => s.category === "Executive").length },
    { label: "Management", count: SERVICES_CATALOG.filter((s) => s.category === "Management").length },
    { label: "Sustainable", count: SERVICES_CATALOG.filter((s) => s.category === "Sustainable").length },
  ];

  const iconMap: Record<string, React.ElementType> = {
    Compass: Compass,
    Plane: Plane,
    Clock: Clock,
    Navigation: Navigation,
    Calendar: Calendar,
    Users: Users,
    Shield: Shield,
    Gem: Gem,
    Building: Building,
    Zap: Zap,
    HandMetal: HandMetal,
  };

  const serviceImageMap: Record<string, string> = {
    "corporate-car-rental": "/images/corporate-car-rental.jpg",
    "airport-transfers": "/images/airport-chauffeur.jpg",
    "employee-transport": "/images/employee-transit.jpg",
    "monthly-long-term-leasing": "/images/sedan-interior.jpg",
    "vip-cxo-movement": "/images/vip-fleet-lineup.jpg",
    "mice-event-transport": "/images/mice-fleet.jpg",
    "intercity-outstation": "/images/intercity-highway.jpg",
    "fleet-management-services": "/images/command-center.jpg",
    "ev-mobility-solutions": "/images/ev-fleet.jpg",
  };

  const filteredServices =
    selectedCategory === "All"
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((s) => s.category === selectedCategory);

  const slaPillars = [
    {
      title: "Guaranteed Lead Time",
      metric: "2h - 4h",
      desc: "2-hour dispatch for spot corporate bookings in Tier-1 metros; 4-hour pan-India guarantee.",
      icon: Clock,
    },
    {
      title: "7-Point Chauffeur Vetting",
      metric: "100% Verified",
      desc: "Mandatory police background clearance, drug/alcohol screening, and soft-skills certification.",
      icon: ShieldCheck,
    },
    {
      title: "Digital Duty Slips",
      metric: "Zero Paper",
      desc: "GPS timestamps via our technology platform, geofenced passenger OTP start/end, and automated toll capture.",
      icon: FileCheck,
    },
    {
      title: "5% Corporate GST Model",
      metric: "100% Compliant",
      desc: "Standardized 5% corporate GST billing structure with unified monthly consolidated MIS, statutory HSN/SAC codes, and e-invoicing.",
      icon: Building,
    },
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setActiveInquiryService(null);
    }, 2000);
  };

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb Bar */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs items={[{ label: "Services Directory Hub" }]} />
      </div>

      {/* Header Banner */}
      <section className="py-14 md:py-20 border-b border-[#FAED26]/25 bg-[#46344E] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FAED26]" />
                11 Enterprise Mobility Verticals
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#392A40] text-[#F5F2F5] border border-[#5A5560] text-xs font-semibold">
                <Radio className="w-3 h-3 text-[#FAED26] animate-pulse" />
                Live 24×7 Operations Command
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
              Comprehensive{" "}
              <span className="text-[#FAED26]">Corporate Mobility Solutions</span>
            </h1>

            <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
              Every vertical is engineered with standardized corporate SLAs, verified chauffeurs, automated platform telemetry, and compliant 5% GST invoicing across 185+ cities.
            </p>

            {/* Quick Live Telemetry Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#F5F2F5]">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Car className="w-4 h-4 text-[#FAED26]" />
                <span>1,200+ Fleet</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <MapPin className="w-4 h-4 text-[#FAED26]" />
                <span>185+ Managed Cities</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <ShieldCheck className="w-4 h-4 text-[#FAED26]" />
                <span>Documented Background Verified</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Clock className="w-4 h-4 text-[#FAED26]" />
                <span>4h Local Lead Time</span>
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center gap-2 pt-6 border-t border-[#5A5560]/50">
            <span className="text-xs font-bold text-[#9D8D8F] uppercase tracking-wider mr-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#FAED26]" /> Filter by:
            </span>
            {categories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.label
                    ? "bg-[#FAED26] text-[#2E2134] shadow-[0_6px_18px_rgba(250,237,38,0.25)] scale-102"
                    : "bg-[#2E2134] hover:bg-[#392A40] text-[#F5F2F5] border border-[#5A5560]/60"
                }`}
              >
                <span>{cat.label === "All" ? "All Services" : `${cat.label}`}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded font-extrabold ${
                    selectedCategory === cat.label
                      ? "bg-[#2E2134] text-[#FAED26]"
                      : "bg-[#46344E] text-[#FAED26]"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => {
              const IconComp = iconMap[service.iconName] || Compass;
              return (
                <div
                  key={service.id}
                  className="bg-[#2E2134] rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow flex flex-col justify-between group overflow-hidden transition-all duration-300"
                >
                  <div>
                    {/* Service Image Header */}
                    <div className="relative h-52 w-full overflow-hidden bg-[#221728]">
                      <Image
                        src={serviceImageMap[service.id] || "/images/corporate-car-rental.jpg"}
                        alt={service.name}
                        fill
                        className="object-cover cinematic-photo-grade group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

                      <div className="absolute top-3.5 left-3.5">
                        <div className="w-10 h-10 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center shadow-md">
                          <IconComp className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="absolute top-3.5 right-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FAED26] bg-[#2E2134]/90 backdrop-blur-md px-2.5 py-1 rounded border border-[#FAED26]/40">
                          {service.category}
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 left-4 right-4">
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#F5F2F5] tracking-wide drop-shadow-sm group-hover:text-[#FAED26] transition-colors">
                          {service.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-sm text-[#9D8D8F] leading-relaxed">
                        {service.detailedDesc}
                      </p>

                      <div className="mt-4 p-3 rounded-lg bg-[#392A40] border border-[#5A5560]/50 text-xs text-[#9D8D8F]">
                        <strong className="text-[#FAED26] block font-semibold mb-0.5 uppercase tracking-wider text-[10px]">
                          Enterprise Use Case:
                        </strong>
                        <span className="text-[#F5F2F5]/90">{service.audience}</span>
                      </div>

                      <div className="mt-4 space-y-1.5 pt-3 border-t border-[#5A5560]/40">
                        {service.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-[#F5F2F5]/90 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26] shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="px-6 py-4 border-t border-[#5A5560]/40 flex items-center justify-between gap-3 bg-[#261A2C]/60">
                    <Link
                      href={service.link}
                      className="text-xs font-bold text-[#FAED26] hover:underline flex items-center gap-1.5 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Solution Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => setActiveInquiryService(service.name)}
                      className="text-xs font-bold text-[#2E2134] bg-[#FAED26] hover:bg-[#f5e50f] px-3.5 py-2 rounded-lg transition-all cursor-pointer"
                    >
                      Quick Inquiry
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rotating Conic Gradient InfoCards Showcase */}
      <section className="py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Enterprise Mobility Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Featured Corporate Mobility Tiers
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Explore our core pillars featuring interactive rotating borders, verified chauffeur protocols, and zero-compromise executive transport.
            </p>
          </div>

          <SpeedwaysInfoCards />
        </div>
      </section>

      {/* Corporate SLA Assurance Matrix */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Standard Operating Procedures
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Speedways 4-Pillar SLA Guarantee
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Every trip booked across our 185+ city network adheres to rigorous contractual benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {slaPillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#2E2134] p-7 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all group duration-300"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center mb-4 shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-extrabold text-[#FAED26] uppercase tracking-wider mb-1">
                    {pillar.metric}
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep-Dive Dedicated Portals Banner */}
      <section className="py-16 bg-[#392A40] border-t border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2E2134] border border-[#FAED26]/35 rounded-2xl p-8 sm:p-12 shadow-2xl">
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                Deep-Dive Portals
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Looking for Detailed Technical &amp; Operational Specifications?
              </h2>
              <p className="text-[#9D8D8F] text-sm mt-2">
                Explore our dedicated solution pages covering tariff matrices, route optimization algorithms, and C-suite chauffeur protocols.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/services/chauffeur-drive"
                className="bg-[#392A40] p-6 rounded-xl border border-[#5A5560]/60 hover-border-flow transition-all group duration-300"
              >
                <h3 className="font-display text-lg font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors tracking-wide">
                  Corporate Car Rental &amp; Outstation →
                </h3>
                <p className="text-xs text-[#9D8D8F] mt-1.5 leading-relaxed">
                  Airport transfers, 4h/40km, 8h/80km packages, long-term executive fixed leases, and 5% GST billing.
                </p>
              </Link>

              <Link
                href="/services/employee-transport"
                className="bg-[#392A40] p-6 rounded-xl border border-[#5A5560]/60 hover-border-flow transition-all group"
              >
                <h3 className="font-display text-lg font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors tracking-wide">
                  Employee Transport Services (ETS) →
                </h3>
                <p className="text-xs text-[#9D8D8F] mt-1.5 leading-relaxed">
                  Turnkey shift commuting for IT/manufacturing campuses, automated rostering, and women safety escorts.
                </p>
              </Link>

              <Link
                href="/services/vip-luxury-events"
                className="bg-[#392A40] p-6 rounded-xl border border-[#5A5560]/60 hover-border-flow transition-all group"
              >
                <h3 className="font-display text-lg font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors tracking-wide">
                  VIP Movement &amp; MICE Summits →
                </h3>
                <p className="text-xs text-[#9D8D8F] mt-1.5 leading-relaxed">
                  Mercedes, BMW, Audi, Fortuner deployments, protocol-trained chauffeurs, and large-scale MICE transport desks.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Inquiry Modal */}
      {activeInquiryService && (
        <div className="fixed inset-0 z-50 bg-[#1A1120]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#2E2134] rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-[#FAED26]/45 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveInquiryService(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-[#46344E] text-[#F5F2F5] hover:text-[#FAED26] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {inquirySubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#FAED26] text-[#2E2134] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2F5] tracking-wide">Inquiry Logged!</h3>
                <p className="text-xs text-[#9D8D8F]">
                  Our corporate relationship desk will call you shortly regarding <strong className="text-[#FAED26]">{activeInquiryService}</strong>.
                </p>
              </div>
            ) : (
              <div>
                <span className="text-[11px] font-bold text-[#2E2134] uppercase tracking-wider bg-[#FAED26] px-2.5 py-1 rounded inline-block">
                  Rapid Corporate Response
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                  Request Rate Card: {activeInquiryService}
                </h3>
                <p className="text-xs text-[#9D8D8F] mt-1">
                  Specify your city and contact details for an instant quotation.
                </p>

                <form onSubmit={handleInquirySubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#F5F2F5] mb-1">
                      City of Requirement
                    </label>
                    <select
                      value={inquiryCity}
                      onChange={(e) => setInquiryCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#5A5560] text-xs font-medium text-[#F5F2F5] bg-[#261A2C] focus:outline-none focus:border-[#FAED26]"
                    >
                      <option value="Mumbai">Mumbai (Head Office)</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Other">Other (185+ Managed Cities)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#F5F2F5] mb-1">
                      Corporate Email / Phone
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. procurement@company.com or 9820630817"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#5A5560] text-xs font-medium text-[#F5F2F5] placeholder-[#9D8D8F]/70 bg-[#261A2C] focus:outline-none focus:border-[#FAED26]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <a
                      href="tel:9820630817"
                      className="text-xs font-bold text-[#9D8D8F] hover:text-[#FAED26] flex items-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#FAED26]" />
                      <span>Direct: 9820630817</span>
                    </a>

                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Request</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
