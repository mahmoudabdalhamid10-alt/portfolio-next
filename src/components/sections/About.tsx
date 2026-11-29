"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";
import BidiText from "@/components/ui/BidiText";

export default function About() {
  const { pick } = useLang();

  return (
    <section className="section-shell" id="about">
      <div className="section-wrap">
        <SectionTitle
          eyebrow={pick(ui.about.eyebrow.en, ui.about.eyebrow.ar)}
          title={pick(ui.about.title.en, ui.about.title.ar)}
          description={pick(ui.about.description.en, ui.about.description.ar)}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {ui.about.facts.map((fact, i) => (
            <Reveal key={fact.k.en} delay={i * 0.06}>
              <article className="h-full border-2 border-[#141414] bg-white p-6 shadow-[4px_4px_0px_#141414]">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#CA484A]">{pick(fact.k.en, fact.k.ar)}</p>
                <p className="mt-2 font-serif text-xl font-bold leading-snug text-[#141414]"><BidiText text={pick(fact.v.en, fact.v.ar)} /></p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
