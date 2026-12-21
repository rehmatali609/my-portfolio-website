import Navbar from '@/components/Navbar';
import Intro from '@/components/Intro';
import Projects from '@/components/Projects';
import Research from '@/components/Research';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Honours from '@/components/Honours';
import Certificates from '@/components/Certificates';
import Recommendations from '@/components/Recommendations';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Intro />
        <Projects />
        <Research />
        <Experience />
        <Skills />
        <Honours />
        <Certificates />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
