import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, CreditCard, Menu, X, Sparkles, MapPin } from 'lucide-react';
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
    { name: 'The Struggle', href: '#struggle' },
    { name: 'The Science', href: '#science' },
    { name: 'Kids & Wash-n-Go', href: '#kids-wash-go' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-[#141012] border-b border-[#d4af37]/20 text-xs py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 flex-wrap">
          <span className="flex items-center gap-1.5 text-[#e5c07b] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#e05a85]" />
            100% Formaldehyde-Free Glyoxylic Keratin
          </span>
          <span className="hidden sm:inline text-white/30">•</span>
          <span className="hidden md:flex items-center gap-1 text-[#d6c8be]">
            <MapPin className="w-3 h-3 text-[#d4af37]" />
            Washington DC • Clients Travel Nationwide
          </span>
          <span className="text-white/30">•</span>
          <a 
            href={`tel:${siteConfig.phoneRaw}`} 
            className="text-[#e05a85] hover:text-[#f27297] font-semibold transition-colors flex items-center gap-1"
          >
            <Phone className="w-3 h-3" />
            Text/Call: {siteConfig.phone}
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`transition-all duration-300 px-4 sm:px-6 lg:px-8 ${
        scrolled 
          ? 'bg-[#0e0c0d]/95 backdrop-blur-md py-2.5 shadow-2xl border-b border-[#d4af37]/15' 
          : 'bg-[#0e0c0d]/85 backdrop-blur-sm py-3.5 border-b border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Clean Official Logo (Symbol + Name Intact) */}
          <a href="#" className="flex items-center shrink-0">
            <img 
              src="/media/clint-logo-transparent.png" 
              alt="Clint Portfolio" 
              className="h-10 sm:h-12 w-auto object-contain transition-opacity hover:opacity-90"
            />
          </a>

          {/* Desktop Nav Links (Spaced, Single-Line, Never Wraps) */}
          <div className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs sm:text-sm font-medium text-[#d6c8be] hover:text-[#e5c07b] transition-colors whitespace-nowrap py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#e5c07b] transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Digital Business Card */}
            <button
              onClick={onOpenCard}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#e05a85]/40 bg-[#e05a85]/10 text-[#f27297] hover:bg-[#e05a85] hover:text-white transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Digital Card</span>
            </button>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20keratin%20treatment%20for%20my%20hair`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-black transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Book Now */}
            <a
              href="#book"
              className="px-4 py-1.5 text-xs font-bold rounded-lg bg-[#d4af37] text-black hover:bg-[#e5c07b] transition-all shadow-sm whitespace-nowrap"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={onOpenCard}
              className="sm:hidden px-2.5 py-1 rounded-lg border border-[#e05a85]/40 text-[#f27297] text-xs font-semibold"
            >
              Card
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#d6c8be] hover:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 pt-3 pb-5 px-4 bg-[#141012] border-t border-[#d4af37]/20 rounded-2xl shadow-2xl flex flex-col gap-2 animate-in fade-in duration-200">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-[#f5efe6] hover:text-[#e5c07b] py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenCard(); }}
                className="w-full py-2.5 px-3 rounded-xl border border-[#e05a85]/50 bg-[#e05a85]/10 text-[#f27297] font-semibold text-xs flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                View Clint's Digital Business Card
              </button>

              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20keratin%20treatment%20for%20my%20hair`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] text-black font-bold text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp (+1 202-567-1190)
              </a>

              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="w-full py-2.5 px-3 rounded-xl border border-white/10 text-white font-semibold text-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#d4af37]" />
                Call Clint: {siteConfig.phone}
              </a>

              <a
                href="#book"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#d4af37] text-black font-bold text-xs text-center"
              >
                Book Your Consultation
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
