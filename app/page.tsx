import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ImpactMetrics from "@/components/ImpactMetrics";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Awards from "@/components/Awards";
import Education from "@/components/Education";
import Volunteer from "@/components/Volunteer";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ImpactMetrics />
        <Experience />
        <Skills />
        <Awards />
        <Education />
        <Volunteer />
        <Contact />
      </main>
    </>
  );
}
