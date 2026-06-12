import React, { useState } from 'react';
import { 
  Globe, 
  ChevronDown, 
  ArrowUpRight, 
  MessageSquare, 
  HelpCircle, 
  MapPin, 
  Sparkles
} from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Footer() {
  const [activeMobileSection, setActiveMobileSection] = useState(null);

  const toggleMobileSection = (index) => {
    if (activeMobileSection === index) {
      setActiveMobileSection(null);
    } else {
      setActiveMobileSection(index);
    }
  };

  const footerGroups = [
    {
      title: 'NEED ASSISTANCE?',
      links: [
        { label: 'Consultation Request', href: '#', icon: MessageSquare },
        { label: 'Studio Directory', href: '#', icon: MapPin },
        { label: 'Platform Status', href: '#', icon: Sparkles },
        { label: 'General FAQ', href: '#', icon: HelpCircle }
      ]
    },
    {
      title: 'SERVICES',
      links: [
        { label: 'Brand Architecture', href: '#services' },
        { label: 'Platform Design', href: '#services' },
        { label: 'Visual Storytelling', href: '#services' },
        { label: 'Motion & Interactive Craft', href: '#' }
      ]
    },
    {
      title: 'COMPANY',
      links: [
        { label: 'About the Studio', href: '#' },
        { label: 'Our Principles', href: '#' },
        { label: 'Careers', href: '#', external: true },
        { label: 'Press Room', href: '#', external: true }
      ]
    },
    {
      title: 'RESOURCES',
      links: [
        { label: 'Case Studies', href: '#projects' },
        { label: 'Design System Insights', href: '#' },
        { label: 'Community Lab', href: '#' },
        { label: 'Privacy Center', href: '#' }
      ]
    }
  ];

  return (
    <footer id="footer" className="bg-ink-black text-white px-6 md:px-12 pt-24 pb-12 md:pb-16 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Large Conversational Headline */}
        <h2 className="font-sans font-medium text-[36px] md:text-[48px] tracking-[-0.96px] leading-tight mb-16 text-left max-w-2xl text-white">
          Let's design your next orbit of growth.
        </h2>

        {/* Desktop 4-Column Grid */}
        <div className="hidden md:grid grid-cols-4 gap-8 mb-16 pb-12 border-b border-white/10">
          {footerGroups.map((group, gIdx) => (
            <div key={gIdx} className="flex flex-col gap-4">
              <h3 className="font-bold text-xs tracking-[0.56px] text-slate-gray uppercase">
                {group.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {group.links.map((link, lIdx) => {
                  const Icon = link.icon;
                  return (
                    <li key={lIdx}>
                      <a
                        href={link.href}
                        className="text-sm font-body-custom text-white/85 hover:text-white inline-flex items-center gap-2 group transition-colors duration-200"
                      >
                        {Icon && <Icon className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />}
                        <span>{link.label}</span>
                        {link.external && <ArrowUpRight className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden mb-12 border-b border-white/10">
          {footerGroups.map((group, gIdx) => (
            <div key={gIdx} className="border-t border-white/10 first:border-t-0 py-4">
              <button
                onClick={() => toggleMobileSection(gIdx)}
                className="w-full flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-xs tracking-[0.56px] text-slate-gray uppercase">
                  {group.title}
                </span>
                <ChevronDown 
                  className={cn(
                    "w-4 h-4 text-white/60 transition-transform duration-300", 
                    activeMobileSection === gIdx && "rotate-180"
                  )} 
                />
              </button>
              <div 
                className={cn(
                  "overflow-hidden transition-all duration-300 max-h-0",
                  activeMobileSection === gIdx && "max-h-60 mt-4"
                )}
              >
                <ul className="flex flex-col gap-3 pb-2">
                  {group.links.map((link, lIdx) => {
                    const Icon = link.icon;
                    return (
                      <li key={lIdx}>
                        <a
                          href={link.href}
                          className="text-sm font-body-custom text-white/80 hover:text-white inline-flex items-center gap-2"
                        >
                          {Icon && <Icon className="w-4 h-4 text-white/50" />}
                          <span>{link.label}</span>
                          {link.external && <ArrowUpRight className="w-3.5 h-3.5 text-white/40" />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Massive Footer Brand Text */}
        <div className="mt-24 mb-8 w-full text-center overflow-hidden select-none">
          <h1 className="font-sans font-bold text-[10vw] leading-none tracking-[0.05em] text-[#FFFFFF] pointer-events-none uppercase whitespace-nowrap">
            SATBEER SINGH
          </h1>
        </div>

        {/* Bottom Metadata & Social Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pt-8">
          
          {/* Copyright & Micro-links */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 order-2 md:order-1">
            <p className="text-xs text-white/50 font-body-custom">
              © {new Date().getFullYear()} Jashan Creations. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-xs text-white/50 hover:text-white transition-colors font-body-custom">Privacy Policy</a>
              <span className="text-white/20 text-xs font-body-custom">•</span>
              <a href="#" className="text-xs text-white/50 hover:text-white transition-colors font-body-custom">Terms of Service</a>
              <span className="text-white/20 text-xs font-body-custom">•</span>
              <a href="#" className="text-xs text-white/50 hover:text-white transition-colors font-body-custom">Cookie Choices</a>
            </div>
          </div>

          {/* Controls & Socials */}
          <div className="flex items-center justify-between md:justify-end gap-6 order-1 md:order-2">
            
            {/* Country Selector Pill */}
            <button className="inline-flex items-center gap-2 border border-white/40 bg-transparent rounded-full py-1.5 px-4 text-xs font-body-custom text-white hover:bg-white/10 cursor-pointer focus:outline-none transition-colors">
              <Globe className="w-3.5 h-3.5" />
              <span>United States / English</span>
              <ChevronDown className="w-3 h-3 text-white/60" />
            </button>

            {/* Social Icons */}
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-full border border-white/25 hover:border-white hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all duration-200" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/25 hover:border-white hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all duration-200" aria-label="Instagram">
                <svg className="w-4 h-4 fill-none stroke-current stroke-[2]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/25 hover:border-white hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all duration-200" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/25 hover:border-white hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all duration-200" aria-label="YouTube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.503a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.503 9.388.503 9.388.503s7.518 0 9.388-.503a3.003 3.003 0 0 0 2.11-2.11c.502-1.87.502-5.837.502-5.837s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
