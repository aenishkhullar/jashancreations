import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import PrincipalArchitect from './components/sections/PrincipalArchitect';
import Services from './components/sections/Services';
import Projects from './components/sections/Projects';
import Footer from './components/layout/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Stacking animations only on desktop/tablet (min-width: 768px)
    mm.add('(min-width: 768px)', () => {
      // Scale and fade out Hero as About slides up
      gsap.to('#home', {
        scale: 0.92,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      });

      // Scale and fade out About as Principal Architect slides up
      gsap.to('#about', {
        scale: 0.92,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '#architect',
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      });

      // Scale and fade out Principal Architect as Services slides up
      gsap.to('#architect', {
        scale: 0.92,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '#services',
          start: 'top bottom',
          end: 'top top',
          scrub: true
        }
      });
    });

    return () => mm.revert();
  });

  return (
    <div className="bg-canvas-cream text-ink-black min-h-screen selection:bg-light-orange selection:text-white relative">
      <Navbar />
      <main className="w-full">
        <Hero />
        <About />
        <PrincipalArchitect />
        <Services />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
