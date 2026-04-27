import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Services from '../components/Services';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

export default function Home() {
  return (
    <>
      <SEO 
        title="High-Performance Digital Experiences"
        description="DevCraft Studio builds production-grade web applications with a focus on speed, design, and scalability. Based in London, UK."
        keywords="web development, react developer, london agency, full-stack, software engineering, next.js, UI/UX"
      />
      <Hero />
      <Projects />
      <Services />
      <Contact />
    </>
  );
}
