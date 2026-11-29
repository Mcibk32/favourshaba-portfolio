import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Overview from '@/components/Overview';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Process from '@/components/Process';
import WhyMe from '@/components/WhyMe';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero /><Overview /><About /><Skills /><Services /><Projects /><Experience /><Process /><WhyMe /><Contact />
      </main>
      <Footer />
    </>
  );
}
