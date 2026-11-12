import React, { useState } from 'react';
import { allPortfolioItems } from '../data/content';
import { ZoomIn, Camera, Sparkles } from 'lucide-react';

export default function PortfolioShowcase({ onSelectImage }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Silk Press', 'Short & Pixie', 'Length & Growth', 'Curls & Sets', 'Kids & Gentle'];

  const filteredItems = filter === 'All'
    ? allPortfolioItems
    : allPortfolioItems.filter(item => {
        if (filter === 'Short & Pixie') return item.category.includes('Pixie') || item.category.includes('Short');
        if (filter === 'Length & Growth') return item.category.includes('Length') || item.category.includes('Growth');
        if (filter === 'Silk Press') return item.category.includes('Silk');
        if (filter === 'Curls & Sets') return item.category.includes('Curls') || item.category.includes('Sets');
        if (filter === 'Kids & Gentle') return item.category.includes('Kids') || item.category.includes('Gentle');
        return item.category === filter;
      });

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0e0c0d]">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1c1619] border border-[#d4af37]/30 text-[#e5c07b] text-xs font-medium mb-3">
            <Camera className="w-3.5 h-3.5 text-[#e05a85]" />
            <span>Real Salon Artistry by Clint McPherson</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            Client Hairstyle <span className="text-[#d4af37]">Portfolio</span>
          </h2>

          <p className="text-[#d6c8be] text-sm sm:text-base">
            Every client in Clint's chair leaves with lightweight, touchable bounce, healthy moisture balance, and lasting freedom from shrinkage and reversion.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === cat
                    ? 'bg-[#d4af37] text-black font-bold shadow-sm'
                    : 'bg-[#181416] text-[#a89b93] hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 18-Photo Masonry / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectImage(item.src)}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#161214] cursor-pointer hover:border-[#d4af37]/50 transition-all duration-300"
            >
              <div className="h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-3.5">
                <span className="text-[10px] font-semibold text-[#e5c07b] uppercase tracking-wider">
                  {item.category}
                </span>
                <h4 className="text-xs sm:text-sm font-serif font-bold text-white mt-0.5">
                  {item.title}
                </h4>
                <div className="mt-2 flex items-center gap-1 text-[11px] text-[#e05a85] font-medium">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Tap to enlarge</span>
                </div>
              </div>

              {/* Mobile Caption Bar */}
              <div className="p-2.5 bg-[#141012] border-t border-white/5 sm:hidden">
                <h4 className="text-xs font-semibold text-[#fdf8f4] truncate">{item.title}</h4>
                <span className="text-[10px] text-[#d4af37]">{item.category}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

