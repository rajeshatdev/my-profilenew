import Hero from '../components/Hero';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Certifications from '../components/Certifications';
import SocialLinks from '../components/SocialLinks';
import Contact from '../components/Contact';
import { useSEO } from '../utils/seo';

export default function HomePage() {
  useSEO({
    title: 'Rajesh S | AI/ML Engineer | Official Portfolio',
    description:
      'Official portfolio of Rajesh S, an AI/ML Engineer and AI-powered software developer at IFET College of Engineering. Explore his experience, technical skills, software projects and work in artificial intelligence and automation.',
    path: '/',
  });

  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <SocialLinks />
      <Contact />
    </main>
  );
}
