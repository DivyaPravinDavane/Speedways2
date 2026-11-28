import type { Metadata } from "next";
import { Inter, Oswald, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Speedways | Corporate Car Rental & Employee Transportation Services (ETS) India",
  description: "Speedways is India's trusted corporate mobility platform operating across 185+ cities with 1,200+ fleet vehicles. Providing employee transportation services (ETS), executive car rental with chauffeur, airport transfers, VIP delegation mobility, and 24×7 central command oversight.",
  keywords: "corporate car rental, employee transportation, ETS India, corporate cab service, fleet management India, chauffeur drive corporate, airport transfers India, corporate mobility, long term car lease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable} ${bebasNeue.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#46344E] text-[#F5F2F5] font-sans flex flex-col selection:bg-[#FAED26] selection:text-[#2E2134] overflow-x-hidden antialiased">
        <Navbar />
        <main className="flex-1 w-full bg-[#46344E]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
