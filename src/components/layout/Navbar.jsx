import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef(null);
  const introOverlayRef = useRef(null);
  const introTextRef = useRef(null);
  const brandRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Projects', href: '#projects' }
  ];

  const rightLinks = [
    { label: 'Studio', href: '#footer' },
    { label: 'Services', href: '#services' }
  ];

  const mobileLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Studio', href: '#footer' },
    { label: 'Services', href: '#services' }
  ];

  useGSAP(() => {
    if (!introOverlayRef.current || !introTextRef.current || !brandRef.current) return;

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' }
    });

    // Set initial states
    gsap.set(introOverlayRef.current, { display: 'flex', opacity: 1 });
    gsap.set(introTextRef.current, { opacity: 0, scale: 1.4, letterSpacing: '0.15em' });
    gsap.set('.nav-item-animate', { opacity: 0, y: -15 });
    gsap.set(brandRef.current, { opacity: 0 });

    // 1. Fade in the big centered logo
    tl.to(introTextRef.current, {
      opacity: 1,
      duration: 1.4,
      ease: 'power2.out',
      delay: 0.3
    });

    // 2. Short pause for cinematic impact
    tl.to({}, { duration: 0.6 });

    // 3. Morph the logo position to the header brand position
    tl.to(introTextRef.current, {
      duration: 1.8,
      ease: 'power4.inOut',
      onStart: () => {
        if (!brandRef.current || !introTextRef.current) return;
        const brandRect = brandRef.current.getBoundingClientRect();
        const introRect = introTextRef.current.getBoundingClientRect();
        
        // Calculate offsets from center
        const vCenterX = window.innerWidth / 2;
        const vCenterY = window.innerHeight / 2;
        const brandCenterX = brandRect.left + brandRect.width / 2;
        const brandCenterY = brandRect.top + brandRect.height / 2;
        
        const deltaX = brandCenterX - vCenterX;
        const deltaY = brandCenterY - vCenterY;
        const targetScale = brandRect.height / introRect.height;

        gsap.to(introTextRef.current, {
          x: deltaX,
          y: deltaY,
          scale: targetScale,
          letterSpacing: '-0.48px',
          fontWeight: 700,
          duration: 1.8,
          ease: 'power4.inOut'
        });
      }
    });

    // 4. Fade out the intro background overlay concurrently
    tl.to(introOverlayRef.current, {
      opacity: 0,
      duration: 1.2,
      ease: 'power2.out',
      onComplete: () => {
        if (introOverlayRef.current) {
          gsap.set(introOverlayRef.current, { display: 'none' });
        }
      }
    }, '-=1.2');

    // 5. Swap the elements at the end of transition
    tl.to(brandRef.current, { opacity: 1, duration: 0.1 }, '-=0.1');
    tl.to(introTextRef.current, { opacity: 0, duration: 0.1 }, '-=0.1');

    // 6. Fade in remaining navbar items
    tl.to('.nav-item-animate', {
      opacity: 1,
      y: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.6');

    // 7. Trigger custom event to let other sections (like Hero) know the intro is complete
    tl.call(() => {
      window.dispatchEvent(new CustomEvent('intro-complete'));
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef}>
      {/* Intro Animation Overlay */}
      <div 
        ref={introOverlayRef}
        className="fixed inset-0 bg-ink-black z-50 flex items-center justify-center pointer-events-none"
      >
        <div 
          ref={introTextRef}
          className="intro-text font-sans font-bold text-4xl md:text-6xl tracking-[0.2em] text-white uppercase select-none whitespace-nowrap"
        >
          JASHAN CREATIONS
        </div>
      </div>

      <header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 md:px-8 mt-6"
      >
        <div className={`w-full max-w-6xl py-3 px-8 flex items-center justify-between transition-all duration-300 relative rounded-full ${
          scrolled 
            ? 'bg-ink-black/80 backdrop-blur-md border border-white/10 shadow-level1' 
            : 'bg-transparent border border-transparent'
        }`}>
          
          {/* Left Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-8 nav-item-animate">
            {leftLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="font-sans font-medium text-base tracking-[-0.48px] text-white/80 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Center Brand Position */}
          <div className="absolute left-1/2 -translate-x-1/2 flex justify-center z-10">
            <a 
              ref={brandRef}
              id="navbar-brand" 
              href="#home" 
              className="font-sans font-bold text-lg md:text-xl tracking-[-0.48px] text-white uppercase select-none focus:outline-none"
            >
              JASHAN CREATIONS
            </a>
          </div>

          {/* Right Navigation Links & CTA (Desktop) */}
          <div className="hidden lg:flex items-center gap-8 nav-item-animate">
            {rightLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="font-sans font-medium text-base tracking-[-0.48px] text-white/80 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Button 
              variant="secondary" 
              href="#footer"
              className="py-1.5 px-6 rounded-[20px] text-sm font-medium tracking-[-0.32px]"
            >
              Contact
            </Button>
          </div>

          {/* Mobile Navigation Controls */}
          <div className="lg:hidden flex items-center justify-between w-full">
            {/* Spacer to keep hamburger right-aligned since brand is absolute-centered */}
            <div className="w-10"></div>
            
            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-full border border-white/20 bg-transparent text-white hover:bg-white/10 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer nav-item-animate"
              aria-expanded={isOpen}
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-35 bg-canvas-cream flex flex-col justify-between p-8 pt-32 transition-transform duration-500 lg:hidden ${
          isOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="flex flex-col gap-6">
          <span className="font-sans font-bold text-xs tracking-[1px] text-slate-gray uppercase">
            • Navigation
          </span>
          <nav className="flex flex-col gap-6">
            {mobileLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-sans font-medium text-3xl tracking-[-0.72px] text-ink-black hover:text-light-orange transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Button 
              variant="primary" 
              href="#footer"
              onClick={() => setIsOpen(false)}
              className="w-full mt-4 py-3 rounded-[20px]"
            >
              Contact
            </Button>
          </nav>
        </div>

        <div className="border-t border-ink-black/10 pt-6">
          <p className="text-xs text-slate-gray font-body-custom mb-4">
            © {new Date().getFullYear()} Jashan Creations. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
