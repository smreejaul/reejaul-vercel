import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { resumeData } from "@/lib/resumeData";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "12+ years of professional software engineering experience at 360factors, Plego Technologies, Techertz, and Coincept Solutions.",
};

export default function ExperiencesPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <section className="border-b border-white/10 px-6 pt-20 pb-14">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-400">
              <BriefcaseIcon className="h-5 w-5" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Professional Experience
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-400">
              12+ years progressing from Frontend Developer to Principal
              Software Engineer leading 4 development teams in US enterprise
              SaaS.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            View Case Studies
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl space-y-8">
          {resumeData.experience.map((exp) => (
            <article
              key={`${exp.company}-${exp.duration}`}
              className="rounded-3xl border border-white/10 bg-slate-900/70 p-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                    {exp.duration} · {exp.location}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {exp.role}
                  </h2>
                  <p className="mt-1 text-base font-medium text-slate-300">
                    {exp.company}
                  </p>
                </div>
              </div>

              {exp.tech && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <ul className="mt-6 space-y-3.5 border-t border-white/10 pt-6">
                {exp.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <ChevronRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
