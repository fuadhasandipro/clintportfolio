import React, { useState } from 'react';
import { testimonials, chatScreenshots } from '../data/content';
import { Star, MessageSquare, Quote, ZoomIn, Play } from 'lucide-react';

export default function TestimonialsWall({ onSelectImage, onPlayVideo }) {
  const [activeTab, setActiveTab] = useState('receipts'); // 'receipts' first by default
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Sweat & Workouts', 'Hair Growth', 'Silk Press', 'NYC Traveler'];

  const filteredTestimonials = filter === 'All'
    ? testimonials
    : testimonials.filter(t => {
        if (filter === 'Sweat & Workouts') return t.tag.includes('Sweat') || t.quote.includes('workout') || t.tag.includes('Steam');
        if (filter === 'Hair Growth') return t.tag.includes('Growth') || t.quote.includes('grow');
        if (filter === 'Silk Press') return t.tag.includes('Silk') || t.tag.includes('Curls');
        if (filter === 'NYC Traveler') return t.badge.includes('New York') || t.quote.includes('New York');
        return true;
      });

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0e0c0d]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] block mb-2">
            Real Experiences • Unfiltered Words
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            "They Can't All Be Wrong." <br />
            <span className="text-[#e05a85]">What Our Clients Say</span>
          </h2>

          <p className="text-[#d6c8be] text-sm sm:text-base">
            Track athletes, busy mothers, daughters, and clients traveling from New York who sit in Clint's chair.
          </p>

          {/* Toggle Buttons: Image Receipts First */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => setActiveTab('receipts')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'receipts'
                  ? 'bg-[#e05a85] text-white shadow-md'
                  : 'bg-[#181416] text-[#a89b93] hover:text-white border border-white/10'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp & Photo Receipts ({chatScreenshots.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('written')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'written'
                  ? 'bg-[#d4af37] text-black shadow-md'
                  : 'bg-[#181416] text-[#a89b93] hover:text-white border border-white/10'
              }`}
            >
              <Quote className="w-4 h-4" />
              <span>Written Reviews ({testimonials.length})</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Written Stories */}
        {activeTab === 'written' ? (
          <div>
            {/* Filter Pills */}
            <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    filter === cat
                      ? 'bg-[#e05a85] text-white'
                      : 'bg-[#181416] text-[#a89b93] hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTestimonials.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#141012] border border-white/10 flex flex-col justify-between hover:border-[#d4af37]/40 transition-all"
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <div className="flex items-center gap-1 text-[#d4af37] mb-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <h4 className="text-base font-serif font-bold text-white">
                          {item.name}
                        </h4>
                      </div>
                      <span className="text-[10px] font-semibold text-[#e05a85] px-2 py-0.5 rounded bg-[#e05a85]/10 border border-[#e05a85]/20">
                        {item.badge}
                      </span>
                    </div>

                    <div className="text-[11px] font-medium text-[#d4af37] mb-3">
                      {item.tag}
                    </div>

                    <p className="text-xs sm:text-sm text-[#d6c8be] italic leading-relaxed mb-3">
                      "{item.quote}"
                    </p>

                    {item.quoteExtra && (
                      <p className="text-xs text-[#a89b93] leading-relaxed pt-2.5 border-t border-white/5">
                        {item.quoteExtra}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                    <span className="text-emerald-400 font-medium">✓ Verified Client</span>
                    {item.hasVideo && (
                      <button
                        onClick={onPlayVideo}
                        className="text-[#e05a85] font-semibold hover:underline flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Watch Video
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Tab 2: WhatsApp & SMS Screenshots */
          <div>
            <p className="text-center text-xs text-[#e5c07b] mb-6">
              Tap any message below to inspect the original text conversation:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {chatScreenshots.map((shot, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectImage(shot.src)}
                  className="rounded-2xl overflow-hidden border border-white/10 bg-[#161214] cursor-pointer hover:border-[#d4af37]/40 transition-all shadow-lg"
                >
                  <div className="h-80 sm:h-96 w-full bg-black flex items-center justify-center overflow-hidden">
                    <img
                      src={shot.src}
                      alt={shot.title}
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-4 bg-[#141012] border-t border-white/5">
                    <h4 className="text-xs sm:text-sm font-bold text-white mb-1">
                      {shot.title}
                    </h4>
                    <p className="text-xs text-[#a89b93] mb-2">
                      {shot.note}
                    </p>
                    <div className="flex items-center gap-1 text-[11px] text-[#e05a85] font-semibold">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>View Full Resolution</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
