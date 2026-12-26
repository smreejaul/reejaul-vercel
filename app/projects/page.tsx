import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { resumeData } from "@/lib/resumeData";
import ProjectGallery from "@/component/ProjectGallery";

export const metadata: Metadata = {
  title: "Case Studies & Projects",
  description:
    "Enterprise SaaS, AI regulatory intelligence (Ask Kaia), predictive analytics (Lumify360), GRC platforms (Predict360), and healthcare marketplaces architected by Syed Reejaul Hussain.",
};

export default function Projects() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <section className="border-b border-white/10 px-6 pt-20 pb-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Production Systems &amp; Architecture
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering Case Studies
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-400">
            Real-world enterprise SaaS, AI-powered compliance tools, and
            high-throughput data platforms shipped for US banking, healthcare,
            and global organizations.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="px-6 py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-12">
          {resumeData.keyProjects.map((project, idx) => (
            <article
              key={project.slug}
              id={project.slug}
              className="scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 transition hover:border-blue-500/40"
            >
              <div className="p-8 md:p-10">
                {/* Project Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-300">
                      0{idx + 1} · {project.category}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                      {project.role}
                    </span>
                  </div>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {project.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Challenge / Architecture / Outcome */}
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
                      The Challenge
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                      Architecture
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.architecture}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                      Outcome
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-8">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Key Engineering Highlights
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-8">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Tech Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Visuals / Lightbox */}
                {project.images && <ProjectGallery images={project.images} />}
              </div>

              <div className="h-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600" />
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-slate-900/40 px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white">
            Want to walk through these architectures live?
          </h2>
          <p className="mt-3 text-base text-slate-400">
            I&apos;m happy to discuss micro-frontend trade-offs, AG Grid
            performance tuning, or AI-assisted delivery workflows in an
            interview.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Schedule a Conversation
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
