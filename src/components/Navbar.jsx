import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, CreditCard, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/content';

export default function Navbar({ onOpenCard }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'The Struggles', href: '#struggles' },
    { name: 'Transformations & Proof', href: '#transformations' },
    { name: 'Questionnaire', href: '#questionnaire' },
    { name: 'What to Expect', href: '#expectations' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Thin Alert / Contact Bar */}
      <div className="bg-[#1c1917] text-[#f5f5f4] text-xs py-2 px-4 border-b border-black/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#cda24f] animate-pulse"></span>
            <span className="font-medium text-stone-200">
              100% Formaldehyde-Free Glyoxylic Keratin • Washington, DC
            </span>
            <span className="hidden md:inline-flex items-center gap-1 ml-2 px-2 py-0.5 rounded-full bg-[#cda24f] text-stone-950 font-bold text-[10px] tracking-wide">
              🎉 $50 OFF First 100 Clients
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <a
              href="#booking"
              className="text-[#cda24f] hover:underline md:hidden font-bold"
            >
              $50 OFF Special
            </a>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="text-[#f5f5f4] hover:text-[#cda24f] transition-colors flex items-center gap-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#cda24f]" />
              <span>Call: {siteConfig.phone}</span>
            </a>
            <span className="text-stone-600 hidden sm:inline">|</span>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'd%20like%20to%20claim%20the%20$50%20OFF%20discount%20for%20first%20100%20customers`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#cda24f] hover:text-white transition-colors flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`transition-all duration-300 px-4 sm:px-6 lg:px-8 ${scrolled
        ? 'bg-white/95 backdrop-blur-md py-2 shadow-md border-b border-stone-200'
        : 'bg-white/90 backdrop-blur-sm py-2.5 sm:py-3 border-b border-stone-100'
        }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

          {/* Official Transparent Logo */}
          <a href="#" className="flex items-center group relative -top-1 sm:-top-1.5 py-0.5">
            <img
              src="/media/clint-logo-transparent.png"
              alt="Clint Portfolio"
              className="h-11 sm:h-12 lg:h-14 w-auto object-contain transition-transform group-hover:scale-105 drop-shadow-2xs"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#cda24f] transition-colors relative py-1"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenCard}
              className="px-3 py-2 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors flex items-center gap-1.5 border border-stone-200"
              title="View Clint's Digital Business Card"
            >
              <CreditCard className="w-3.5 h-3.5 text-[#cda24f]" />
              <span>Digital Card</span>
            </button>
            <a
              href="#questionnaire"
              className="px-4 py-2 text-xs font-bold text-stone-950 bg-[#cda24f] hover:bg-[#b88f3e] rounded-lg shadow-sm transition-colors"
            >
              Take Questionnaire
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-700 hover:text-black rounded-lg"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-6 py-6 shadow-xl space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-stone-800 hover:text-[#cda24f] font-medium py-1 text-base border-b border-stone-100"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href="#questionnaire"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 font-bold text-sm rounded-lg"
            >
              Start Hair Questionnaire
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="py-2.5 text-center bg-stone-100 text-stone-900 font-semibold text-xs rounded-lg border border-stone-200 flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#cda24f]" />
                Call Clint
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCard();
                }}
                className="py-2.5 text-center bg-stone-100 text-stone-900 font-semibold text-xs rounded-lg border border-stone-200 flex items-center justify-center gap-1.5"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#cda24f]" />
                Digital Card
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
