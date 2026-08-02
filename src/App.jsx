import { useEffect } from "react";
import Background from "./components/Background";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";

export default function App() {
  useEffect(() => {
    const handleScroll = () => {
      document.body.style.setProperty("--scroll-y", window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Background />
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
