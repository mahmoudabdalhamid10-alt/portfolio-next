/* eslint-disable @next/next/no-img-element */
"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import { photo } from "@/data/photo";
import { links } from "@/data/links";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";
import BidiText from "@/components/ui/BidiText";

const btn = "inline-flex items-center justify-center gap-3 border-2 border-[#141414] px-7 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-black uppercase tracking-[0.14em] shadow-[3px_3px_0px_#141414] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#141414] cursor-pointer";

export default function Hero() {
  const { pick } = useLang();

  return (
    <section id="home" className="relative min-h-[calc(100dvh-80px)] lg:h-[calc(100dvh-100px)] lg:min-h-0 bg-[#FAF9F1] overflow-y-hidden flex flex-col justify-between">
      <div className="absolute -bottom-6 left-6 w-16 h-16 border-2 border-[#D94A50]/30 bg-[#F4EEEC]/40 rotate-[-15deg] pointer-events-none hidden md:block" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full grid flex-1 items-center gap-8 sm:gap-10 lg:gap-12 pt-8 sm:pt-12 pb-24 sm:pb-20 lg:py-6 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center">
          <Reveal>
            <span className="inline-block px-3 py-1 text-xs font-black uppercase tracking-wider sm:tracking-widest bg-[#CA484A] text-white border-2 border-[#343630] shadow-[2px_2px_0px_#343630]">
              {pick(ui.hero.badge.en, ui.hero.badge.ar)}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="hero-title font-serif mt-4 sm:mt-6 text-[2.6rem] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.92] sm:leading-[0.9] tracking-tight text-[#343630] uppercase wrap-break-word">
              {pick(ui.hero.firstName.en, ui.hero.firstName.ar)}<br />{pick(ui.hero.lastName.en, ui.hero.lastName.ar)}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-4 sm:mt-6 flex items-center gap-3">
              <span className="block h-[2.5px] w-8 sm:w-10 bg-[#CA484A]" />
              <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#4A4849]">{pick(ui.hero.role.en, ui.hero.role.ar)}</p>
            </div>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-4 sm:mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#575650]">
              <BidiText text={pick(ui.hero.lead.en, ui.hero.lead.ar)} />
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a href="#projects" className={`${btn} bg-[#141414] text-white!`}>
                <span className="text-white!">{pick(ui.hero.seeProjects.en, ui.hero.seeProjects.ar)}</span>
              </a>
              <a href={links.github} target="_blank" rel="noreferrer" className={`${btn} bg-[#FAF9F1] text-[#141414]`}>
                <Github size={18} strokeWidth={2.5} />
                <span>GITHUB</span>
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className={`${btn} bg-[#FAF9F1] text-[#141414]`}>
                <Linkedin size={18} strokeWidth={2.5} />
                <span>LINKEDIN</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
          <Reveal className="relative w-full max-w-65 sm:max-w-[320px] md:max-w-90 lg:max-w-100" delay={0.15}>
            <div className="absolute -inset-2 sm:-inset-3 border border-[#CA484A]/60 rotate-[2.5deg] pointer-events-none" />
            <div className="relative aspect-3/4 w-full border-2 border-[#343630] bg-[#FAF9F1] shadow-[5px_5px_0px_#343630] sm:shadow-[6px_6px_0px_#343630] overflow-visible">
              <div className="absolute -top-4 left-3 sm:-top-5 sm:left-4 z-30 bg-white border-2 border-[#141414] px-3.5 py-0.5 sm:py-1 shadow-sm">
                <span className="font-serif font-black text-xs sm:text-sm tracking-[0.25em] text-[#E03D46] block pl-1">DATA</span>
              </div>
              <img src={photo} alt="Mahmoud Abdel Hamid" className="absolute inset-0 h-full w-full object-cover object-center" />
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-14 h-14 sm:w-24 sm:h-24 bg-[#ca484ad2] border border-[#343630] -rotate-3 z-10" />
              <div className="absolute -bottom-4 right-2 sm:right-4 z-20 flex items-center gap-2 bg-[#141414] px-4 py-2 text-white shadow-sm whitespace-nowrap">
                <MapPin size={13} strokeWidth={2.2} className="shrink-0" />
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase">{pick(ui.hero.location.en, ui.hero.location.ar)}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="w-full pb-4 hidden lg:flex justify-center z-10">
        <a href="#about" className="flex flex-col items-center gap-1 text-[#8F836B] hover:text-[#343630] transition-colors">
          <span className="text-[10px] font-extrabold uppercase tracking-widest">{pick(ui.hero.scroll.en, ui.hero.scroll.ar)}</span>
          <ChevronDown size={14} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
