import Hero from "@/components/Hero";
import About from "@/components/About";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Websites from "@/components/Websites";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Reveals from "@/components/Reveals";

// One framed column, top to bottom: who I am, my numbers, who I've worked for, what I do,
// the work, the websites, my experience, then a way to reach me.
export default function Home() {
  return (
    <div className="frame" suppressHydrationWarning>
      <main id="main">
        <Hero />
        <About />
        <Clients />
        <Services />
        <Portfolio />
        <Websites />
        <Experience />
      </main>
      <Contact />
      <Reveals />
    </div>
  );
}
