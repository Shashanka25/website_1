import type { Metadata } from "next";
import { Playfair_Display, Metrophobic } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const metrophobic = Metrophobic({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-metrophobic",
});

export const metadata: Metadata = {
  title: "Lumina Architecture",
  description: "High-End Minimalism architectural design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${metrophobic.variable}`}>
      <head>
        {/* In globals.css this ended up below other rules, where browsers ignore it. */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* The rules are for text fonts and pages/. "block" keeps icon names from flashing up as words. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=block"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
