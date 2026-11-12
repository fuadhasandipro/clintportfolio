import React from 'react';
import { MessageCircle, Phone, ArrowRight, Check, CreditCard, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/content';

export default function Hero({ onOpenCard }) {
  return (
    <section className="relative pt-32 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#0e0c0d]">
      
      {/* Subtle warm ambient backlights */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-40 right-10 w-80 h-80 bg-[#e05a85]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Authentic Editorial Copy (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Real Experience Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1619] border border-[#d4af37]/30 text-xs text-[#e5c07b] font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#e05a85]" />
              <span>Over 20 Years Dedicated to Black Women's Healthy Hair</span>
            </div>

            {/* Script Tagline Accent */}
            <span className="font-script text-2xl sm:text-3xl text-[#e05a85] font-normal tracking-wide mb-1">
              "One Treatment + Black Women's Hair..."
            </span>

            {/* Bold Natural Serif Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#fdf8f4] leading-[1.15] mb-6">
              Will <span className="text-[#d4af37]">Never Be</span> The <span className="text-[#e05a85]">Same Again.</span>
            </h1>

            {/* Genuine Description from infos.txt */}
            <p className="text-base sm:text-lg text-[#d6c8be] font-normal leading-relaxed max-w-2xl mb-8">
              Experience true hair liberation with master stylist <strong className="text-white font-semibold">Clint McPherson</strong>. Powered by gentle <strong className="text-[#e5c07b] font-semibold">Glyoxylic Carbocysteine</strong>, pure keratin, and exclusive <strong className="text-[#e05a85] font-semibold">Abaco Neem Oil</strong>. Cut 2-day wash days down to 2 hours, conquer summer humidity, and workout with zero sweat reversion.
            </p>

            {/* Human CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-8">
              
              <a
                href="#book"
                className="px-7 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
              >
                <span>Book Your Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20keratin%20treatment%20for%20my%20hair`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                onClick={onOpenCard}
                className="px-5 py-3.5 rounded-xl bg-[#1c1619] hover:bg-[#271f23] text-[#e05a85] border border-[#e05a85]/40 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <CreditCard className="w-4 h-4" />
                <span>Digital Card</span>
              </button>

            </div>

            {/* 4 Practical Real Truths */}
            <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/10 w-full max-w-xl text-xs text-[#a89b93]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[#f5efe6]">100% Formaldehyde-Free</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[#f5efe6]">Zero Sweat Reversion</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[#f5efe6]">Keeps Your Natural Coils</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[#f5efe6]">Tear-Free For Daughters</span>
              </div>
            </div>

          </div>

          {/* Right Column: Real Client Work Feature (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#d4af37]/30 bg-[#161214] shadow-2xl">
              <img
                src="/media/portfolio-1.jpeg"
                alt="Real Client Hair by Clint McPherson"
                className="w-full h-[440px] sm:h-[500px] object-cover object-center"
              />

              {/* Bottom Quote Pill */}
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-[#0e0c0d]/90 backdrop-blur-md border border-white/10 shadow-xl">
                <p className="text-xs text-[#f5efe6] italic mb-1.5">
                  "My silk presses have so much movement and shine without feeling stiff or heavy. Detangling is so much faster!"
                </p>
                <div className="flex items-center justify-between text-[11px] text-[#d4af37] font-semibold">
                  <span>— Adia (Client of Clint)</span>
                  <a href="#testimonials" className="text-[#e05a85] hover:underline">
                    Read Story →
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle Floating Badge */}
            <div className="absolute -top-3 -right-3 bg-[#d4af37] text-black text-[11px] font-bold px-3 py-1 rounded-full shadow-lg">
              Washington, DC
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
