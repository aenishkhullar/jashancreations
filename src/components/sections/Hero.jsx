import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import Button from '../ui/Button';
import herovideo from '../../assets/videos/herovideo.mp4';

export default function Hero() {
  const headlineRef = useRef(null);
  const descRef = useRef(null);
  const btnRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const handleIntroComplete = () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timelineRef.current = tl;

      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 1.2 }
      );

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.4 },
        '-=0.9'
      );

      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2 },
        '-=0.9'
      );

      tl.fromTo(
        btnRef.current.children,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 },
        '-=0.7'
      );
    };

    window.addEventListener('intro-complete', handleIntroComplete);
    return () => {
      window.removeEventListener('intro-complete', handleIntroComplete);
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  return (
    <section 
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-ink-black stack-section"
    >
      {/* Background Video */}
      <video
        src={herovideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* Dark Vignette Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-black/60 via-ink-black/40 to-ink-black/60 z-10" />

      {/* Hero Content Overlay */}
      <div className="relative z-20 w-full max-w-4xl px-6 flex flex-col items-center text-center text-white mt-12">
        {/* Eyebrow */}
        <div className="hero-eyebrow inline-flex items-center gap-2 mb-6 opacity-0">
          <span className="w-2 h-2 rounded-full bg-light-orange"></span>
          <span className="font-sans font-bold text-xs md:text-sm tracking-[0.56px] text-white/90 uppercase">
            Architectural Creative Studio
          </span>
        </div>

        {/* Headline */}
        <h1 
          ref={headlineRef}
          className="font-sans font-medium text-[40px] md:text-[64px] tracking-[-1.28px] leading-[1.1] md:leading-[1.0] text-white opacity-0 mb-6 max-w-3xl"
        >
          Designing the next orbit of architectural excellence.
        </h1>

        {/* Description */}
        <p 
          ref={descRef}
          className="font-sans font-body-custom text-base md:text-lg leading-relaxed text-white/80 opacity-0 mb-8 max-w-xl"
        >
          We blend pure editorial precision with spatial structural craft, transforming canvas stone and warm tones into priceless spatial journeys.
        </p>

        {/* Buttons */}
        <div 
          ref={btnRef}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button variant="secondary" href="#about" className="opacity-0 px-8 py-2">
            Explore Our Vision
          </Button>
          <Button variant="primary" href="#services" className="opacity-0 px-8 py-2 border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:border-white/30 text-white">
            Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}
