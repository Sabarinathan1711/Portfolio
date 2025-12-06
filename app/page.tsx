import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Certifications from "@/components/sections/Certifications";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import GetInTouch from "@/components/sections/GetInTouch";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Certifications />
      <Experience />
      <Projects />
      <Contact />
      <GetInTouch />
      <Footer />
    </main>
  );
}

