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
      'Rajesh S is an AI/ML Engineer, AI-powered full-stack developer and B.E. Electronics and Communication Engineering student at IFET College of Engineering.',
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
