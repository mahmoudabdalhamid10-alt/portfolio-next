import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

const tints = ["#F4EEEC", "#E8F4F1", "#F6F0DC", "#ECE9F6", "#E9F0F8", "#F7E9E9", "#EAF3E4"];

export default function Projects() {
  return (
    <section className="section-shell" id="projects">
      <div className="section-wrap">
        <SectionTitle eyebrow="Work" title="Selected projects" description="Each page lists what was measured, what the numbers say, and what they do not." />
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.06} className="h-full">
              <Link href={`/projects/${p.slug}/`} className="group flex h-full flex-col border-2 border-[#141414] bg-white shadow-[4px_4px_0px_#141414] transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#141414]">
                <div className="flex h-36 items-end border-b-2 border-[#141414] p-5" style={{ background: tints[i % tints.length] }}>
                  <span className="font-serif text-3xl font-black leading-none text-[#141414]">{p.name}</span>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <p className="text-sm leading-relaxed text-[#575650]">{p.tag}</p>
                  <div className="mt-auto flex items-baseline gap-2 border-t border-dashed border-[#141414]/30 pt-4">
                    <span className="font-serif text-2xl font-black text-[#CA484A]">{p.metrics[0].value}</span>
                    <span className="text-xs text-[#73726C]">{p.metrics[0].label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 3).map((s) => (
                      <span key={s} className="border border-[#141414] px-2 py-0.5 font-mono text-[10.5px] font-bold uppercase">{s}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[#141414] group-hover:text-[#CA484A]">
                    Read more <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
