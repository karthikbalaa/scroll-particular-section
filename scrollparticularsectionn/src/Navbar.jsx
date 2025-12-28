export default function Navbar({ scrollToSection, refs }) {
  return (
    <nav className="navbar">
      <button onClick={() => scrollToSection(refs.homeRef)}>Home</button>
      <button onClick={() => scrollToSection(refs.aboutRef)}>About</button>
      <button onClick={() => scrollToSection(refs.servicesRef)}>Services</button>
      <button onClick={() => scrollToSection(refs.contactRef)}>Contact</button>
    </nav>
  );
}
