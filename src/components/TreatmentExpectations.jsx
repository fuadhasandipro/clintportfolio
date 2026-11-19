import React from 'react';
import { treatmentExpectations } from '../data/content';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function TreatmentExpectations() {
  return (
    <section id="expectations" className="py-20 bg-[#faf9f6] text-[#1c1917] border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Exact Clint Phrasing */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[#cda24f] text-xs font-bold uppercase tracking-wider border border-stone-200">
            <Sparkles className="w-3.5 h-3.5" />
            Your Transformation Journey
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            What can you expect after your "Treatment!!"
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            Straight from Clint McPherson and his clients: 5 transformative results you will immediately feel in your daily life.
          </p>
        </div>

        {/* 5 Expectations List */}
        <div className="space-y-6">
          {treatmentExpectations.map((item) => (
            <div
              key={item.number}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs hover:border-[#cda24f]/40 hover:shadow-md transition-all flex flex-col md:flex-row items-start gap-6 group"
            >
              {/* Number Badge */}
              <div className="w-12 h-12 rounded-2xl bg-stone-100 text-[#cda24f] font-serif font-black text-xl flex items-center justify-center shrink-0 border border-stone-200 group-hover:bg-[#cda24f] group-hover:text-stone-950 transition-colors">
                {item.number}
              </div>

              {/* Main Content */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-[#cda24f] transition-colors">
                    {item.title}
                  </h3>
                  <span className="text-xs font-bold text-[#cda24f] bg-[#cda24f]/10 px-3 py-1 rounded-full border border-[#cda24f]/20">
                    {item.benefit}
                  </span>
                </div>

                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2">
                  <span className="font-serif italic font-bold text-[#cda24f] text-sm sm:text-base">
                    {item.quote}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-12 text-center bg-white rounded-2xl p-8 border border-stone-200 shadow-xs max-w-3xl mx-auto space-y-4">
          <p className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
            "Break Free and be Happy with your own Hair"
          </p>
          <p className="text-stone-600 text-sm">
            Experience the revolution for yourself. Safe, formaldehyde-free, and personalized to your curl pattern.
          </p>
          <div className="pt-2">
            <a
              href="#booking"
              className="px-8 py-3.5 bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 font-bold text-sm sm:text-base rounded-xl shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Schedule Your Consultation With Clint</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
