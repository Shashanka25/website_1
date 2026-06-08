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
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
