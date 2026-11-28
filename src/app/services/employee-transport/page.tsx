import React from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import SymbolBadge from "@/components/SymbolBadge";
import {
  Users,
  ShieldCheck,
  MapPin,
  Clock,
  Radio,
  FileCheck,
  TrendingDown,
  ArrowRight,
  Headphones,
  Bus,
} from "lucide-react";

export const metadata = {
  title: "Employee Transportation Services (ETS) | Speedways",
  description:
    "Turnkey employee commute and shift-based transport management for corporate campuses, IT parks, and manufacturing hubs with dedicated women safety protocols.",
};

export default function EmployeeTransportPage() {
  const etsFeatures = [
    {
      title: "Automated Shift Rostering",
      desc: "Algorithm-based clustering of employee home coordinates to generate optimal routes, reducing travel time by up to 25% and cutting vehicle count.",
      icon: Clock,
    },
    {
      title: "Geofenced Route Tracking",
      desc: "Every vehicle is tracked on active digital maps with automated alerts if a driver deviates from the designated office corridor.",
      icon: MapPin,
    },
    {
      title: "Mobile Boarding OTP",
      desc: "Employees validate entry with a secure OTP code on the driver app, guaranteeing exact attendance records and paperless trip sheets.",
      icon: FileCheck,
    },
    {
      title: "Fleet Scalability & Backup",
      desc: "Access to 4-seater sedans, 6-seater MUVs, 13-seater to 26-seater Tempo Travellers, and 45-seater luxury coaches tailored to shift volume.",
      icon: Bus,
    },
  ];

  const womenSafetyProtocols = [
    {
      title: "First Pick-Up / Last Drop Protocol",
      desc: "A female employee is never the first person to be picked up in an unescorted vehicle before 06:00 AM, nor the last person dropped after 08:00 PM without an escort.",
    },
    {
      title: "Mandatory Security Escort Guard",
      desc: "Deployment of verified security guards inside vehicles carrying female staff during late-night and graveyard shifts (08:00 PM – 06:00 AM).",
    },
    {
      title: "In-Cabin SOS Panic Button",
      desc: "Direct physical emergency push buttons in all ETS fleet vehicles transmitting instant GPS alarms to the 24×7 Command Centre and local police desks.",
    },
    {
      title: "Drop Confirmation Safe Call",
      desc: "Automated or Command Centre tele-executive verification confirming the employee has safely entered their residential premises before the trip is closed.",
    },
  ];

  const adminBenefits = [
    { metric: "22-28%", label: "Average Route Cost Reduction", desc: "Through algorithmic clustering and route consolidation" },
    { metric: "99.8%", label: "Shift On-Time Arrival SLA", desc: "Ensuring zero production or customer support downtime" },
    { metric: "100%", label: "Digital Trip Sheet Reconciliation", desc: "Eliminating manual paper signatures and billing leakages" },
    { metric: "24×7", label: "Dedicated Transport Help Desk", desc: "Immediate resolution for shift change requests and delays" },
  ];

  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: "Employee Transportation (ETS)" },
          ]}
        />
      </div>

      {/* Header Banner with High-Res Fleet Showcase */}
      <section className="py-14 md:py-20 border-b border-[#FAED26]/25 bg-[#46344E] relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                  <Users className="w-3.5 h-3.5 text-[#FAED26]" />
                  Campus &amp; Industrial Workforce Transit
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#392A40] text-[#F5F2F5] border border-[#5A5560] text-xs font-semibold">
                  <Radio className="w-3 h-3 text-[#FAED26] animate-pulse" />
                  Real-Time Rostering &amp; Geofencing
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-[1.03]">
                Turnkey Employee{" "}
                <span className="text-[#FAED26]">Transportation Services (ETS)</span>
              </h1>

              <p className="text-base sm:text-lg text-[#9D8D8F] leading-relaxed">
                Safe, punctual, and algorithm-optimized daily commute operations for IT/ITES campuses, banking hubs, BPOs, and manufacturing plants across India.
              </p>

              {/* Quick Live Telemetry Chips */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-bold text-[#F5F2F5]">
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <ShieldCheck className="w-4 h-4 text-[#FAED26]" />
                  <span>Escort Guard Protocols</span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <Clock className="w-4 h-4 text-[#FAED26]" />
                  <span>99.8% Shift On-Time SLA</span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <FileCheck className="w-4 h-4 text-[#FAED26]" />
                  <span>Contactless Boarding OTP</span>
                </div>
                <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2E2134] border border-[#5A5560]">
                  <TrendingDown className="w-4 h-4 text-[#FAED26]" />
                  <span>22-28% Route Optimization</span>
                </div>
              </div>
            </div>

            {/* Right Showcase Image Card */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#FAED26]/45 bg-[#2E2134]">
                <Image
                  src="/images/employee-transit.jpg"
                  alt="Speedways Employee Transportation Services bus transit fleet outside tech park campus"
                  width={720}
                  height={480}
                  className="w-full h-[320px] sm:h-[380px] object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-[#2E2134]/25 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 text-[#F5F2F5] text-xs flex items-center justify-between gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-[#2E2134]/85 backdrop-blur-md border border-[#FAED26]/35 font-semibold">
                    Campus Shuttle &amp; Shift Transit Fleet
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#FAED26] text-[#2E2134] font-mono font-extrabold text-[11px] shadow-xs">
                    99.8% SLA
                  </span>
                </div>
              </div>

              {/* Floating Telemetry Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-5 bg-[#2E2134]/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-2xl border border-[#FAED26]/45 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center shrink-0">
                  <Bus className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#F5F2F5]">Dedicated Fleet Lineup</div>
                  <div className="text-[10px] text-[#9D8D8F]">Sedans, MUVs &amp; 13-45 Seater Buses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Metrics Block */}
      <section className="py-12 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {adminBenefits.map((b, idx) => (
              <div key={idx} className="bg-[#2E2134] p-6 rounded-xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow text-center">
                <div className="font-display text-4xl font-bold text-[#FAED26]">{b.metric}</div>
                <div className="text-sm font-bold text-[#F5F2F5] mt-1">{b.label}</div>
                <div className="text-xs text-[#9D8D8F] mt-0.5">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Operational Features */}
      <section className="py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Full Turnkey Transport Desk
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Smarter Rostering, Fewer Vehicles, Lower Costs
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              We relieve corporate administration and facility teams from daily firefighting by managing shift schedules, dispatch, compliance, and billing reconciliation end-to-end.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {etsFeatures.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#392A40] p-6 rounded-2xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow transition-all flex flex-col justify-between group"
                >
                  <div>
                    <SymbolBadge icon={IconComp} size="sm" className="mb-4" />
                    <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-2 tracking-wide group-hover:text-[#FAED26] transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Women Employee Safety Protocols (Dedicated Deep Module) */}
      <section className="py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
              Zero-Compromise Security Framework
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Mandatory Women Employee Safety Protocols
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Our statutory compliance and safety standards strictly fulfill state government night travel mandates and corporate duty of care guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {womenSafetyProtocols.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#2E2134] p-6 rounded-2xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow transition-all flex flex-col justify-between"
                >
                  <div className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold uppercase text-[#F5F2F5] mb-1 tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#9D8D8F] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Command Center Visual Oversight Card */}
            <div className="lg:col-span-5 bg-[#2E2134] rounded-2xl border border-[#FAED26]/40 overflow-hidden shadow-2xl p-2 group">
              <div className="relative rounded-xl overflow-hidden h-60 sm:h-64 bg-[#221728]">
                <Image
                  src="/images/command-center.jpg"
                  alt="24x7 Operations Command Centre Telemetry Desk monitoring female employee night drops"
                  fill
                  className="object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134] via-[#46344E]/35 to-transparent pointer-events-none" />
                <div className="absolute top-3 left-3 bg-[#2E2134]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#FAED26]/40 text-[11px] font-bold text-[#F5F2F5] shadow-xs flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-[#FAED26] animate-pulse" />
                  <span>24×7 Central Ops Monitoring</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-[#F5F2F5]">
                  <div className="text-xs font-bold">Mandatory Safe Drop Tele-Verification</div>
                  <div className="text-[11px] text-[#9D8D8F]">Continuous GPS oversight until employee enters home</div>
                </div>
              </div>
              <div className="p-4 bg-[#392A40] rounded-xl mt-2 flex items-center justify-between text-xs">
                <span className="font-bold text-[#FAED26]">100% Escort Guard Compliance</span>
                <span className="text-[11px] font-mono font-bold text-[#F5F2F5]">ZERO TOLERANCE SLA</span>
              </div>
            </div>
          </div>

          <div className="mt-8 p-5 bg-[#2E2134] rounded-xl border border-[#FAED26]/35 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-[#F5F2F5] font-semibold">
              <Headphones className="w-5 h-5 text-[#FAED26] shrink-0" />
              <span>Have specific shift timing or security escort requirements?</span>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
            >
              <span>Consult ETS Specialist</span>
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
              Request an ETS Route Feasibility Audit
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base">
              Share your shift roster coordinates and let our algorithms demonstrate route optimization and cost savings before you sign.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all"
              >
                <span>Request ETS Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/technology"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] font-semibold text-sm border border-[#FAED26]/55 transition-colors"
              >
                <span>See Tracking Tech</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
