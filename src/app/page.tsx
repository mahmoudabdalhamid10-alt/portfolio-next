import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Statistics from "@/components/sections/Statistics";
import Technologies from "@/components/sections/Technologies";
import Projects from "@/components/sections/Projects";
import OpenSource from "@/components/sections/OpenSource";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <main className="site-shell">
      <Hero />
      <About />
      <Statistics />
      <Technologies />
      <Projects />
      <OpenSource />
      <Contact />
    </main>
  );
}
