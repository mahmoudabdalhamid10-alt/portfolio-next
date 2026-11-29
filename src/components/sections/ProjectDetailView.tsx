"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";
import BidiText from "@/components/ui/BidiText";

export default function ProjectDetailView({ project: p, prev, next }: { project: Project; prev: Project; next: Project }) {
  const { lang, pick } = useLang();
  const bullets = lang === "ar" ? p.ar.bullets : p.bullets;

  return (
    <main className="site-shell">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-16">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#141414] hover:text-[#CA484A]">
          <ArrowLeft size={14} className="rtl:-scale-x-100" /> {pick(ui.detail.allProjects.en, ui.detail.allProjects.ar)}
        </Link>

        <h1 className="font-serif mt-6 text-4xl min-[400px]:text-5xl sm:text-6xl lg:text-7xl wrap-break-word font-black leading-[0.95] tracking-tight">{p.name}</h1>
        <p className="mt-4 max-w-2xl text-lg text-[#575650]"><BidiText text={pick(p.tag, p.ar.tag)} /></p>

        <div className="mt-6 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-2 border-[#141414] bg-[#141414] px-5 py-3 text-xs font-black uppercase tracking-[0.14em] text-white! shadow-[3px_3px_0px_#CA484A] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5">
              <span className="text-white!">{l.label}</span> <ExternalLink size={14} />
            </a>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="border-2 border-[#141414] bg-white p-6 shadow-[4px_4px_0px_#141414]">
              <div className="font-serif text-4xl font-black text-[#CA484A]">{m.value}</div>
              <div className="mt-2 text-sm text-[#575650]">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl font-black">{pick(ui.detail.whatItIs.en, ui.detail.whatItIs.ar)}</h2>
            <p className="mt-3 leading-7 text-[#575650]"><BidiText text={pick(p.summary, p.ar.summary)} /></p>
            <h2 className="font-serif mt-10 text-3xl font-black">{pick(ui.detail.whatIBuilt.en, ui.detail.whatIBuilt.ar)}</h2>
            <ul className="mt-3 space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-7 text-[#575650]">
                  <span className="mt-3 h-2 w-2 shrink-0 bg-[#CA484A]" />
                  <BidiText text={b} />
                </li>
              ))}
            </ul>
            <div className="mt-10 border-2 border-[#141414] bg-[#F6F0DC] p-6 shadow-[4px_4px_0px_#141414]">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#CA484A]">{pick(ui.detail.honestReading.en, ui.detail.honestReading.ar)}</p>
              <p className="mt-2 leading-7 text-[#141414]"><BidiText text={pick(p.note, p.ar.note)} /></p>
            </div>
          </div>
          <aside>
            <h2 className="font-serif text-3xl font-black">{pick(ui.detail.stack.en, ui.detail.stack.ar)}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="border-2 border-[#141414] bg-white px-3 py-1 font-mono text-xs font-bold uppercase">{s}</span>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-16 grid gap-4 border-t-2 border-[#141414] pt-8 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}/`} className="flex min-h-11 items-center gap-3 font-serif text-xl font-black hover:text-[#CA484A]">
            <ArrowLeft size={18} className="rtl:-scale-x-100" /> {prev.name}
          </Link>
          <Link href={`/projects/${next.slug}/`} className="flex min-h-11 items-center justify-start gap-3 font-serif text-xl font-black hover:text-[#CA484A] sm:justify-end">
            {next.name} <ArrowRight size={18} className="rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </main>
  );
}
