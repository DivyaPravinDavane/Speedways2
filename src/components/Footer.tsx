"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    const targetId = hash.replace("#", "").replace("/#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      e.preventDefault();
      const headerOffset = 76;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", `#${targetId}`);
    }
  };

  return (
    <footer className="bg-[#261A2C] border-t border-[#FAED26]/30 text-[#9D8D8F]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Column (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="flex flex-col items-start gap-1.5 group"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/speedways-wordmark.png"
                alt="SPEEDWAYS Fleet & Travel Management"
                className="h-6 sm:h-7 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-102"
              />
              <span className="text-[10px] tracking-wider font-semibold uppercase text-[#9D8D8F] block">
                Fleet &amp; Travel Management Pvt. Ltd.
              </span>
            </Link>

            <div className="text-sm text-[#9D8D8F] max-w-sm leading-relaxed space-y-1.5">
              <p className="font-bold text-[#F5F2F5]">
                Speedways. Advancing Enterprise Mobility.
              </p>
              <p className="text-xs text-[#FAED26] font-extrabold uppercase tracking-wide">
                &ldquo;YOUR JOURNEY STARTS HERE…&rdquo;
              </p>
            </div>
          </div>

          {/* Col 1: Mobility Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F2F5] border-b border-[#FAED26]/30 pb-1.5 inline-block">
              Mobility Services
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Corporate Car Rental",
                "Airport Transfers",
                "Employee Transport (ETS)",
                "Monthly & Long-Term Leasing",
                "VIP & CXO Movement",
                "MICE & Event Transportation",
                "Intercity & Outstation",
                "EV Mobility Solutions",
              ].map((label) => (
                <li key={label}>
                  <Link
                    href="/#services"
                    onClick={(e) => handleNavClick(e, "#services")}
                    className="hover:text-[#FAED26] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Vehicle Segments */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F2F5] border-b border-[#FAED26]/30 pb-1.5 inline-block">
              Vehicle Segments
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Economy & Executive Sedans",
                "MUVs & Innova Crysta / Hycross",
                "Luxury & Premium Cars (CXO)",
                "Electric Vehicle Fleet (EVs)",
                "Tempo Travellers (12–26 Seater)",
                "Mini Buses & Staff Buses (24–36 Seater)",
                "Luxury Large Coaches (40+ Seater)",
              ].map((label) => (
                <li key={label}>
                  <Link
                    href="/#fleet"
                    onClick={(e) => handleNavClick(e, "#fleet")}
                    className="hover:text-[#FAED26] transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Corporate Office & Direct Branches */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5F2F5] border-b border-[#FAED26]/30 pb-1.5 inline-block">
              Corporate Office &amp; Hubs
            </h4>
            <div className="text-xs space-y-2 text-[#9D8D8F]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FAED26] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F5F2F5] block">Head Office:</strong>
                  Wing D 301, Neelkanth Business Park, Nathani Road, Vidyavihar West, Mumbai 400 086
                </div>
              </div>

              <div className="pt-1.5">
                <strong className="text-[#F5F2F5] block text-xs">Bengaluru Branch:</strong>
                <p className="text-[#9D8D8F] mt-0.5">
                  Serenity, 1176/A, HBR 1st Stage, 4th Block, Bengaluru - 560043
                </p>
              </div>

              <div className="pt-1.5">
                <strong className="text-[#F5F2F5] block text-xs">6 Direct Metro Branches:</strong>
                <p className="text-[#9D8D8F] mt-0.5">
                  Mumbai (HO) • Bengaluru • Hyderabad • Chennai • Delhi NCR • Pune
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#5A5560]/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9D8D8F]">
          <div>
            © {new Date().getFullYear()} Speedways Fleet &amp; Travel Management Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/contact"
              className="hover:text-[#FAED26] transition-colors"
            >
              Contact for More Details
            </Link>
            <Link
              href="/#about"
              onClick={(e) => handleNavClick(e, "#about")}
              className="hover:text-[#FAED26] transition-colors"
            >
              Vision &amp; Mission
            </Link>
            <Link
              href="/#safety"
              onClick={(e) => handleNavClick(e, "#safety")}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#46344E] border border-[#FAED26]/40 text-[#FAED26] font-bold hover:bg-[#FAED26] hover:text-[#2E2134] transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ISO Certified Safety &amp; 100% Compliance</span>
            </Link>
            <Link
              href="/#enquiry"
              onClick={(e) => handleNavClick(e, "#enquiry")}
              className="hover:text-[#FAED26] transition-colors"
            >
              Enquiry Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
