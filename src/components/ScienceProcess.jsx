import React from 'react';
import { scienceSteps } from '../data/content';
import { Check, X } from 'lucide-react';

export default function ScienceProcess() {
  return (
    <section id="science" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0e0c0d]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] block mb-2">
            Pure Science • Zero Formaldehyde
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            How The Transformation <span className="text-[#d4af37]">Actually Works</span>
          </h2>

          <p className="text-[#d6c8be] text-sm sm:text-base leading-relaxed">
            No mysteries, no burning sodium hydroxide lye, and zero toxic fumes. Here is how your hair is transformed from the core of each strand:
          </p>
        </div>

        {/* 5-Step Process */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-16">
          {scienceSteps.map((item, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-[#141012] border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-[#d4af37]">Step {item.step}</span>
                  <span className="text-[10px] text-[#a89b93] uppercase font-mono">Phase {idx + 1}</span>
                </div>

                <h3 className="text-sm sm:text-base font-serif font-bold text-[#fdf8f4] mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-[#a89b93] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-[#e05a85] font-medium">
                {idx === 0 && "• Opens Cuticle"}
                {idx === 1 && "• Enters Cortex"}
                {idx === 2 && "• Deep Nutrition"}
                {idx === 3 && "• Modifies Bonds"}
                {idx === 4 && "• Seals for Months"}
              </div>
            </div>
          ))}
        </div>

        {/* 3 Core Ingredients (Simple & Grounded) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          <div className="p-6 rounded-2xl bg-[#141012] border border-white/10">
            <h4 className="text-base font-serif font-bold text-[#d4af37] mb-1.5">
              1. Glyoxylic Carbocysteine
            </h4>
            <p className="text-xs text-[#a89b93] leading-relaxed">
              Safe organic amino technology that gently aligns internal hair bonds without chemically burning or breaking them permanently like relaxers do.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141012] border border-white/10">
            <h4 className="text-base font-serif font-bold text-[#e05a85] mb-1.5">
              2. Pure Keratin Protein
            </h4>
            <p className="text-xs text-[#a89b93] leading-relaxed">
              The exact natural protein your hair is made of. We replenish the missing keratin inside porous, damaged areas to eliminate breakage and split ends.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#141012] border border-white/10">
            <h4 className="text-base font-serif font-bold text-[#d4af37] mb-1.5">
              3. Abaco Neem Oil & Vitamins
            </h4>
            <p className="text-xs text-[#a89b93] leading-relaxed">
              Exclusive to our salon. Enriched with Vitamins B, C, E, and F to lock deep moisture into the cortex, soothing the scalp and leaving mirror-like gloss.
            </p>
          </div>
        </div>

        {/* Honest Comparison Table */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-[#120f11] overflow-hidden">
          <div className="p-5 border-b border-white/10 text-center">
            <h3 className="text-lg font-serif font-bold text-white">
              Why Black Women Choose Clint Over Perms & Generic Keratins
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 text-[#d6c8be]">
                  <th className="p-3.5 font-semibold">Treatment</th>
                  <th className="p-3.5 font-semibold">Formaldehyde-Free?</th>
                  <th className="p-3.5 font-semibold">Curls Retained?</th>
                  <th className="p-3.5 font-semibold">Workout & Sweat Reversion</th>
                  <th className="p-3.5 font-semibold">Scalp Safety</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="text-[#a89b93]">
                  <td className="p-3.5 font-medium text-white/90">Traditional Lye / Perms</td>
                  <td className="p-3.5 text-red-400 flex items-center gap-1"><X className="w-3.5 h-3.5" /> Caustic Lye</td>
                  <td className="p-3.5 text-red-400">Permanently Dissolved</td>
                  <td className="p-3.5">Reverts & Snaps</td>
                  <td className="p-3.5 text-red-400">Chemical Burn Risk</td>
                </tr>
                <tr className="text-[#a89b93]">
                  <td className="p-3.5 font-medium text-white/90">Generic Salon Keratins</td>
                  <td className="p-3.5 text-amber-400">Often Contains Formaldehyde</td>
                  <td className="p-3.5">Stiff & Pinned Flat</td>
                  <td className="p-3.5">Moderate</td>
                  <td className="p-3.5">Noxious Fumes</td>
                </tr>
                <tr className="bg-[#d4af37]/10 text-white font-semibold">
                  <td className="p-3.5 text-[#d4af37]">Clint Portfolio Method</td>
                  <td className="p-3.5 text-emerald-400 flex items-center gap-1"><Check className="w-3.5 h-3.5" /> 100% Free</td>
                  <td className="p-3.5 text-white">Retains Coils & Versatility</td>
                  <td className="p-3.5 text-emerald-400">Zero Reversion</td>
                  <td className="p-3.5 text-emerald-400">Botanical Care</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
