import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CpuChipIcon,
  SparklesIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { resumeData } from "@/lib/resumeData";

export default function Home() {
  const featuredProjects = resumeData.keyProjects.filter(
    (p) => p.featuredOnHome
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 bg-slate-950 px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        {/* Subtle ambient grid & glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.16),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Status Pill */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {resumeData.availability}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-slate-300">
              {resumeData.location}
            </span>
          </div>

          {/* Headline */}
          <div className="max-w-4xl">
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-blue-400">
              {resumeData.title} · 12+ Years Experience
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.08]">
              Architecting enterprise{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                AI SaaS &amp; React platforms
              </span>{" "}
              at scale.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              {resumeData.subtitle}
            </p>
          </div>

          {/* Primary CTAs & Social Links */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
            >
              Explore Case Studies
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <a
              href="/Syed-Reejaul-Hussain-Resume.pdf"
              download="Syed-Reejaul-Hussain-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-6 py-3.5 text-sm font-semibold text-blue-200 transition hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              Download Resume (PDF)
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              Hire / Contact Me
            </Link>
            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={`https://${resumeData.links.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
              >
                LinkedIn
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://${resumeData.links.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-blue-400/40 hover:text-white"
              >
                GitHub
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Core Stack Strip */}
          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-400">
              Core Engineering Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Redux Toolkit",
                "Micro-Frontends",
                "AG Grid",
                "Plotly",
                "Tailwind CSS",
                "Multi-Agent AI Workflows",
                "CI/CD & Testing",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bento Impact Metrics */}
      <section className="border-b border-white/10 bg-slate-900/40 px-6 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {resumeData.impactStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 transition hover:border-blue-500/40"
            >
              <div className="text-4xl font-bold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-blue-400">
                {stat.label}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AI-Native Engineering & Velocity */}
      <section className="border-b border-white/10 bg-slate-950 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
                <SparklesIcon className="h-4 w-4" />
                2026 Engineering Differentiator
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {resumeData.aiWorkflows.headline}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-400">
                {resumeData.aiWorkflows.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {resumeData.aiWorkflows.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200"
                >
                  <CpuChipIcon className="h-3.5 w-3.5 text-indigo-400" />
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {resumeData.aiWorkflows.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-900/50 p-6"
              >
                <div>
                  <span className="inline-block rounded-md bg-blue-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-blue-300">
                    {pillar.metric}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Enterprise Case Studies */}
      <section className="border-b border-white/10 bg-slate-900/30 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                Selected Production Systems
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Enterprise Case Studies
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
            >
              View all {resumeData.keyProjects.length} case studies
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {featuredProjects.map((project) => {
              const previewImage = project.images?.[0];
              return (
                <article
                  key={project.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/90 transition hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-950/40"
                >
                  {previewImage && (
                    <div className="relative h-48 w-full overflow-hidden border-b border-white/10 bg-slate-950">
                      <Image
                        src={previewImage.src}
                        alt={previewImage.label}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-md border border-white/15 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm">
                        {project.category}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs text-blue-400">
                      {project.role}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {project.highlights.slice(0, 2).map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6">
                      <Link
                        href={`/projects#${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 transition group-hover:text-blue-300"
                      >
                        Read architecture &amp; visuals
                        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recruiter / Hiring CTA */}
      <section className="bg-slate-950 px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl border border-blue-500/20 bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/40 p-8 text-center sm:p-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Immediate Availability · Remote or Relocation
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Looking for a Principal Frontend or AI-Native Engineer?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
            I bring 12+ years of enterprise SaaS delivery, team leadership
            across 4 squads, and proven multi-agent AI velocity. Open to
            full-time, contract, and employer-sponsored relocation roles.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Get In Touch
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View 12+ Year Career History
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
