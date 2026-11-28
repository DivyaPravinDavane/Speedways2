"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PhoneCall,
  Mail,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on scroll according to the exact company flow
  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = [
      "about",
      "services",
      "fleet",
      "technology",
      "safety",
      "leadership",
      "testimonials",
      "why-us",
      "enquiry",
    ];
    const handleScrollSection = () => {
      const scrollPosition = window.scrollY + 140;
      if (window.scrollY < 200) {
        setActiveSection("about");
        return;
      }
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection((prev) => (prev !== id ? id : prev));
          return;
        }
      }
      setActiveSection("about");
    };
    handleScrollSection();
    window.addEventListener("scroll", handleScrollSection, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSection);
  }, [pathname]);

  // Handle hash on initial load or route transition
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          const headerOffset = 76;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
          setActiveSection(id === "hero" ? "about" : id);
        }, 150);
      }
    }
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setIsMobileMenuOpen(false);
    const targetId = hash.replace("#", "");
    if (pathname === "/") {
      e.preventDefault();
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const headerOffset = 76;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        window.history.pushState(null, "", hash);
        setActiveSection(targetId === "hero" ? "about" : targetId);
      }
    }
  };

  const navLinks = [
    { label: "About", hash: "#about", id: "about" },
    { label: "Services", hash: "#services", id: "services" },
    { label: "Vehicle Segments", hash: "#fleet", id: "fleet" },
    { label: "Technology", hash: "#technology", id: "technology" },
    { label: "Safety", hash: "#safety", id: "safety" },
    { label: "Leadership", hash: "#leadership", id: "leadership" },
    { label: "Testimonials", hash: "#testimonials", id: "testimonials" },
    { label: "Why Speedways", hash: "#why-us", id: "why-us" },
    { label: "Enquiry", hash: "#enquiry", id: "enquiry" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#2E2134]/95 backdrop-blur-xl shadow-[0_14px_35px_-10px_rgba(18,10,24,0.75)] border-b border-[#FAED26]/25"
          : "bg-[#46344E]/90 backdrop-blur-md border-b border-[#5A5560]/50"
      }`}
    >
      {/* Top Corporate Utility Bar */}
      <div className="bg-[#261A2C] text-[#9D8D8F] text-[11px] py-1 px-6 sm:px-10 lg:px-12 xl:px-16 border-b border-[#5A5560]/40 hidden md:block">
        <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 text-[#9D8D8F] font-medium">
            <a href="tel:9820630817" className="flex items-center gap-1.5 hover:text-[#FAED26] transition-colors">
              <PhoneCall className="w-3 h-3 text-[#FAED26]" />
              <span>24×7 Central Support: <strong className="text-[#F5F2F5]">+91 98206 30817</strong></span>
            </a>
            <span className="text-[#5A5560]">|</span>
            <a href="mailto:info@speedwaysftm.com" className="flex items-center gap-1.5 hover:text-[#FAED26] transition-colors">
              <Mail className="w-3 h-3 text-[#FAED26]" />
              <span>Corporate RFPs: <strong className="text-[#F5F2F5]">info@speedwaysftm.com</strong></span>
            </a>
            <span className="text-[#5A5560]">|</span>
            <Link
              href="/#enquiry"
              onClick={(e) => handleNavClick(e, "#enquiry")}
              className="flex items-center gap-1.5 text-[#9D8D8F] hover:text-[#FAED26] transition-colors"
            >
              <ArrowRight className="w-3 h-3 text-[#FAED26]" />
              <span>Get in touch for more details</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 1. MAIN NAVBAR */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between gap-2 lg:gap-3 xl:gap-6 h-[64px]">
          {/* Brand Logo (Official SPEEDWAYS Logo) */}
          <Link
            href="/#about"
            onClick={(e) => handleNavClick(e, "#about")}
            className="flex items-center group shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/speedways-wordmark.png"
              alt="SPEEDWAYS Fleet & Travel Management"
              className="h-5 xl:h-6 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation Links: In-Page Section Anchors Following Requested Flow */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1.5 2xl:space-x-3 text-[11.5px] xl:text-[12.5px] 2xl:text-[13px] font-medium text-[#F5F2F5]/85">
            {navLinks.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;

              return (
                <Link
                  key={item.id}
                  href={`/${item.hash}`}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className={`relative transition-colors py-6 px-1 xl:px-1.5 2xl:px-2 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-[#FAED26] font-semibold"
                      : "text-[#F5F2F5]/80 hover:text-[#FAED26]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-1 h-[2px] bg-[#FAED26] shadow-[0_0_10px_rgba(250,237,38,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Element: Attach Your Fleet Button */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <span className="h-5 w-px bg-[#FAED26]/40" aria-hidden="true" />
            <Link
              href="/#enquiry"
              onClick={(e) => handleNavClick(e, "#enquiry")}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#FAED26] hover:bg-[#f5e50f] active:scale-98 text-[#2E2134] font-bold text-xs xl:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer shadow-[0_4px_18px_rgba(250,237,38,0.28)] hover:shadow-[0_6px_24px_rgba(250,237,38,0.45)]"
            >
              Attach Your Fleet
            </Link>
          </div>

          {/* Mobile Hamburger Toggle (Visible on < lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/#enquiry"
              onClick={(e) => handleNavClick(e, "#enquiry")}
              className="px-4 py-2 rounded-lg bg-[#FAED26] text-[#2E2134] text-xs font-bold shadow-[0_2px_12px_rgba(250,237,38,0.25)]"
            >
              Enquiry
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-lg text-[#F5F2F5] hover:text-[#FAED26] hover:bg-[#5A5560]/40 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE RESPONSIVE DRAWER */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#2E2134] border-b border-[#5A5560] px-5 pt-3 pb-6 space-y-3 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-4">
          <div className="p-3 rounded-xl bg-[#46344E] border border-[#FAED26]/30 text-center mb-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-[#FAED26] block">
              &ldquo;YOUR JOURNEY STARTS HERE…&rdquo;
            </span>
            <span className="text-[10px] text-[#9D8D8F]">
              India&apos;s Premier B2B Fleet &amp; Travel Partner
            </span>
          </div>

          <div className="space-y-1">
            {[
              { hash: "#about", id: "about", label: "About Speedways & USP" },
              { hash: "#services", id: "services", label: "Mobility Services" },
              { hash: "#fleet", id: "fleet", label: "Vehicle Segments (Moving)" },
              { hash: "#technology", id: "technology", label: "Technology Platform" },
              { hash: "#safety", id: "safety", label: "Safety & Compliance" },
              { hash: "#leadership", id: "leadership", label: "Leadership Team" },
              { hash: "#testimonials", id: "testimonials", label: "Client Testimonials" },
              { hash: "#why-us", id: "why-us", label: "Why Speedways" },
              { hash: "#enquiry", id: "enquiry", label: "Enquiry & RFP Desk" },
            ].map((item) => (
              <Link
                key={item.id}
                href={`/${item.hash}`}
                onClick={(e) => handleNavClick(e, item.hash)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                  pathname === "/" && activeSection === item.id
                    ? "bg-[#46344E] text-[#FAED26] border-l-2 border-[#FAED26]"
                    : "text-[#F5F2F5]/90 hover:bg-[#46344E]/60 hover:text-[#FAED26]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-4 border-t border-[#5A5560]/50 flex flex-col gap-2.5">
            <Link
              href="/#enquiry"
              onClick={(e) => handleNavClick(e, "#enquiry")}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#FAED26] text-[#2E2134] text-sm font-bold shadow-md"
            >
              <span>Submit Corporate Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:9820630817"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#46344E] text-[#F5F2F5] text-xs font-bold border border-[#5A5560]"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#FAED26]" />
              <span>24×7 Operations: 9820630817</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
