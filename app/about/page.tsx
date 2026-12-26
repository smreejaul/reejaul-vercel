import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@heroicons/react/24/outline";
import { resumeData } from "@/lib/resumeData";

export const metadata: Metadata = {
  title: "About & Technical Skills",
  description:
    "12+ years of enterprise SaaS, React, TypeScript, Next.js, Node.js, Micro-Frontends, and Multi-Agent AI Workflows.",
};

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero */}
      <section className="border-b border-white/10 px-6 pt-20 pb-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Engineering Profile
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            About Me
          </h1>
          <p className="mt-5 max-w-4xl text-lg leading-relaxed text-slate-300">
            {resumeData.summary}
          </p>

          {/* Relocation & Work Authorization Strip */}
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300">
              Availability: {resumeData.additionalInfo.availability}
            </span>
            <span className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300">
              Relocation: {resumeData.additionalInfo.relocation}
            </span>
            <span className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300">
              Work Visa: {resumeData.additionalInfo.workVisa}
            </span>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="border-b border-white/10 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Technical Skills &amp; AI Workflows
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {Object.entries(resumeData.coreSkills).map(([category, skills]) => (
              <div
                key={category}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-slate-200 transition hover:border-blue-400/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Expertise */}
      <section className="border-b border-white/10 bg-slate-900/30 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Enterprise Domain Expertise
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {resumeData.domainExpertise.map((domain) => (
              <div
                key={domain}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-slate-900/70 p-5"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                  <CheckIcon className="h-4 w-4" />
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {domain}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications, Education, Languages */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-8">
              <h3 className="text-xl font-bold text-white">Certifications</h3>
              <ul className="mt-6 space-y-4">
                {resumeData.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-400" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-8">
              <h3 className="text-xl font-bold text-white">Education</h3>
              <div className="mt-6 space-y-6">
                {resumeData.education.map((edu) => (
                  <div key={edu.degree}>
                    <p className="font-semibold text-white">{edu.degree}</p>
                    <p className="mt-1 text-sm text-slate-300">{edu.school}</p>
                    {edu.year && (
                      <p className="mt-0.5 font-mono text-xs text-slate-400">
                        {edu.year}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/70 p-8">
            <h3 className="text-xl font-bold text-white">Languages</h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {resumeData.languages.map((lang) => (
                <div
                  key={lang.language}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3"
                >
                  <span className="font-medium text-white">{lang.language}</span>
                  <span className="text-xs text-slate-400">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-between gap-4">
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              View Full Work Experience
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
