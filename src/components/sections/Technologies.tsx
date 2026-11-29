"use client";

import { Braces, Database, LockKeyhole, Wrench } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { skillGroups } from "@/data/skills";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";

const icons = [Braces, Database, LockKeyhole, Wrench];

export default function Technologies() {
  const { pick } = useLang();

  return (
    <section className="section-shell" id="technologies">
      <div className="section-wrap">
        <SectionTitle
          eyebrow={pick(ui.technologies.eyebrow.en, ui.technologies.eyebrow.ar)}
          title={pick(ui.technologies.title.en, ui.technologies.title.ar)}
          description={pick(ui.technologies.description.en, ui.technologies.description.ar)}
        />
        <div className="tech-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={group.title.en} delay={index * 0.06}>
                <article className="tech-card h-full">
                  <div className="tech-icon"><Icon size={20} /></div>
                  <h3 className="display-font text-3xl font-semibold tracking-[-0.03em]">{pick(group.title.en, group.title.ar)}</h3>
                  <div className="chip-list mt-5">
                    {group.items.map((item) => <span key={item} className="chip">{item}</span>)}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-24 hidden h-20 w-40 rotate-18 border-2 border-[#ef3547]/35 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-8 hidden h-24 w-24 rotate-[-18deg] border-2 border-[#ef3547]/35 lg:block"
      />
    </section>
  );
}
