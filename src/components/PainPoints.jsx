import React from 'react';
import { painPoints } from '../data/content';
import { ArrowDown } from 'lucide-react';

export default function PainPoints() {
  return (
    <section id="struggle" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#120f11]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#e05a85] block mb-2">
            The Reality Every Black Woman Knows
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#fdf8f4] mb-4">
            "The Shrinkage Is Real..." <br />
            <span className="text-[#d4af37]">What If It Didn't Have To Be?</span>
          </h2>

          <p className="text-[#d6c8be] text-sm sm:text-base leading-relaxed">
            For far too long, our struggles have been ignored or met with burning relaxers that damage hair bonds permanently. Here are the 6 daily frustrations Clint's treatment solves:
          </p>
        </div>

        {/* 6 Structured Cards (Clean, Human, No AI Gimmicks) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {painPoints.map((item, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-[#171315] border border-white/10 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-[#d4af37] tracking-wider block mb-2">
                  PROBLEM {item.number}
                </span>

                <h3 className="text-lg font-serif font-bold text-[#fdf8f4] mb-2 leading-snug">
                  {item.headline}
                </h3>

                <p className="text-xs sm:text-sm font-semibold text-[#e05a85] mb-2.5 leading-snug">
                  "{item.question}"
                </p>

                <p className="text-xs text-[#a89b93] leading-relaxed">
                  {item.detail}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 text-[11px] text-[#e5c07b] font-medium">
                Solved by Clint's Formaldehyde-Free Treatment
              </div>
            </div>
          ))}
        </div>

        {/* Client Prompt from infos.txt */}
        <div className="mt-12 max-w-2xl mx-auto text-center p-6 rounded-2xl bg-[#191417] border border-[#d4af37]/20">
          <p className="font-serif italic text-base sm:text-lg text-[#fdf8f4] mb-2">
            "Do you want to hear what other Black women are saying about their hair? <span className="text-[#d4af37] font-semibold">They can't all be wrong."</span>
          </p>
          <p className="text-xs text-[#a89b93] mb-4">
            Track athletes, busy mothers, daughters, and clients traveling across state lines.
          </p>
          <a
            href="#testimonials"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e05a85] hover:text-[#f27297] underline"
          >
            <span>See Real Client Stories & WhatsApp Messages</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
