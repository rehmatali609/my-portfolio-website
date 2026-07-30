import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Research from '@/components/Research';
import Skills from '@/components/Skills';
import Awards from '@/components/Awards';
import Certificates from '@/components/Certificates';
import Recommendations from '@/components/Recommendations';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollToAbout from '@/components/ScrollToAbout';

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-amber-500 selection:text-black relative">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Experience />
      <Projects />
      <Research />
      <Skills />
      <Awards />
      <Certificates />
      <Recommendations />
      <Contact />
      <Footer />
      <ScrollToAbout />
    </main>
  );
}


