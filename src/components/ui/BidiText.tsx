import { Fragment } from "react";

// Latin words inside an Arabic sentence reorder badly and break at hyphens.
// Wrapping each run in <bdi> with nowrap keeps "scikit-learn" and "FastAPI" intact.
const LATIN_RUN = /([A-Za-z][A-Za-z0-9]*(?:[#._+/-][A-Za-z0-9]+)*)/g;

export default function BidiText({ text }: { text: string }) {
  const parts = text.split(LATIN_RUN);
  return (
    <>
      {parts.map((part, index) =>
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
