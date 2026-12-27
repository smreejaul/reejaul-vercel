import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090d16",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://syed-reejaul-hussain.vercel.app"),
  title: {
    default:
      "Syed Reejaul Hussain | Principal Software Engineer — React, Next.js, TypeScript & AI Workflows",
    template: "%s | Syed Reejaul Hussain",
  },
  description:
    "Principal Software Engineer with 12+ years of experience building enterprise SaaS platforms, AI-driven intelligence tools (Ask Kaia), micro-frontends, and high-throughput data dashboards. Leading 4 teams and accelerating roadmaps by 75% with multi-agent AI workflows.",
  keywords: [
    "Principal Software Engineer",
    "Staff Frontend Engineer",
    "Frontend Architect",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Micro-Frontends",
    "AI Workflows",
    "Agentic Workflows",
    "Enterprise SaaS",
    "AG Grid",
    "Syed Reejaul Hussain",
  ],
  creator: "Syed Reejaul Hussain",
  openGraph: {
    title:
      "Syed Reejaul Hussain | Principal Software Engineer (React, TypeScript, AI SaaS)",
    description:
      "12+ years architecting enterprise SaaS, 50+ component micro-frontend systems, and AI-powered regulatory platforms. Available immediately for remote & relocation.",
    url: "https://syed-reejaul-hussain.vercel.app",
    siteName: "Syed Reejaul Hussain — Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Reejaul Hussain | Principal Software Engineer",
    description:
      "12+ years building enterprise React/TypeScript SaaS, micro-frontends, and AI-driven platforms.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30 selection:text-blue-200">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
