"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { resumeData } from "@/lib/resumeData";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Case Studies" },
  { href: "/experiences", label: "Experience" },
  { href: "/about", label: "About & Skills" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 px-6 py-4 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 transition hover:opacity-90"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-md shadow-blue-600/20">
            <span className="text-lg font-bold text-white">R</span>
          </div>
          <div>
            <div className="text-base font-bold text-white sm:text-lg">
              {resumeData.name}
            </div>
            <div className="font-mono text-[11px] text-blue-400">
              {resumeData.title}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href="/Syed-Reejaul-Hussain-Resume.pdf"
            download="Syed-Reejaul-Hussain-Resume.pdf"
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-400/40 hover:text-white"
          >
            Resume PDF
          </a>
          <Link
            href="/contact"
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Hire / Contact
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full right-0 left-0 flex flex-col gap-2 border-b border-white/10 bg-slate-950/95 px-6 py-4 shadow-xl backdrop-blur-md md:hidden">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="/Syed-Reejaul-Hussain-Resume.pdf"
              download="Syed-Reejaul-Hussain-Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-center text-sm font-medium text-slate-200 transition hover:border-blue-400/40 hover:text-white"
            >
              Download Resume (PDF)
            </a>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-blue-600 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Hire / Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
