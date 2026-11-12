import React from 'react';
import { kidsAndWashGo } from '../data/content';
import { Heart, CheckCircle2 } from 'lucide-react';

export default function KidsWashGo({ onSelectImage }) {
  return (
    <section id="kids-wash-go" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#120f11]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading (Exact Client WhatsApp Requirement) */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#e05a85] block mb-2">
            Gentle Care For Daughters • Fast Mornings For Mothers
          </span>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            {kidsAndWashGo.headline}
          </h2>

          <p className="text-sm sm:text-base text-[#e5c07b] font-medium mb-3">
            {kidsAndWashGo.subheadline}
          </p>

          <p className="text-xs sm:text-sm text-[#d6c8be] leading-relaxed">
            {kidsAndWashGo.description}
          </p>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl mx-auto">
          
          {/* Images Grid (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {kidsAndWashGo.images.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => onSelectImage(img.src)}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#161214] cursor-pointer shadow-lg hover:border-[#d4af37]/40 transition-all"
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-72 sm:h-80 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4">
                  <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider mb-1">
                    {idx === 0 ? "Painless Detangling" : "Wash-n-Go Freedom"}
                  </span>
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-white">
                    {img.title}
                  </h4>
                  <p className="text-[11px] text-[#d6c8be] mt-0.5">
                    {img.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Real Mother & Daughter Quote Box (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            
            {/* Madison & Mom Card */}
            <div className="p-6 rounded-2xl bg-[#171315] border border-[#d4af37]/20 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-bold text-[#e05a85] uppercase tracking-wider mb-3">
                <Heart className="w-4 h-4 fill-current" />
                <span>Real Experience: Madison & Her Mother</span>
              </div>

              <blockquote className="text-sm text-[#f5efe6] italic mb-3 leading-relaxed">
                "{kidsAndWashGo.motherDaughterQuote.daughter}"
              </blockquote>

              <p className="text-xs text-[#d4af37] font-semibold mb-4">
                — {kidsAndWashGo.motherDaughterQuote.daughterName}
              </p>

              <div className="pt-3 border-t border-white/10 text-xs text-[#d6c8be] leading-relaxed">
                <strong className="text-white">Mother's Note:</strong> "{kidsAndWashGo.motherDaughterQuote.mother}"
              </div>
            </div>

            {/* Practical Benefits for Busy Mothers */}
            <div className="p-5 rounded-2xl bg-[#141012] border border-white/5 space-y-2.5 text-xs text-[#d6c8be]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Tear-Free Brushing:</strong> Wide-tooth combs glide smoothly through tender scalps without pulling.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Zero Toxic Chemicals:</strong> 100% formaldehyde-free, gentle and safe for young girls.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white">Effortless Wash-n-Go:</strong> Cleanse, condition, shake out curls, and go! No heavy butter buildup.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
