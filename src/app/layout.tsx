import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Grain from "@/components/Grain";
import Preloader from "@/components/Preloader";
import AmbientBackground from "@/components/AmbientBackground";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OBSIDIAN — Automotive Detailing Atelier",
  description:
    "OBSIDIAN is a private automotive detailing atelier for ceramic coating, paint correction, PPF, and full-spectrum vehicle care. Precision, perfected in the dark.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full`}>
      <body className="min-h-full bg-obsidian-1 text-ivory antialiased cursor-none">
        <AmbientBackground />
        <Grain />
        <Preloader />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
