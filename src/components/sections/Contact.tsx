"use client";

import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { links } from "@/data/links";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";

const item = "inline-flex items-center justify-center gap-3 border-2 border-[#141414] w-full px-4 py-4 text-xs sm:w-auto sm:px-7 sm:text-sm font-black uppercase tracking-[0.14em] shadow-[3px_3px_0px_#141414] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#141414]";

export default function Contact() {
  const { pick } = useLang();

  return (
    <section className="section-shell" id="contact">
      <div className="section-wrap">
        <SectionTitle
          eyebrow={pick(ui.contact.eyebrow.en, ui.contact.eyebrow.ar)}
          title={pick(ui.contact.title.en, ui.contact.title.ar)}
          description={pick(ui.contact.description.en, ui.contact.description.ar)}
        />
        <Reveal>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={`mailto:${links.email}`} className={`${item} bg-[#141414] text-white!`}><Mail size={18} className="shrink-0" /> <span className="min-w-0 break-all normal-case sm:uppercase">{links.email}</span></a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className={`${item} bg-[#FAF9F1] text-[#141414]`}><Linkedin size={18} /> LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer" className={`${item} bg-[#FAF9F1] text-[#141414]`}><Github size={18} /> GitHub</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
