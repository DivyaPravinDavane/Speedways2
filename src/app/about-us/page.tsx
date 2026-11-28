"use client";

import React from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function AboutUsPage() {
  return (
    <div className="bg-[#46344E] min-h-screen text-[#F5F2F5]">
      {/* Breadcrumb Bar */}
      <div className="bg-[#2E2134] border-b border-[#5A5560]/60">
        <Breadcrumbs
          items={[
            { label: "Company", href: "/" },
            { label: "About Speedways" },
          ]}
        />
      </div>

      {/* Primary About Speedways Hero Section */}
      <section className="py-14 sm:py-20 bg-[#3A2A42] border-b border-[#5A5560]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Showcase Image Card */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-[#FAED26]/40 bg-[#2E2134]">
                <Image
                  src="/images/about-speedways.jpg"
                  alt="About Speedways - Your Journey Starts Here"
                  width={900}
                  height={600}
                  className="w-full h-auto object-cover cinematic-photo-grade group-hover:scale-103 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2134]/75 via-transparent to-[#46344E]/20 pointer-events-none" />
              </div>
              <div className="mt-3 h-[2px] w-full bg-gradient-to-r from-[#FAED26] to-transparent" />
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#FAED26] tracking-wide leading-[1.05]">
                Your Journey Starts Here.
              </h1>

              <p className="text-base sm:text-lg text-[#F5F2F5] font-semibold leading-relaxed">
                At Speedways, we believe that exceptional mobility is defined not merely by the destination, but by the experience that unfolds along the way.
              </p>

              <p className="text-sm sm:text-base text-[#9D8D8F] leading-relaxed">
                We are a dedicated mobility solutions provider, bringing together premium car rental services and corporate employee transportation through a distinctive approach to comfort, reliability, and service excellence.
              </p>

              <p className="text-sm sm:text-base text-[#9D8D8F] leading-relaxed">
                Guided by an unwavering commitment to quality and professionalism, we strive to deliver thoughtfully managed transportation experiences that reflect the expectations of modern individuals and businesses. Every aspect of our service is shaped by attention to detail, operational precision, and a genuine understanding of what matters most to our clients.
              </p>

              <p className="text-sm sm:text-base text-[#9D8D8F] leading-relaxed">
                From personalised travel and executive mobility to comprehensive corporate transportation and employee commute solutions, we bring together dependable vehicles, professional chauffeurs, and seamless coordination to make every journey effortless.
              </p>

              <p className="text-sm sm:text-base text-[#9D8D8F] leading-relaxed">
                More than a transportation provider, we aspire to be a trusted mobility partner — one that values relationships, honours commitments, and consistently upholds the highest standards of service.
              </p>

              <div className="p-5 rounded-xl bg-[#2E2134] border-l-4 border-[#FAED26] border border-[#5A5560]/60">
                <p className="text-base sm:text-lg text-[#FAED26] font-bold leading-relaxed">
                  At Speedways, we don&apos;t simply take you places. We elevate the experience of getting there.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
