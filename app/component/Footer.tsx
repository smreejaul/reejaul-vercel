import Link from "next/link";
import { resumeData } from "@/lib/resumeData";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-slate-950 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
        <div>
          <p className="font-medium text-slate-300">
            &copy; {new Date().getFullYear()} {resumeData.name} ·{" "}
            {resumeData.title}
          </p>
          <p className="mt-1 text-slate-500">{resumeData.availability}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/Syed-Reejaul-Hussain-Resume.pdf"
            download="Syed-Reejaul-Hussain-Resume.pdf"
            className="transition hover:text-white"
          >
            Resume (PDF)
          </a>
          <a
            href={`https://${resumeData.links.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={`https://${resumeData.links.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            GitHub
          </a>
          <a
            href={`mailto:${resumeData.email}`}
            className="transition hover:text-white"
          >
            {resumeData.email}
          </a>
          <Link href="/contact" className="text-blue-400 transition hover:text-blue-300">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
