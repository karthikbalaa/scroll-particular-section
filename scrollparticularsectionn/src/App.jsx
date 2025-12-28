import { useRef } from "react";
import Navbar from "./Navbar";

export default function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const contactRef = useRef(null);

  function scrollToSection(ref) {
    ref.current.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Navbar scrollToSection={scrollToSection} refs={{
        homeRef,
        aboutRef,
        servicesRef,
        contactRef
      }} />

      <section ref={homeRef} className="section home">
        <h1>Home</h1>
      </section>

      <section ref={aboutRef} className="section about">
        <h1>About</h1>
      </section>

      <section ref={servicesRef} className="section services">
        <h1>Services</h1>
      </section>

      <section ref={contactRef} className="section contact">
        <h1>Contact</h1>
      </section>
    </>
  );
}
