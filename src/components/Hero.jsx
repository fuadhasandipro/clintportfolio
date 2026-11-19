import React from 'react';
import { Sparkles, ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/content';

export default function Hero({ onOpenCard: _onOpenCard }) {
  return (
    <section className="relative pt-36 pb-16 md:pt-44 md:pb-24 bg-[#faf9f6] text-[#1c1917] border-b border-stone-200 overflow-hidden">
      
      {/* Decorative Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#cda24f]/10 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#cda24f]/5 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial Container */}
        <div className="max-w-4xl mx-auto text-center space-y-8">

          {/* Tagline Kicker from Handwritten Note */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-2">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#cda24f]/10 border border-[#cda24f]/35 shadow-xs">
              <Sparkles className="w-5 h-5 text-[#cda24f]" />
              <span className="font-serif italic text-base sm:text-lg md:text-xl font-bold tracking-wide text-stone-900">
                The Revolution in Black Haircare is here
              </span>
            </div>
            <a 
              href="#booking"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm transition-all animate-bounce"
            >
              <span>🎉 Limited Offer: $50 OFF for First 100 Clients</span>
            </a>
          </div>

          {/* Main Tagline: Handwritten & Changes.txt Exact Phrasing */}
          <div className="space-y-4">
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.15] text-[#1c1917]">
              <span className="font-black text-[#cda24f] underline decoration-[#cda24f]/30 underline-offset-4">
                "One Treatment"
              </span>{' '}
              <span className="text-[#cda24f] font-bold">&</span>{' '}
              <br className="hidden sm:inline" />
              <span className="font-bold underline decoration-[#cda24f] decoration-4 underline-offset-8">
                Black Women
              </span>
              ,{' '}
              <span className="font-bold text-stone-900">
                Your Hair
              </span>{' '}
              <span className="font-normal text-stone-700 italic">
                will never be the same again.
              </span>
            </h1>
          </div>

          {/* "Powered by" Section - Exact requirement from changes.txt lines 8-12 */}
          <div className="pt-2 pb-2">
            <div className="inline-block max-w-2xl bg-stone-100/80 border border-stone-200/80 rounded-xl px-5 py-3 text-stone-800 text-sm md:text-base font-medium">
              <span className="text-xs uppercase tracking-widest text-[#cda24f] font-bold block mb-1">
                The Formulation
              </span>
              <p className="font-serif italic font-semibold text-[#1c1917]">
                "{siteConfig.poweredBy}"
              </p>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#struggles"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 font-bold text-sm sm:text-base rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group"
            >
              <span>See If You Identify With These Struggles</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#questionnaire"
              className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-stone-50 text-stone-900 border border-stone-300 font-bold text-sm sm:text-base rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Take Free Hair Consultation</span>
            </a>
          </div>

          {/* Specialist Trust Credentials */}
          <div className="pt-6 border-t border-stone-200/70 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#1c1917]">30+ Years</p>
              <p className="text-xs text-stone-600">Master Artistry</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#cda24f]">0% Formaldehyde</p>
              <p className="text-xs text-stone-600">Pure Safe Keratin</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#cda24f]">Zero Reversion</p>
              <p className="text-xs text-stone-600">Humidity & Sweat Proof</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#1c1917]">Washington, DC</p>
              <p className="text-xs text-stone-600">Clients Travel Nationwide</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
