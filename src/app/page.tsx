"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Settings,
  Network,
  Cpu,
  Star,
  Building,
  Radio,
  FileCheck,
  Award,
  Zap,
  ChevronDown,
  Compass,
  Plane,
  Clock,
  Navigation,
  Calendar,
  Users,
  Shield,
  Leaf,
  BatteryCharging,
  Send,
  Copy,
  AlertTriangle,
  Headphones,
  UserCheck,
  ShieldAlert,
  Wrench,
  History,
  Siren,
} from "lucide-react";
import SymbolBadge from "@/components/SymbolBadge";
import LiveTelemetrySimulator from "@/components/LiveTelemetrySimulator";
import PictographicalComparison from "@/components/PictographicalComparison";
import IndiaNetworkMap from "@/components/IndiaNetworkMap";
import ISOCertificationsSection from "@/components/ISOCertificationsSection";
import EvolutionRoadmap from "@/components/EvolutionRoadmap";
import VisionMissionPromiseAnimated from "@/components/VisionMissionPromiseAnimated";
import ClientLogosMarquee from "@/components/ClientLogosMarquee";
import AnimatedStatsGrid from "@/components/AnimatedStatsGrid";
import LeadershipSection from "@/components/LeadershipSection";
import MovingVehicleSegments from "@/components/MovingVehicleSegments";
import DigitalInvoicePreview from "@/components/DigitalInvoicePreview";
import {
  EXECUTIVE_QUESTIONS,
  TESTIMONIALS,
  SAFETY_COMPLIANCE_PILLARS,
  SERVICES_CATALOG,
  DIRECT_BRANCHES,
} from "@/data/speedwaysData";

const HOME_FAQS = [
  {
    q: "Is Speedways primarily a B2B corporate car rental provider or also B2C?",
    a: "Speedways operates strictly as an enterprise B2B mobility partner specializing in long-term contracts, employee transportation services (ETS), executive daily car rental with chauffeur, and airport transfers for corporations. We also support large-scale MICE events, VIP board delegations, and executive mobility for empaneled enterprise clients with 30-day corporate credit terms and transparent 5% GST corporate billing.",
  },
  {
    q: "How does Speedways ensure driver training and police verification?",
    a: "Every chauffeur undergoes an exhaustive 7-point background verification protocol: mandatory local police criminal background clearance, permanent address physical verification, commercial badge validation, medical and drug screening, defensive driving certification, and soft-skills corporate grooming. Drivers are continuously tracked in real time through AIS-140 GPS telemetry.",
  },
  {
    q: "What 3-layer operational governance does Speedways follow across India?",
    a: "We maintain a three-tier operational structure modeled on top enterprise standards: (1) On-Site Transport Desk & Account Manager for daily dispatch and shift coordination, (2) 24×7 Central Command Center continuously tracking trip lifecycle, SOS triggers, and speed compliance, and (3) Rapid Response Team providing emergency breakdown assistance and replacement vehicles within 30 minutes in all metro cities.",
  },
  {
    q: "How does transparent 5% GST billing and digital duty slips (e-DDS) work?",
    a: "Speedways operates on a 100% paperless workflow. Chauffeurs and passengers close trips digitally with OTP authentication and digital signatures, capturing GPS mileage, route polyline snapshots, and toll receipts instantly. Finance and procurement teams receive itemized monthly GST invoices with direct ERP/SAP export capabilities, ensuring 100% audit compliance and transparent 5% GST corporate billing.",
  },
  {
    q: "What safety protocols are followed for female employees during night shifts?",
    a: "For female employees traveling between 8:00 PM and 6:00 AM, Speedways mandates first-pickup / last-drop security protocols, vetted security escort guards in vehicles where required, panic SOS buttons linked to our 24×7 command center, continuous geofence deviation alerts, and automated WhatsApp/SMS live trip sharing with company transport administrators.",
  },
  {
    q: "Which cities are covered and what is the typical onboarding SLA for new corporate RFPs?",
    a: "Speedways has direct operational hubs in Mumbai (HQ), Bengaluru, Hyderabad, Chennai, Delhi NCR, and Pune, with direct & managed network capability across 185+ Tier-1, Tier-2, and Tier-3 cities in India. For new corporate empanelments, standard rate matrices and service level agreements (SLAs) are delivered within 24 to 48 hours.",
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Sustainability Calculator State
  const [dailyKms, setDailyKms] = useState<number>(300);
  const [vehicleCount, setVehicleCount] = useState<number>(10);

  const annualKm = dailyKms * 260 * vehicleCount; // 260 working days
  const annualCo2Kg = Math.round((annualKm * 0.12) / 1000); // Metric tons of CO2 saved
  const treesEquivalent = Math.round(annualCo2Kg * 45); // ~45 trees planted per ton of CO2
  const litersDieselSaved = Math.round(annualKm / 14); // ~14 km/L fuel benchmark

  // Contact Form State
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Corporate Car Rental",
  ]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    phone: "",
    city: "Mumbai",
    monthlyFleetCount: "5 - 15 Vehicles",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const iconMap: Record<string, React.ElementType> = {
    Compass,
    Plane,
    Clock,
    Navigation,
    Calendar,
    Users,
    Shield,
    Building,
    Zap,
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

  const handleCopyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(phone);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }, 800);
  };

  const scrollToSection = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      const headerOffset = 76;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", `#${targetId}`);
    }
  };

  const scrollToContactWithService = (serviceName: string) => {
    if (!selectedServices.includes(serviceName)) {
      setSelectedServices([serviceName, ...selectedServices]);
    }
    scrollToSection("enquiry");
  };

  return (
    <div className="bg-[#46344E] text-[#F5F2F5]">
      {/* =========================================================================
          STEP 1: ABOUT THE COMPANY SPEEDWAYS AND ITS USP
          (Vision, Mission, Promise, Fleet Strength, Network Coverage, 100% Compliance,
           Trusted by 185+ corporates across the sectors Pan India)
         ========================================================================= */}
      <section id="about" className="scroll-mt-24 relative pb-20 overflow-hidden border-b border-[#5A5560]/50 bg-[#46344E]">
        {/* Anchor alias for any legacy links to #hero */}
        <div id="hero" className="absolute top-0 pointer-events-none" />

        {/* 1.1 Full-Width Cinematic Photographic Hero */}
        <div className="relative min-h-[500px] sm:min-h-[540px] lg:min-h-[min(calc(100svh-96px),660px)] flex items-center overflow-hidden border-b border-[#FAED26]/25">
          {/* Full-Bleed Background Campaign Photograph */}
          <motion.div
            initial={{ scale: 1.05, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/images/hero-sedan.jpg"
              alt="Speedways Executive Corporate Mobility Fleet with Chauffeur outside modern corporate headquarters"
              fill
              className="object-cover object-[68%_center] lg:object-right"
              priority
            />
          </motion.div>

          {/* Moody Deep Purple Photographic Overlay for High-Contrast Editorial Readability */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(95deg, rgba(46,33,52,0.95) 0%, rgba(70,52,78,0.84) 38%, rgba(70,52,78,0.42) 66%, rgba(46,33,52,0.22) 100%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(46,33,52,0.4) 0%, transparent 22%, transparent 74%, rgba(70,52,78,0.94) 100%)",
            }}
          />

          {/* Layered Editorial Hero Copy */}
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16 py-10 sm:py-12 lg:py-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-xl xl:max-w-2xl space-y-4 sm:space-y-5"
            >
              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
                className="font-display text-[38px] sm:text-5xl lg:text-[56px] xl:text-[64px] font-bold uppercase text-[#F5F2F5] tracking-wide leading-[0.98]"
              >
                <span className="block sm:whitespace-nowrap">Moving People.</span>
                <motion.span
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                  className="block text-[#FAED26] drop-shadow-[0_4px_24px_rgba(250,237,38,0.25)]"
                >
                  Connecting Opportunities.
                </motion.span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                className="text-base sm:text-lg lg:text-xl text-[#F5F2F5]/95 font-medium leading-snug max-w-xl"
              >
                Your Trusted Partner in Car Rental &amp; Corporate Employee Transportation.
              </motion.p>

              {/* Punchline */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: "easeOut" }}
                className="text-xs sm:text-sm lg:text-base text-[#E2D9DC] font-semibold tracking-wide"
              >
                Reliable Rides. Safe Journeys. Smarter Mobility.
              </motion.p>

              {/* Category Pills */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-2 pt-0.5"
              >
                <span className="px-3 py-1 rounded text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#2E2134]/85 backdrop-blur-md text-[#FAED26] border border-[#FAED26]/40">
                  Car Rental
                </span>
                <span className="px-3 py-1 rounded text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#2E2134]/85 backdrop-blur-md text-[#FAED26] border border-[#FAED26]/40">
                  Employee Transport
                </span>
                <span className="px-3 py-1 rounded text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-[#2E2134]/85 backdrop-blur-md text-[#FAED26] border border-[#FAED26]/40">
                  Corporate Mobility
                </span>
              </motion.div>

              {/* Hero Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.42, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection("enquiry")}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm sm:text-base shadow-[0_8px_28px_rgba(250,237,38,0.3)] hover:shadow-[0_12px_34px_rgba(250,237,38,0.48)] active:scale-98 transition-all duration-200 cursor-pointer group"
                >
                  <Headphones className="w-5 h-5 text-[#2E2134] group-hover:scale-110 transition-transform" />
                  <span>Talk to Our Experts</span>
                </button>

                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2E2134]/70 hover:bg-[#FAED26] backdrop-blur-md border border-[#FAED26]/65 text-[#F5F2F5] hover:text-[#2E2134] font-bold text-sm sm:text-base transition-all duration-200 cursor-pointer group"
                >
                  <span>About Speedways</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Divider & Foundational Corporate Pillars Heading */}
          <div className="pt-16 mb-12 text-center max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Foundational Corporate Pillars
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Strategic Vision, Mission &amp; The Speedways Promise
            </h2>
            <p className="text-[#9D8D8F] text-xs sm:text-sm mt-2">
              The core principles driving 14+ years of institutional mobility excellence, zero-compromise compliance, and nationwide enterprise trust.
            </p>
          </div>

          {/* Vision, Mission & Promise Cards */}
          <div className="mb-14">
            <VisionMissionPromiseAnimated />
          </div>

          {/* Scale Metrics & Fleet Strength */}
          <div className="mb-14">
            <AnimatedStatsGrid />
          </div>

          {/* Network Coverage: 185+ Cities with 6 Direct Metro Hubs Map */}
          <div className="mb-16">
            <IndiaNetworkMap />
          </div>

          {/* ISO Certifications & Audited Governance Framework */}
          <ISOCertificationsSection />

          {/* Speedways Heritage & Evolution Roadmap (2012 — Present) */}
          <div className="mt-16 pt-14 border-t border-[#5A5560]/50">
            <EvolutionRoadmap />
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 2: SERVICES
          (Corporate Car Rental, Airport Transfers, Employee Transport (ETS),
           Monthly & Long-Term Leasing, VIP & CXO Movement, MICE & Event Transportation,
           Intercity & Outstation, Fleet Management Services, EV Mobility Solutions)
         ========================================================================= */}
      <section id="services" className="scroll-mt-24 py-20 bg-[#392A40] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Corporate Mobility Services Suite
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Enterprise Mobility Services
            </h2>
          </div>

          {/* 9 Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES_CATALOG.map((service) => {
              const IconComp = iconMap[service.iconName] || Compass;
              return (
                <div
                  key={service.id}
                  className="bg-[#2E2134] rounded-xl border border-[#5A5560]/60 card-premium-shadow hover-border-flow flex flex-col justify-between group overflow-hidden transition-all duration-300"
                >
                  <div>
                    {/* Service Image Header with Category Badge & Symbol */}
                    <div className="relative h-52 w-full overflow-hidden bg-[#221728]">
                      <Image
                        src={serviceImageMap[service.id] || "/images/corporate-car-rental.jpg"}
                        alt={service.name}
                        fill
                        className="object-cover cinematic-photo-grade group-hover:scale-105 transition-transform duration-700"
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
                          Enterprise Application:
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 3: CATEGORY / SEGMENT OF VEHICLES OFFERED – HORIZONTAL AND MOVING
          (Cars & SUVs: Economy · Executive · MUV · Premium MUV · Luxury · Electric)
          (Group Transportation: Tempo Travellers · 24-Seater Mini Buses · 36-Seater Buses · 40+ Seater Coaches)
          (Corporate Mobility: Employee Transport · Corporate Rentals · Fleet Management · MICE & Events)
         ========================================================================= */}
      <section id="fleet" className="scroll-mt-24 py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] tracking-wide">
              Vehicle Categories &amp; Fleet Segments
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Explore our complete range spanning executive sedans, premium MUVs, group coaches, and corporate employee mobility. Use the navigation arrows to browse all segments.
            </p>
          </div>

          {/* Vehicle Segments Catalogue */}
          <div>
            <MovingVehicleSegments onSelectSegment={(name) => scrollToContactWithService(name)} />
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 4: TECHNOLOGY
          (Enterprise Mobility – Booking Process – Confirmation – SLA – No Show –
           Chauffeur Details shared well in Advance – Tracking –
           Invoicing (Invoice Screen shot with GPS map and route) – MIS)
         ========================================================================= */}
      <section id="technology" className="scroll-mt-24 py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Technology &amp; Enterprise Platform Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Enterprise Platform &amp; End-to-End Digital Workflow
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              From instant corporate booking to paperless digital duty slips and GPS breadcrumb invoices — every journey is automated, tracked, and reconciliation-ready.
            </p>
          </div>

          {/* Enterprise 8-Stage Digital Workflow Visual Strip */}
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Stage 1 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">Booking Process</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Corporate travel desks book in seconds via web portal, WhatsApp bot, email, or direct API integration with employee cost-center tagging.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ Self-Service &amp; Desk Booking
                </div>
              </div>

              {/* Stage 2 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">Booking Confirmation</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Automated confirmation sent within seconds to the employee and travel coordinator with unique booking ID, route parameters, and emergency hotline.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ SMS, Email &amp; WhatsApp Alert
                </div>
              </div>

              {/* Stage 3 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">SLA Commitment</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Guaranteed 2-hour spot dispatch SLA in Tier-1 metros and 4-hour pan-India guarantee with 99.4% contractual on-time arrival benchmark.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ Contractual Service Penalty
                </div>
              </div>

              {/* Stage 4 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">No-Show Mitigation</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Chauffeur reports 15 to 30 minutes in advance. If any transit delay is flagged by automated telemetry, our standby buffer vehicle is instantly dispatched.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ 15-30 Min Prior Arrival
                </div>
              </div>

              {/* Stage 5 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">Chauffeur Details in Advance</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Chauffeur photo, name, police-verified badge ID, direct phone number, vehicle registration, and boarding OTP are dispatched 2 hours before trip time.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ Full Driver Identity Profile
                </div>
              </div>

              {/* Stage 6 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">Live Real-Time Tracking</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Live telemetry link for passenger and transport manager with real-time speed monitoring, geofence deviation detection, and automated arrival alerts.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ Continuous Command Oversight
                </div>
              </div>

              {/* Stage 7 */}
              <div className="p-5 rounded-xl bg-[#46344E] border-2 border-[#FAED26]/70 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#FAED26] mb-1.5 tracking-wide">Automated e-Invoicing</h4>
                  <p className="text-xs text-[#F5F2F5]/90 leading-relaxed font-medium">
                    Paperless digital duty slip (e-DTR) with start/end OTP verification, electronic toll sync, and an embedded GPS breadcrumb route map snapshot.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#FAED26]/30 text-[11px] font-extrabold text-[#FAED26]">
                  ✓ 100% Audit-Ready Invoice
                </div>
              </div>

              {/* Stage 8 */}
              <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 hover-border-flow flex flex-col justify-between group">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1.5 tracking-wide group-hover:text-[#FAED26] transition-colors">Corporate MIS &amp; Analytics</h4>
                  <p className="text-xs text-[#9D8D8F] leading-relaxed">
                    Consolidated monthly MIS billing broken down by cost center, business unit, city, and vehicle tier, with direct SAP/Oracle export capabilities.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#5A5560]/40 text-[11px] font-semibold text-[#FAED26]">
                  ✓ Statutory 5% GST Corporate Invoicing
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Digital Invoice Screenshot Mockup with GPS Map and Route */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded">
                Interactive Invoice &amp; GPS Map Demonstration
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Sample Digital e-Invoice with Route &amp; GPS Polyline
              </h3>
              <p className="text-[#9D8D8F] text-xs sm:text-sm mt-1">
                Toggle between the itemized invoice view and the AIS-140 GPS route replay to see how Speedways eliminates billing disputes and guarantees audit compliance.
              </p>
            </div>
            <DigitalInvoicePreview />
          </div>

          {/* Interactive Live Telemetry Simulator */}
          <div className="pt-10 border-t border-[#5A5560]/50">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded">
                Interactive Platform Simulator
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Live Trip Telemetry &amp; 24×7 Command Dispatch
              </h3>
              <p className="text-[#9D8D8F] text-xs sm:text-sm mt-1">
                Simulate trip progression, speed telemetry, geofence monitoring, and instant driver re-assignment in real time.
              </p>
            </div>
            <LiveTelemetrySimulator />
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 5: SAFETY
          (10 Safety & Compliance Pillars, Duty of Care, 24×7 Command Centre,
           and Emergency Response & Business Continuity Framework)
         ========================================================================= */}
      <section id="safety" className="scroll-mt-24 py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Safety &amp; Enterprise Compliance
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Institutional Safety &amp; 100% Statutory Compliance
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#9D8D8F] max-w-2xl mx-auto">
              A structured compliance framework governs every vehicle and chauffeur deployment, with documented controls designed to maintain regulatory readiness, operational safety and passenger protection throughout the service lifecycle.
            </p>
          </div>

          {/* Core Safety & Compliance Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-4">
            {SAFETY_COMPLIANCE_PILLARS.map((pillar, idx) => {
              const pillarIcons: Record<string, React.ElementType> = {
                UserCheck,
                AlertTriangle,
                Navigation,
                Radio,
                ShieldAlert,
                Wrench,
                FileCheck,
                History,
                Siren,
                Award,
                ShieldCheck,
              };
              const IconComp = pillarIcons[pillar.iconName || "ShieldCheck"] || ShieldCheck;

              return (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#FAED26] text-[#2E2134] flex items-center justify-center shadow-[0_4px_14px_rgba(250,237,38,0.25)]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      {pillar.num && (
                        <span className="font-display text-xl font-bold text-[#5A5560] group-hover:text-[#FAED26] transition-colors">
                          {pillar.num}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mb-1 tracking-wide group-hover:text-[#FAED26] transition-colors">
                      {pillar.title}
                    </h3>
                    {pillar.subtitle && pillar.subtitle !== pillar.title && (
                      <div className="text-[11px] font-bold text-[#9B786F] mb-1.5">
                        {pillar.subtitle}
                      </div>
                    )}
                    <p className="text-xs text-[#9D8D8F] leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-[#5A5560]/40 flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#9D8D8F] font-medium">{pillar.badge}</span>
                    <span className="font-extrabold text-[#FAED26]">Verified Protocol ✓</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 6: LEADERSHIP
          (Leadership Team: Nikhil Desai, C K Balram, Srinivas Krishna,
           A S Kumaresh, Sreejit Nair with verified photos and executive dossiers)
         ========================================================================= */}
      <LeadershipSection id="leadership" />

      {/* =========================================================================
          STEP 7: TESTIMONIAL
          (Corporate Client Endorsements, Reviews & Animated Testimonials Marquee)
         ========================================================================= */}
      <section id="testimonials" className="scroll-mt-24 py-20 bg-[#2E2134] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Client Testimonials &amp; Corporate Endorsements
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Verified Feedback from Enterprise Travel Desks
            </h2>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-2">
              Authentic reviews from corporate procurement managers, administration heads, and national mobility directors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#392A40] p-6 rounded-xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#FAED26] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FAED26]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#F5F2F5]/95 italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#5A5560]/50">
                  <div className="text-sm font-bold text-[#F5F2F5]">
                    {item.client}
                  </div>
                  <div className="text-xs font-semibold text-[#FAED26]">
                    {item.category}
                  </div>
                  {item.designation && (
                    <div className="text-[11px] text-[#9D8D8F]">
                      {item.designation}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Continuous Moving Companies Marquee */}
          <div className="mt-14 pt-10 border-t border-[#5A5560]/40">
            <ClientLogosMarquee hideHeader={true} fadeColor="from-[#2E2134]" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 8: WHY SPEEDWAYS
          (Why Speedways – Corporate differentiators, Traditional Desks vs Speedways,
           4 Critical Empanelment Questions, Evolution Roadmap & FAQs)
         ========================================================================= */}
      <section id="why-us" className="scroll-mt-24 py-20 bg-[#46344E] border-b border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded inline-block">
              Why Speedways — Enterprise Advantage
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Why Corporate Travel Desks Empanel Speedways
            </h2>
            <div className="mt-3 inline-block text-xs sm:text-sm font-black uppercase tracking-widest text-[#FAED26] bg-[#2E2134] border border-[#FAED26]/40 px-3.5 py-1 rounded">
              &ldquo;YOUR JOURNEY STARTS HERE…&rdquo;
            </div>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-3">
              How Speedways consistently outperforms fragmented local travel operators, rideshare apps, and traditional rental desks across India.
            </p>
          </div>

          {/* 4 Critical Vendor Empanelment Questions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {EXECUTIVE_QUESTIONS.map((item, idx) => {
              const icons = [Settings, Network, ShieldCheck, Cpu];
              const IconComp = icons[idx];
              return (
                <div
                  key={idx}
                  className="bg-[#2E2134] p-6 rounded-xl border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between group transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <SymbolBadge icon={IconComp} size="md" />
                      <span className="text-[11px] font-bold text-[#FAED26] bg-[#46344E] px-2.5 py-1 rounded border border-[#FAED26]/30">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-xs font-extrabold tracking-wider uppercase text-[#FAED26]">
                      {item.question}
                    </h3>

                    <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] mt-1 mb-2 leading-snug tracking-wide">
                      {item.headline}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#9D8D8F] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#5A5560]/40">
                    <button
                      type="button"
                      onClick={() =>
                        scrollToSection(
                          idx === 1
                            ? "about"
                            : idx === 2
                            ? "safety"
                            : idx === 3
                            ? "technology"
                            : "enquiry"
                        )
                      }
                      className="text-xs font-bold text-[#FAED26] hover:underline flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
                    >
                      <span>Explore Evidence</span> <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pictographical Comparison: Traditional Desks vs Speedways */}
          <div className="mb-16">
            <PictographicalComparison />
          </div>

          {/* ESG Carbon Reduction & Net-Zero Commute Calculator */}
          <div className="mb-16 bg-[#2E2134] p-8 sm:p-10 rounded-2xl border border-[#5A5560]/60 shadow-[0_20px_50px_-14px_rgba(18,10,24,0.8)]">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#46344E] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
                <Leaf className="w-3.5 h-3.5 text-[#FAED26]" />
                Enterprise ESG &amp; Net Zero Commute
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Corporate Carbon Reduction &amp; EV Fleet Roadmap
              </h3>
              <p className="text-[#9D8D8F] text-xs sm:text-sm mt-1">
                Measure annual CO2 abatement and transition seamlessly to electric mobility with auditable ESG certification.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                    className="w-full accent-[#FAED26] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#9D8D8F] mt-1">
                    <span>2 Cars (Pilot)</span>
                    <span>50 Cars (Mid-size)</span>
                    <span>100 Cars (Enterprise)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold text-[#F5F2F5] mb-2">
                    <span>Average Daily KMs per Vehicle:</span>
                    <span className="text-[#FAED26] font-extrabold text-base">{dailyKms} km / day</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="600"
                    step="20"
                    value={dailyKms}
                    onChange={(e) => setDailyKms(Number(e.target.value))}
                    className="w-full accent-[#FAED26] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#9D8D8F] mt-1">
                    <span>80 km (City Daily)</span>
                    <span>300 km (Airport + City)</span>
                    <span>600 km (Multi-Shift ETS)</span>
                  </div>
                </div>
              </div>

              {/* Live Metrics Output Cards */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#392A40] border border-[#FAED26]/35 text-center">
                  <Leaf className="w-8 h-8 text-[#FAED26] mx-auto mb-2" />
                  <div className="font-display text-4xl font-bold text-[#FAED26]">
                    {annualCo2Kg.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-[#F5F2F5] mt-1">Metric Tons CO2 Saved</div>
                  <div className="text-[10px] text-[#9D8D8F]">Annual abatement</div>
                </div>

                <div className="p-5 rounded-xl bg-[#392A40] border border-[#FAED26]/35 text-center">
                  <BatteryCharging className="w-8 h-8 text-[#FAED26] mx-auto mb-2" />
                  <div className="font-display text-4xl font-bold text-[#FAED26]">
                    {treesEquivalent.toLocaleString()}
                  </div>
                  <div className="text-xs font-bold text-[#F5F2F5] mt-1">Trees Equivalent</div>
                  <div className="text-[10px] text-[#9D8D8F]">Carbon offset equivalence</div>
                </div>

                <div className="p-5 rounded-xl bg-[#392A40] border border-[#5A5560]/60 text-center sm:col-span-2">
                  <div className="font-display text-3xl font-bold text-[#F5F2F5]">
                    {litersDieselSaved.toLocaleString()} Liters
                  </div>
                  <div className="text-xs font-bold text-[#FAED26] mt-0.5">Diesel Consumption Avoided per Year</div>
                </div>
              </div>
            </div>
          </div>

          {/* Procurement FAQ Accordion */}
          <div className="pt-12 border-t border-[#5A5560]/50 max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3 py-1 rounded">
                Vendor Diligence FAQs
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
                Frequently Asked Vendor Empanelment Questions
              </h3>
            </div>

            <div className="space-y-3.5">
              {HOME_FAQS.map((faq, idx) => (
                <div
                  key={idx}
                  className={`bg-[#2E2134] border rounded-xl overflow-hidden transition-all duration-200 ${
                    openFaq === idx ? "border-[#FAED26]/70" : "border-[#5A5560]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-5 text-left font-bold text-[#F5F2F5] flex items-center justify-between gap-4 cursor-pointer hover:bg-[#392A40] transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#FAED26] shrink-0 transition-transform duration-200 ${
                        openFaq === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#9D8D8F] leading-relaxed border-t border-[#5A5560]/40 pt-3 animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEP 9: ENQUIRY
          (Enquiry Desk – Corporate RFP Form, 24/7 Command Hotline, Direct Metro Hubs)
         ========================================================================= */}
      <section id="enquiry" className="scroll-mt-24 py-20 bg-[#392A40] border-t border-[#5A5560]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FAED26]" />
              Corporate Mobility Enquiry &amp; RFP Desk
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] mt-3 tracking-wide">
              Submit Your Query
            </h2>
            <div className="mt-3 inline-block text-xs sm:text-sm font-black uppercase tracking-widest text-[#2E2134] bg-[#FAED26] px-3.5 py-1 rounded">
              &ldquo;YOUR JOURNEY STARTS HERE…&rdquo;
            </div>
            <p className="text-[#9D8D8F] text-sm sm:text-base mt-3">
              Request standard corporate rate matrices, custom shift transport routes, or empanel Speedways for single or multi-city corporate operations within 24 to 48 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Interactive RFP Form Container */}
            <div className="lg:col-span-7 bg-[#2E2134] rounded-2xl p-6 sm:p-10 border border-[#5A5560]/60 shadow-[0_24px_55px_-16px_rgba(18,10,24,0.85)]">
              {formSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#FAED26] text-[#2E2134] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                    Corporate Enquiry Submitted Successfully!
                  </h3>
                  <p className="text-sm text-[#9D8D8F] max-w-md mx-auto">
                    Thank you, <strong className="text-[#FAED26]">{formData.fullName || "Partner"}</strong>. Our enterprise account director will connect with your travel desk within 2 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        companyName: "",
                        phone: "",
                        city: "Mumbai",
                        monthlyFleetCount: "5 - 15 Vehicles",
                        message: "",
                      });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#F5F2F5] hover:text-[#2E2134] border border-[#FAED26]/40 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] placeholder-[#9D8D8F]/70 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                        Official Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="rahul@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] placeholder-[#9D8D8F]/70 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                        Company / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enterprise Name"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] placeholder-[#9D8D8F]/70 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                        Contact Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] placeholder-[#9D8D8F]/70 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                        Region *
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] outline-none transition-all"
                      >
                        <option value="Mumbai">Mumbai (Headquarters)</option>
                        <option value="Bengaluru">Bengaluru</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Chennai">Chennai</option>
                        <option value="Pune">Pune</option>
                        <option value="Pan-India Multi-City">Pan-India Multi-City</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                        Estimated Monthly
                      </label>
                      <select
                        value={formData.monthlyFleetCount}
                        onChange={(e) => setFormData({ ...formData, monthlyFleetCount: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] outline-none transition-all"
                      >
                        <option value="1 - 5 Vehicles (Spot / CXO)">1 - 5 Vehicles (Spot / CXO)</option>
                        <option value="5 - 15 Vehicles">5 - 15 Vehicles</option>
                        <option value="15 - 50 Vehicles (ETS / Regional)">15 - 50 Vehicles (ETS / Regional)</option>
                        <option value="50+ Vehicles (Enterprise Pan-India)">50+ Vehicles (Enterprise Pan-India)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#F5F2F5] mb-1.5">
                      Specific Operational Scope / Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mention expected shift timings, special route parameters, airport frequency, or specific vehicle preferences..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#5A5560] bg-[#261A2C] focus:border-[#FAED26] focus:ring-2 focus:ring-[#FAED26]/20 text-sm text-[#F5F2F5] placeholder-[#9D8D8F]/70 outline-none transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] font-bold text-sm uppercase tracking-wider shadow-[0_8px_24px_rgba(250,237,38,0.28)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Processing RFP Submission...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Corporate Enquiry (Fast-Track 24h SLA)</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Direct Branch Office Cards */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9D8D8F] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FAED26]" />
                  Direct Branch Network
                </span>
                <span className="text-[10px] font-bold text-[#2E2134] bg-[#FAED26] px-2 py-0.5 rounded">
                  6 Metro Hubs
                </span>
              </div>

              {DIRECT_BRANCHES.map((b, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#2E2134] border border-[#5A5560]/60 hover:border-[#FAED26]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#F5F2F5] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FAED26] shrink-0" />
                        {b.city}
                      </span>
                      <span className="text-[10px] font-bold text-[#FAED26] bg-[#46344E] px-2 py-0.5 rounded border border-[#FAED26]/30">
                        Direct Hub
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9D8D8F] leading-relaxed mb-2">
                      {b.address}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#5A5560]/40 flex items-center justify-between text-xs">
                    <a
                      href={`tel:${b.phone}`}
                      className="text-[#FAED26] font-bold hover:underline flex items-center gap-1"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{b.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(b.phone)}
                      className="text-[11px] text-[#9D8D8F] hover:text-[#FAED26] flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedPhone === b.phone ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
