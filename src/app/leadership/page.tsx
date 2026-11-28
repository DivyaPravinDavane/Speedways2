import React from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import LeadershipSection from "@/components/LeadershipSection";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Executive Leadership Team | Speedways Fleet & Travel Management",
  description:
    "Meet the leadership team at Speedways. Over a century of mobility experience across Avis, Orix, Carzonrent, Emirates, and Premier Logistics.",
};

export default function LeadershipPage() {
  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs
          items={[
            { label: "Company", href: "/about-us" },
            { label: "Executive Leadership" },
          ]}
        />
      </div>

      <LeadershipSection />

      {/* Corporate Governance Link */}
      <section className="py-14 bg-[#2E2134] border-t border-[#FAED26]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FAED26] text-[#2E2134] flex items-center justify-center shrink-0 shadow-[0_6px_20px_rgba(250,237,38,0.28)]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F5F2F5]">
                Explore About Us &amp; Governance Framework
              </h4>
              <p className="text-xs sm:text-sm text-[#9D8D8F] mt-0.5">
                Discover our multi-tier account escalation matrix, SLA governance, and nationwide footprint.
              </p>
            </div>
          </div>

          <Link
            href="/about-us"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] text-[#2E2134] text-xs font-bold uppercase tracking-wider transition-all shadow-[0_6px_20px_rgba(250,237,38,0.28)] shrink-0"
          >
            <span>View Full About Us Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
