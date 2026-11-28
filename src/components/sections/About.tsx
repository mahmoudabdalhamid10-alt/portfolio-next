import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";

const facts = [
  ["Studying", "AI & Data Science, Luxor University (graduating 2027)"],
  ["Based in", "Sohag, Egypt"],
  ["Focus", "Machine learning, recommenders, time series, Arabic NLP"],
  ["Habit", "Every project states what it measured and where it fails"],
];

export default function About() {
  return (
    <section className="section-shell" id="about">
      <div className="section-wrap">
        <SectionTitle eyebrow="About" title="Data to models to products" description="I like projects that go all the way: clean data, a model I can defend, and something a person can open and use." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {facts.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.06}>
              <article className="h-full border-2 border-[#141414] bg-white p-6 shadow-[4px_4px_0px_#141414]">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#CA484A]">{k}</p>
                <p className="mt-2 font-serif text-xl font-bold leading-snug text-[#141414]">{v}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
