"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Building2,
  Quote,
  CheckCircle2,
  X,
  ExternalLink,
  Clock,
  ArrowRight,
  UserCheck,
} from "lucide-react";
import { LEADERSHIP_TEAM, type LeaderProfile } from "@/data/speedwaysData";

export default function LeadershipSection({
  className = "",
  id = "leadership",
}: {
  className?: string;
  id?: string;
}) {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);

  const ceo = LEADERSHIP_TEAM[0];
  const allOfficers = LEADERSHIP_TEAM.filter((leader) => leader.role !== "CEO");

  const getStructuredScope = (leader: LeaderProfile): string[] => {
    if (leader.role === "CEO") {
      return [
        "Nationwide corporate mobility strategy and institutional vision",
        "Pioneering technology-driven operations and centralized telemetry",
        "Fostering long-term enterprise empanelments with Fortune 500s",
      ];
    }
    if (leader.role === "COO") {
      return [
        "18+ years leading Mumbai & Bengaluru operations for Avis India",
        "Overseeing multi-city branch profitability and SLA benchmarks",
        "Standardizing fleet quality, branch logistics, and revenue growth",
      ];
    }
    if (leader.role.includes("Sales")) {
      return [
        "Enterprise contract negotiations and corporate client acquisition",
        "Transparent billing frameworks and corporate credit structures",
        "Key account management across technology, banking & consulting",
      ];
    }
    if (leader.role.includes("Fleet")) {
      return [
        "Nationwide maintenance standards for 1,200+ commercial vehicles",
        "Mandatory chauffeur police verification and training governance",
        "Zero-breakdown preventative inspection routines and audit logs",
      ];
    }
    return [
      "24×7 Central Command Centre coordination across 185+ cities",
      "Real-time GPS telemetry monitoring and emergency panic SOS handling",
      "Consistent 99.4% on-time departure and multi-tiered SLA enforcement",
    ];
  };

  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 md:py-24 bg-[#392A40] border-b border-[#5A5560]/50 relative overflow-hidden ${className}`}
    >
      {/* Decorative Blur Background Orbs */}
      <div className="pointer-events-none absolute -top-32 right-0 w-96 h-96 rounded-full bg-[#FAED26]/6 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 w-96 h-96 rounded-full bg-[#46344E]/80 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#2E2134] text-[#FAED26] border border-[#FAED26]/40 text-xs font-bold uppercase tracking-widest mb-4">
            <Building2 className="w-3.5 h-3.5 text-[#FAED26]" />
            Executive Leadership Team
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-[#F5F2F5] tracking-wide leading-tight">
            Decades of Expertise.{" "}
            <span className="text-[#FAED26]">
              Driving the Speedways Vision
            </span>
          </h2>
          <p className="mt-4 text-[#9D8D8F] text-sm sm:text-base leading-relaxed">
            Experienced leaders shaping the future of corporate mobility through insight, innovation, and execution.
          </p>
        </motion.div>

        {/* 1. PRESIDENTIAL SPOTLIGHT: FOUNDER & CEO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="bg-gradient-to-br from-[#2E2134] via-[#261A2C] to-[#2E2134] rounded-2xl p-7 sm:p-11 border border-[#FAED26]/45 shadow-[0_24px_55px_-16px_rgba(18,10,24,0.85)] relative overflow-hidden group">
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FAED26]/8 blur-3xl group-hover:bg-[#FAED26]/12 transition-all duration-700" />
            <div
              className="absolute inset-0 opacity-[0.12] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#FAED26 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: CEO Credentials Card */}
              <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left border-b lg:border-b-0 lg:border-r border-[#5A5560]/60 pb-6 lg:pb-0 lg:pr-8">
                <div className="relative mb-5">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#FAED26] p-1 shadow-[0_12px_28px_rgba(250,237,38,0.25)]">
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#46344E]">
                      {ceo.image ? (
                        <Image
                          src={ceo.image}
                          alt={ceo.name}
                          fill
                          className="object-cover object-top"
                          priority
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <span className="text-3xl sm:text-4xl font-black tracking-wider text-[#FAED26]">
                            ND
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-[#FAED26] text-[#2E2134] p-2 rounded-lg shadow-lg ring-4 ring-[#2E2134]">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#46344E] text-[#FAED26] border border-[#FAED26]/40 text-xs font-black uppercase tracking-wider mb-2">
                  <UserCheck className="w-3.5 h-3.5 text-[#FAED26]" />
                  Founder &amp; CEO
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-wide text-[#F5F2F5]">
                  {ceo.name}
                </h3>
                <p className="text-xs font-bold text-[#9D8D8F] mt-0.5">
                  Chief Executive Officer
                </p>

                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#46344E]/80 border border-[#5A5560] text-xs text-[#F5F2F5] font-bold">
                  <Clock className="w-3.5 h-3.5 text-[#FAED26]" />
                  <span>{ceo.experience}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedLeader(ceo)}
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-xs font-black text-[#2E2134] transition-all cursor-pointer shadow-[0_6px_18px_rgba(250,237,38,0.28)]"
                >
                  <span>View Full CEO Dossier</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Right Column: Strategic Pillars & Executive Vision */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#46344E] border border-[#FAED26]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Quote className="w-6 h-6 text-[#FAED26]" />
                  </div>
                  <p className="text-sm sm:text-base text-[#F5F2F5]/90 leading-relaxed font-normal">
                    {ceo.about}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2. STRUCTURED LEADERSHIP CARDS GRID */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {allOfficers.map((leader, idx) => {
              const initials = leader.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .substring(0, 2);

              const scopePoints = getStructuredScope(leader);

              return (
                <motion.div
                  key={leader.name}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="bg-[#2E2134] rounded-xl p-6 border border-[#5A5560]/60 hover-border-flow card-premium-shadow flex flex-col justify-between group"
                >
                  <div>
                    {/* Header Avatar Photo & Experience Pill */}
                    <div className="flex items-start justify-between mb-4">
                      {leader.image ? (
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shadow-md border-2 border-[#FAED26]/60 group-hover:border-[#FAED26] group-hover:scale-105 transition-all bg-[#46344E]">
                          <Image
                            src={leader.image}
                            alt={leader.name}
                            fill
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-[#FAED26] p-0.5 shadow-md">
                          <div className="w-full h-full rounded-[10px] bg-[#2E2134] flex items-center justify-center font-black text-base text-[#FAED26]">
                            {initials}
                          </div>
                        </div>
                      )}

                      <span className="text-[10px] font-bold text-[#FAED26] bg-[#46344E] px-2.5 py-1 rounded border border-[#FAED26]/30 uppercase tracking-wider text-right">
                        {leader.experience || "Veteran"}
                      </span>
                    </div>

                    {/* Name & Official Role */}
                    <h4 className="font-display text-xl font-bold uppercase text-[#F5F2F5] group-hover:text-[#FAED26] transition-colors leading-snug tracking-wide">
                      {leader.name}
                    </h4>
                    <div className="text-xs font-bold text-[#9D8D8F] mt-0.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FAED26]"></span>
                      {leader.role}
                    </div>

                    {/* Industry Pedigree Tags */}
                    {leader.pastBrands && leader.pastBrands.length > 0 && (
                      <div className="mt-3.5 pt-2.5 border-t border-[#5A5560]/40">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#9D8D8F] block mb-1.5">
                          Prior Enterprise Pedigree:
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {leader.pastBrands.map((b, bIdx, arr) => (
                            <React.Fragment key={bIdx}>
                              <span className="text-[10px] font-bold bg-[#392A40] text-[#F5F2F5] px-2 py-0.5 rounded border border-[#5A5560]">
                                {b}
                              </span>
                              {bIdx < arr.length - 1 && (
                                <span className="text-[#FAED26] text-[10px] select-none">{" · "}</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Structured Key Scope Points */}
                    <div className="mt-3.5 pt-2.5 border-t border-[#5A5560]/40">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9D8D8F] block mb-1.5">
                        Key Responsibilities &amp; Scope:
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#9D8D8F]">
                        {scopePoints.map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-1.5 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#FAED26] shrink-0 mt-0.5" />
                            <span className="text-[11px] text-[#F5F2F5]/85 font-medium">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer: Competencies + Read Bio Action */}
                  <div className="mt-5 pt-3.5 border-t border-[#5A5560]/40 space-y-3">
                    <div className="flex flex-wrap gap-1">
                      {leader.coreExpertise.slice(0, 3).map((exp, eIdx) => (
                        <span
                          key={eIdx}
                          className="text-[10px] font-bold bg-[#392A40] text-[#F5F2F5] border border-[#5A5560]/70 px-2 py-0.5 rounded"
                        >
                          {exp}
                        </span>
                      ))}
                      {leader.coreExpertise.length > 3 && (
                        <span className="text-[10px] font-bold text-[#2E2134] bg-[#FAED26] px-1.5 py-0.5 rounded">
                          +{leader.coreExpertise.length - 3}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedLeader(leader)}
                      className="w-full py-2.5 px-3 rounded-lg bg-[#46344E] hover:bg-[#FAED26] text-[#FAED26] hover:text-[#2E2134] border border-[#FAED26]/50 text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Read Career Bio</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 6. INTERACTIVE LEADER BIO DOSSIER MODAL */}
      <AnimatePresence>
        {selectedLeader && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLeader(null)}
              className="fixed inset-0 bg-[#1A1120]/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#2E2134] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#FAED26]/40 z-10"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-[#46344E] hover:bg-[#5A5560] text-[#F5F2F5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-start gap-4 mb-6 pr-8">
                {selectedLeader.image ? (
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shadow-lg border-2 border-[#FAED26] shrink-0 bg-[#46344E]">
                    <Image
                      src={selectedLeader.image}
                      alt={selectedLeader.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-[#FAED26] p-0.5 shadow-md shrink-0">
                    <div className="w-full h-full rounded-[10px] bg-[#2E2134] flex items-center justify-center font-black text-xl text-[#FAED26]">
                      {selectedLeader.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .substring(0, 2)}
                    </div>
                  </div>
                )}
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#46344E] text-[#FAED26] border border-[#FAED26]/40 text-[11px] font-bold uppercase tracking-wider mb-1">
                    {selectedLeader.experience || "Executive"}
                  </div>
                  <h3 className="font-display text-3xl font-bold uppercase text-[#F5F2F5] tracking-wide">
                    {selectedLeader.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#9D8D8F] mt-0.5">
                    {selectedLeader.titleBadge || selectedLeader.role}
                  </p>
                </div>
              </div>

              {/* Past Brands if present */}
              {selectedLeader.pastBrands && selectedLeader.pastBrands.length > 0 && (
                <div className="mb-5 p-3 rounded-xl bg-[#392A40] border border-[#5A5560]/60">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9D8D8F] block mb-1.5">
                    Previous Executive Experience:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLeader.pastBrands.map((b, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold bg-[#2E2134] border border-[#5A5560] text-[#F5F2F5] px-2.5 py-1 rounded"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Full Detailed Bio */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#FAED26] mb-2">
                  Professional Biography
                </h4>
                <p className="text-sm text-[#F5F2F5]/90 leading-relaxed">{selectedLeader.about}</p>
              </div>

              {/* Core Competencies */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#FAED26] mb-2">
                  Specialized Competencies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLeader.coreExpertise.map((exp, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium bg-[#392A40] border border-[#FAED26]/30 text-[#F5F2F5] px-3 py-1 rounded-lg"
                    >
                      ✓ {exp}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-[#5A5560]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-[#9D8D8F]">
                  Speedways Fleet &amp; Travel Management Pvt. Ltd.
                </span>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-[#5A5560] text-xs font-bold text-[#F5F2F5] hover:bg-[#46344E] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href="#enquiry"
                    onClick={() => setSelectedLeader(null)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                  >
                    <span>Connect with Office</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
