import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Viviana Rodríguez Almanza — B2B Partnerships & Growth",
  description:
    "Innovation Catalyst driving growth across LATAM. Account Manager, Program Manager, Stakeholder Manager with 8+ years bridging startups, NGOs, and global organizations.",
  openGraph: {
    title: "Viviana Rodríguez Almanza",
    description: "B2B Partnerships & Growth | Driving Growth in Innovation Ecosystems",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
