import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { EngineeringPhilosophy } from '../components/sections/EngineeringPhilosophy';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { Expertise } from '../components/sections/Expertise';
import { Experience } from '../components/sections/Experience';
import { BeyondEngineering } from '../components/sections/BeyondEngineering';
import { Contact } from '../components/sections/Contact';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Devisrinivas Kandikattu — AI Engineer | Agentic AI & RAG Systems';
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <EngineeringPhilosophy />
      <ProjectsSection />
      <Expertise />
      <Experience />
      <BeyondEngineering />
      <Contact />
    </>
  );
}
