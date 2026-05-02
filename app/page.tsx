import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Divider from "./components/Divider";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* <div className="scanline-overlay"></div> */}
      {/* <div className="noise-overlay">...</div> */}

      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Projects />
        <Divider />
        <Experience />
        <Divider />
        <Education />
        <Divider />
        <Awards />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </>
  );
}