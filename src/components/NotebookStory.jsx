import React from 'react';
import { Award, CheckCircle2, Heart } from 'lucide-react';
import { siteConfig } from '../data/content';

export default function NotebookStory({ onSelectImage }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#120f11]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] block mb-2">
            The Vision & Mission
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            A 20-Year Dedication <br />
            <span className="text-[#e05a85]">To Black Women's Healthy Hair</span>
          </h2>

          <p className="text-sm sm:text-base text-[#d6c8be]">
            This is not just another hair salon. It is a career-long commitment to understanding the unique challenges of Black hair, ending the exhaustion of wash days, and restoring healthy length.
          </p>
        </div>

        {/* 2-Column: Salon Visual & Clint's Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto mb-16">
          
          {/* Left Column: Real Salon Result Feature (5 cols) */}
          <div className="lg:col-span-5 relative group">
            <div 
              onClick={() => onSelectImage('/media/portfolio-3.jpeg')}
              className="rounded-2xl overflow-hidden border border-[#d4af37]/30 bg-[#161214] shadow-xl cursor-pointer"
            >
              <img 
                src="/media/portfolio-3.jpeg" 
                alt="Healthy hair growth past shoulders by Clint McPherson" 
                className="w-full h-[400px] sm:h-[450px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-4 bg-[#141012] border-t border-white/10">
                <span className="text-xs font-bold text-[#d4af37] block">Length Retention & Healthy Density</span>
                <p className="text-xs text-[#d6c8be] mt-0.5">
                  "Isn't it time we start seeing our Sisters with long, healthy, thriving natural hair?"
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clint's Story (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c1619] text-[#e05a85] text-xs font-semibold mb-4 border border-white/10">
                <Award className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Meet Master Stylist Clint McPherson</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#fdf8f4] mb-4">
                "For Far Too Long, Our Struggles Have Been Ignored."
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm text-[#d6c8be] leading-relaxed">
                <p>
                  For more than two decades, Clint has cared for Black women’s hair in the Washington, DC area. He saw the same heartbreaking cycle: chemical perms that caused breakage and burning scalp irritation, knotless braids that pulled out delicate baby hairs, and hours lost every weekend to detangling.
                </p>
                <p>
                  He asked: <strong className="text-white">Why should our Sisters have to hide their real hair under wigs, heavy butters, or tight braids just to live an active life?</strong>
                </p>
                <p>
                  That question led to his formaldehyde-free breakthrough — infusing <strong className="text-[#d4af37]">Glyoxylic Carbocysteine</strong>, pure Keratin, and exclusive <strong className="text-[#e05a85]">Abaco Neem Oil</strong> directly into the hair cortex. Today, track athletes, busy mothers, and daughters rely on Clint for healthy hair freedom.
                </p>
              </div>

              {/* 3 Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-5 border-t border-white/10 text-xs text-[#a89b93]">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white">Honoring The Crown</h5>
                    <p className="text-[11px]">Safe, formaldehyde-free respect for every curl texture.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white">Generational Care</h5>
                    <p className="text-[11px]">Trusted by mothers and daughters for over 20 years.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-white">Lifestyle Freedom</h5>
                    <p className="text-[11px]">Workout, sweat, shower, and live uninhibited.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
              <a
                href="#book"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-xs sm:text-sm text-center transition-all"
              >
                Schedule With Clint
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 hover:border-white/30 text-xs sm:text-sm text-[#fdf8f4] font-semibold text-center transition-colors"
              >
                Call: {siteConfig.phone}
              </a>
            </div>

          </div>

        </div>

        {/* Clean Logo System Card (WhatsApp Question #3) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#141012] border border-white/10 max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wider block mb-1">
              Brand Identity System
            </span>
            <h4 className="text-lg sm:text-xl font-serif font-bold text-white">
              The Clint Portfolio Brand Mark
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="p-4 rounded-xl bg-[#171315] border border-white/5 flex flex-col items-center text-center">
              <img 
                src="/media/clint-logo-transparent.png" 
                alt="Clint Portfolio Logo" 
                className="h-14 w-auto object-contain mb-3"
              />
              <p className="text-xs text-[#d6c8be]">
                <strong className="text-white">The Official Brand:</strong> Combines the illustrated Black woman with pink & gold flowing hair (reading her book/portfolio) with the elegant serif wordmark <em>"Clint Portfolio"</em>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#171315] border border-white/5 text-xs text-[#a89b93] space-y-2">
              <p>
                <strong className="text-[#e5c07b]">What formats are best for Clint?</strong>
              </p>
              <p>
                • <strong>Transparent PNG (High-Res):</strong> Ideal for digital business cards, websites, and text message attachments.
              </p>
              <p>
                • <strong>Vector SVG or PDF:</strong> Perfect for salon storefront signage, physical business cards, and print merchandise.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
