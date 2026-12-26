"use client";

import { useActionState } from "react";
import { sendContactMessage } from "@/app/actions/contact";
import { resumeData } from "@/lib/resumeData";

const initialState = { success: false, error: "" };

export default function Contact() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState
  );

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <section className="border-b border-white/10 px-6 pt-20 pb-12">
        <div className="mx-auto max-w-5xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
            Open to Principal / Staff / Lead Roles
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Connect
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            Hiring for a Principal Frontend Engineer, AI-native SaaS team, or
            contract leadership role? Reach out directly and I&apos;ll respond
            promptly.
          </p>
        </div>
      </section>

      {/* Content Grid */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-3">
          {/* Direct Info */}
          <div className="space-y-6 md:col-span-1">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
              <h2 className="text-lg font-bold text-white">Direct Contact</h2>
              <div className="mt-6 space-y-5 text-sm">
                <div>
                  <p className="font-mono text-xs uppercase text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${resumeData.email}`}
                    className="mt-1 block font-medium text-blue-400 hover:underline"
                  >
                    {resumeData.email}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`tel:${resumeData.phone}`}
                    className="mt-1 block font-medium text-slate-200 hover:text-white"
                  >
                    {resumeData.phone}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-xs uppercase text-slate-400">
                    Location
                  </p>
                  <p className="mt-1 font-medium text-slate-200">
                    {resumeData.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-xs uppercase text-slate-400">
                  Profiles
                </p>
                <div className="mt-3 flex gap-3">
                  <a
                    href={`https://${resumeData.links.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`https://${resumeData.links.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-400/50 hover:text-white"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-6 text-xs leading-relaxed text-slate-300">
              <p className="font-semibold text-emerald-300">
                Work &amp; Relocation Status
              </p>
              <ul className="mt-2 space-y-1.5">
                <li>• Availability: {resumeData.additionalInfo.availability}</li>
                <li>• Relocation: {resumeData.additionalInfo.relocation}</li>
                <li>• Visa: {resumeData.additionalInfo.workVisa}</li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-8">
              <form action={formAction} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Your Name
                    </label>
                    <input
                      name="name"
                      placeholder="Alex Morgan"
                      disabled={pending}
                      required
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Your Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="alex@company.com"
                      disabled={pending}
                      required
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Role / Opportunity
                  </label>
                  <input
                    name="subject"
                    placeholder="Principal Frontend Engineer — Remote / Relocation"
                    disabled={pending}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Share details about the role, team, tech stack, or interview process..."
                    rows={6}
                    disabled={pending}
                    required
                    className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={pending}
                  className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {pending ? "Sending..." : "Send Message"}
                </button>

                {state.success && (
                  <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                    <p className="text-sm font-medium text-emerald-300">
                      Message sent successfully! I&apos;ll get back to you soon.
                    </p>
                  </div>
                )}
                {state.error && (
                  <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-4">
                    <p className="text-sm font-medium text-red-300">
                      {state.error}
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
