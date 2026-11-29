"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X, Languages } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import { links } from "@/data/links";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";

const nav = [
  { href: "/", label: ui.nav.home },
  { href: "/#about", label: ui.nav.about },
  { href: "/#skills", label: ui.nav.skills },
  { href: "/#projects", label: ui.nav.projects },
  { href: "/#open-source", label: ui.nav.openSource },
  { href: "/#contact", label: ui.nav.contact },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 10));
  const { lang, toggle, pick } = useLang();

  return (
    <header className={`sticky top-0 z-50 bg-[#FAF9F1]/95 backdrop-blur-md transition-all duration-300 ${scrolled ? "border-b-2 border-[#141414]" : "border-b-2 border-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex h-20 xl:h-24 items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="group flex items-center gap-3.5 outline-none" aria-label="Home">
          <span className="grid h-11 w-11 xl:h-12 xl:w-12 place-items-center border-2 border-[#141414] bg-[#CA484A] font-serif text-xl font-black text-white shadow-[2px_2px_0px_#141414]">M</span>
          <span className="font-serif text-2xl sm:text-3xl xl:text-4xl font-black tracking-tight text-[#141414]">
            MAHMOUD<span className="text-[#E03D46]">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:gap-3 lg:flex">
          {nav.map(({ href, label }) => (
            <Link key={href} href={href} className="relative px-3 py-2 text-[12px] xl:text-[13px] font-black uppercase tracking-widest text-[#141414] transition-colors hover:text-[#CA484A]">
              {pick(label.en, label.ar)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href={links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-2 border-[#141414] bg-[#FAF9F1] px-5 py-2.5 text-[12px] font-black uppercase tracking-[0.12em] text-[#141414] shadow-[3px_3px_0px_#141414] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#141414]">
            <Github size={16} strokeWidth={2.4} />
            <span>GITHUB</span>
          </a>
          <button
            onClick={toggle}
            aria-label={pick(ui.toggle.ariaToArabic.en, ui.toggle.ariaToArabic.ar)}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-[#141414] bg-[#CA484A] px-4 py-2.5 text-[12px] font-black tracking-[0.06em] text-white shadow-[3px_3px_0px_#141414] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#141414]"
          >
            <Languages size={16} strokeWidth={2.4} />
            <span>{pick(ui.toggle.toArabic.en, ui.toggle.toArabic.ar)}</span>
          </button>
        </div>

        <div className="lg:hidden">
          <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center border-2 border-[#141414] bg-[#FAF9F1] text-[#141414] shadow-[2px_2px_0_#141414]" aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={20} strokeWidth={2.5} /> : <Menu size={20} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {scrolled && (
        <div className="absolute -bottom-0.75 left-0 h-[4.5px] w-full overflow-hidden pointer-events-none">
          <motion.div style={{ scaleX: scrollYProgress, transformOrigin: "left" }} className="h-full w-full bg-[#E03D46]" />
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden border-t-2 border-[#141414] bg-[#FAF9F1] px-6 py-6 lg:hidden">
            <nav className="flex flex-col space-y-5">
              {nav.map(({ href, label }) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="font-serif text-2xl font-black text-[#141414] hover:text-[#CA484A]">
                  {lang === "ar" ? label.ar : label.en.charAt(0) + label.en.slice(1).toLowerCase()}
                </Link>
              ))}
              <a href={links.github} target="_blank" rel="noreferrer" className="font-serif text-2xl font-black text-[#E03D46]">GitHub</a>
              <button
                onClick={() => { toggle(); setOpen(false); }}
                aria-label={pick(ui.toggle.ariaToArabic.en, ui.toggle.ariaToArabic.ar)}
                className="inline-flex w-fit cursor-pointer items-center gap-2 border-2 border-[#141414] bg-[#CA484A] px-4 py-2 text-sm font-black text-white shadow-[3px_3px_0px_#141414]"
              >
                <Languages size={16} strokeWidth={2.4} />
                <span>{pick(ui.toggle.toArabic.en, ui.toggle.toArabic.ar)}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
