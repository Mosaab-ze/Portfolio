import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Education from '@/components/sections/Education';
import Certificates from '@/components/sections/Certificates';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Skills />
      <Education />
      <Certificates />
      <Projects />
      <Contact />
    </div>
  );
}
