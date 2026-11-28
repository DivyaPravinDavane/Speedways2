import React from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import SymbolBadge from "@/components/SymbolBadge";
import {
  Crown,
  CalendarCheck,
  ShieldCheck,
  CheckCircle2,
  Plane,
  ArrowRight,
  PhoneCall,
  UserCheck,
  FileLock2,
  Building2,
  Check,
  Star,
} from "lucide-react";

export const metadata = {
  title: "VIP Movement, Luxury Fleet & MICE Events | Speedways",
  description:
    "White-glove chauffeur mobility for C-suite executives, visiting board directors, international delegations, and large-scale corporate conferences & MICE summits.",
};

export default function VipLuxuryEventsPage() {
  const vipPillars = [
    {
      title: "Board & CXO Delegations",
      desc: "Mercedes-Benz E-Class, BMW 5 Series, Audi A6, and Toyota Fortuners in flawless showroom condition.",
      icon: Crown,
      tag: "Flagship Luxury",
    },
    {
      title: "Elite Chauffeur Etiquette",
      desc: "English-speaking, corporate groomed chauffeurs trained in executive discretion and defensive driving.",
      icon: UserCheck,
      tag: "Trained Protocol",
    },
    {
      title: "Strict Confidentiality & NDA",
      desc: "Every VIP chauffeur operates under signed non-disclosure agreements, safeguarding boardroom privacy.",
      icon: FileLock2,
      tag: "100% NDA Sign-Off",
    },
    {
      title: "On-Site MICE Transport Desk",
      desc: "Physical event desks at convention centers and airports to coordinate mass attendee shuttles in real time.",
      icon: CalendarCheck,
      tag: "Mass Coordination",
    },
  ];

  const protocolChecklist = [
    "Pre-trip deep sanitation & vacuum inspection 60 minutes prior",
    "Chauffeur in clean formal dark suit, tie & company credentials",
    "Complimentary premium bottled water, fresh tissue box & mints",
    "Universal fast chargers (USB-C, Lightning & Wireless)",
    "Cabin air conditioning pre-cooled to 21°C",
    "Zero mobile phone usage, radio or conversation unless prompted",
    "Smooth defensive driving avoiding harsh acceleration or stops",
    "Dedicated backup luxury vehicle on immediate standby",
  ];

  const eventCapabilities = [
    {
      title: "Annual General Meetings (AGM)",
      desc: "Simultaneous deployment of 20 to 50+ luxury sedans and premium MUVs to ferry board directors, institutional investors, and leadership teams.",
      stats: "20 - 50+ Cabs",
    },
    {
      title: "International Corporate Summits",
      desc: "Coordinated flight arrivals across international terminals with dedicated paging desks, baggage marshals, and direct convoy transit to 5-star hotels.",
      stats: "Meet & Greet Paging",
    },
    {
      title: "Corporate Offsites & Delegations",
      desc: "Executive 13-seater and 26-seater Tempo Travellers and Volvo coaches equipped with reclining seats for high-comfort interstate retreats.",
      stats: "13 - 45 Seater Coaches",
    },
  ];

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: "VIP Movement & MICE Summits" },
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
                <Crown className="w-3.5 h-3.5 text-[#FAED26]" />
                Executive Protocol &amp; Event Logistics
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#392A40] text-[#F5F2F5] border border-[#5A5560] text-xs font-semibold">
                <ShieldCheck className="w-3 h-3 text-[#FAED26]" />
                White-Glove Chauffeur Fleet
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
              Executive VIP Movement,{" "}
              <span className="text-[#FAED26]">Luxury Fleet &amp; MICE Summits</span>
            </h1>

            <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
              Discreet, white-glove chauffeur mobility engineered for visiting CXOs, international board members, and large-scale corporate summits across India.
            </p>

            {/* Quick Live Telemetry Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#F5F2F5]">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Crown className="w-4 h-4 text-[#FAED26]" />
                <span>Mercedes, BMW, Audi &amp; Fortuner</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <ShieldCheck className="w-4 h-4 text-[#FAED26]" />
                <span>100% Signed Chauffeur NDAs</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Building2 className="w-4 h-4 text-[#FAED26]" />
                <span>On-Site MICE Transport Desks</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                <Plane className="w-4 h-4 text-[#FAED26]" />
                <span>Curbside Airport Staging</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Lineup Showcase: Convention Center Fleet */}
      <section className="py-12 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134] relative group">
            <Image
              src="/images/vip-fleet-lineup.jpg"
              alt="Lineup of luxury Mercedes-Benz and BMW corporate fleet outside International Corporate Convention Centre"
              width={1200}
              height={550}
              className="w-full h-auto object-cover cinematic-photo-grade group-hover:scale-102 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/25 to-transparent pointer-events-none" />
            <div className="sm:absolute sm:bottom-6 sm:left-6 sm:right-6 bg-[#2E2134]/90 backdrop-blur-md text-[#F5F2F5] p-5 sm:rounded-xl border-t sm:border border-[#FAED26]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FAED26]">
                  Prestige Mobility Fleet
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                  Corporate Summit &amp; MICE Coordination Desk
                </h3>
                <p className="text-xs text-[#9D8D8F] mt-0.5">
                  Deployment of 10 to 100+ luxury sedans, Innova Crystas, and executive coaches simultaneously.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-5 py-3 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider transition-colors shrink-0 shadow-md"
              >
                Inquire For Summit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-16 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vipPillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#392A40] p-7 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <SymbolBadge icon={IconComp} size="md" />
                      <span className="text-[10px] font-bold text-[#FAED26] bg-[#2E2134] px-2.5 py-1 rounded border border-[#FAED26]/35">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 group-hover:text-[#FAED26] transition-colors tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#5A5560]/40 text-[11px] font-bold text-[#FAED26] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>White-Glove Standard</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chauffeur Protocol Checklist & Luxury Interior Showcase */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded inline-block">
                White-Glove Standards
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                The Speedways 8-Point VIP Protocol Checklist
              </h2>
              <p className="text-[#9D8D8F] text-sm sm:text-base leading-relaxed">
                When carrying your highest-profile stakeholders, there is zero tolerance for errors. Our dedicated VIP chauffeurs follow an uncompromising pre-trip protocol.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {protocolChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#F5F2F5] p-3.5 rounded-xl bg-[#2E2134] border border-[#5A5560]/60">
                    <Check className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/40 bg-[#2E2134] relative group">
                <Image
                  src="/images/sedan-interior.jpg"
                  alt="Executive passenger relaxing in luxury leather interior working on tablet with telemetry"
                  width={650}
                  height={450}
                  className="w-full h-auto object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 right-4 bg-[#2E2134]/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-[#FAED26]/45 text-xs font-bold text-[#FAED26] shadow-md flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-[#FAED26] text-[#FAED26]" />
                  <span>First-Class Cabin Standard</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MICE & Large Scale Event Fleet Coordination */}
      <section className="py-20 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
              MICE Summits &amp; Delegations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Flawless Fleet Orchestration for High-Volume Events
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              From global summits at Bharat Mandapam / Jio World Convention Centre to private offsites, our specialized event desk manages complex logistics.
            </p>
          </div>

          {/* MICE Delegation Coach Fleet Visual Showcase */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134] relative group">
            <Image
              src="/images/mice-fleet.jpg"
              alt="Speedways MICE Coach Fleet and Executive Delegation Vans Lineup"
              width={1200}
              height={500}
              className="w-full h-[280px] sm:h-[380px] md:h-[440px] object-cover cinematic-photo-grade group-hover:scale-102 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-[#F5F2F5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="bg-[#2E2134]/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#FAED26]/35">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FAED26] block">
                  Large-Scale Event Deployment
                </span>
                <span className="text-sm font-semibold text-[#F5F2F5]">
                  Luxury Tempo Travellers, Volvo Coaches &amp; VIP Convoy Staging
                </span>
              </div>
              <span className="px-3.5 py-2 rounded-lg bg-[#FAED26] text-[#2E2134] font-bold text-xs shadow-md">
                10 to 100+ Cabs Synchronized
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {eventCapabilities.map((event, idx) => (
              <div
                key={idx}
                className="bg-[#2E2134] p-7 rounded-2xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center font-extrabold text-sm">
                      0{idx + 1}
                    </div>
                    <span className="text-xs font-bold text-[#FAED26] bg-[#46344E] px-2.5 py-1 rounded border border-[#FAED26]/35">
                      {event.stats}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-[#2E2134] rounded-xl border border-[#FAED26]/35 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                Planning an upcoming corporate conference or AGM?
              </h4>
              <p className="text-xs text-[#9D8D8F] mt-0.5">
                Our event logistics team provides a dedicated on-site coordinator and digital manifest tracking.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider shadow-sm transition-all shrink-0 cursor-pointer"
            >
              <span>Consult Event Coordinator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-16 bg-[#2E2134] text-center border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Book Executive VIP Mobility
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base">
              Contact our executive desk for Mercedes, BMW, Audi, and Innova Crysta allocations with guaranteed lead times.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all cursor-pointer"
              >
                <span>Reserve VIP Vehicle</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:9820630817"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-semibold text-sm border border-[#FAED26]/55 transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call 9820630817</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
