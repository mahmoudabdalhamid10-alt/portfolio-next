"use client";

import Link from "next/link";
import { ui } from "@/data/i18n";
import { useLang } from "@/lib/lang";

export default function NotFound() {
  const { pick } = useLang();

  return (
    <main className="site-shell grid min-h-[60vh] place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#CA484A]">404</p>
        <h1 className="font-serif mt-3 text-5xl font-black">{pick(ui.notFound.title.en, ui.notFound.title.ar)}</h1>
        <Link href="/" className="mt-8 inline-block border-2 border-[#141414] bg-[#141414] px-7 py-3 text-xs font-black uppercase tracking-[0.14em] text-white shadow-[3px_3px_0px_#141414]">
          {pick(ui.notFound.back.en, ui.notFound.back.ar)}
        </Link>
      </div>
    </main>
  );
}
