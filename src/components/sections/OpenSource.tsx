"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { openSource } from "@/data/links";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";
import BidiText from "@/components/ui/BidiText";

const badge: Record<string, string> = {
  MERGED: "bg-[#CA484A] text-white",
  OPEN: "bg-[#06D0BA] text-[#141414]",
  CLOSED: "bg-[#E4E1D6] text-[#141414]",
};

export default function OpenSource() {
  const { pick } = useLang();

  return (
    <section className="section-shell" id="open-source">
      <div className="section-wrap">
        <SectionTitle
          eyebrow={pick(ui.openSource.eyebrow.en, ui.openSource.eyebrow.ar)}
          title={pick(ui.openSource.title.en, ui.openSource.title.ar)}
          description={pick(ui.openSource.description.en, ui.openSource.description.ar)}
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-5">
          {openSource.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.06}>
              <a href={o.url} target="_blank" rel="noreferrer" className="flex flex-col gap-3 border-2 border-[#141414] bg-white p-6 shadow-[4px_4px_0px_#141414] transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#141414] sm:flex-row sm:items-start">
                <span className={`w-fit border-2 border-[#141414] px-3 py-1 font-mono text-[11px] font-black tracking-widest ${badge[o.status]}`}>{o.status}</span>
                <div>
                  <h3 className="font-serif text-xl font-black">{o.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#575650]"><BidiText text={pick(o.text.en, o.text.ar)} /></p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
