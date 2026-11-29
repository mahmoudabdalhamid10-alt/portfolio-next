"use client";

import { Fragment } from "react";
import { useLang } from "@/lib/lang";

// Latin words inside an Arabic sentence reorder badly and break at hyphens, so in
// Arabic each Latin run (including multi-word names like "NASA Space Apps") is
// isolated and kept on one line. English output is left exactly as it was.
const LATIN_RUN = /([A-Za-z][A-Za-z0-9]*(?:[#._+/-][A-Za-z0-9]+)*(?: [A-Za-z0-9][A-Za-z0-9#._+/-]*)*)/g;

export default function BidiText({ text }: { text: string }) {
  const { lang } = useLang();

  if (lang !== "ar") return <>{text}</>;

  return (
    <>
      {text.split(LATIN_RUN).map((part, index) =>
        /^[A-Za-z]/.test(part) ? (
          <bdi key={index} dir="ltr" className="inline-block whitespace-nowrap">
            {part}
          </bdi>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
