"use client";

import Reveal from "@/components/ui/Reveal";
import Counter from "@/components/ui/Counter";
import { stats } from "@/data/stats";
import { useLang } from "@/lib/lang";
import BidiText from "@/components/ui/BidiText";

export default function Statistics() {
  const { pick } = useLang();

  return (
    <section className="relative bg-[#FAF9F1] py-16 lg:py-24 overflow-hidden" id="results">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-stretch">
          {stats.map((stat, index) => (
            <Reveal key={stat.label.en} delay={index * 0.07} className="h-full">
              <article className="group relative h-full min-h-40 sm:min-h-52 border-2 border-[#141414] bg-white p-7 text-center flex flex-col justify-center items-center transition-all duration-300 hover:-translate-x-1.5 hover:-translate-y-1.5 hover:shadow-[7px_7px_0px_#141414] cursor-default">
                <div className="font-serif text-5xl lg:text-6xl font-black text-[#141414] tracking-tight mb-3">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="text-[15px] font-extrabold text-[#141414] tracking-tight mb-2 uppercase">{pick(stat.label.en, stat.label.ar)}</h3>
                <p className="text-xs sm:text-sm text-[#73726C] leading-relaxed max-w-52 font-normal"><BidiText text={pick(stat.description.en, stat.description.ar)} /></p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
