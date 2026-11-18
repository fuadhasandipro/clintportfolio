import React from 'react';
import { Play, Video, CheckCircle2 } from 'lucide-react';

export default function VideoShowcase() {
  return (
    <section id="video-proof" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0e0c0d]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#e05a85] block mb-2">
            Real Proof In Motion
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            Watch Client Feedback <span className="text-[#d4af37]">& Salon Artistry</span>
          </h2>

          <p className="text-[#d6c8be] text-sm sm:text-base">
            Watch Adia's authentic video testimonial and see Clint's signature blowout technique in motion.
          </p>
        </div>

        {/* 2 Videos Grid - Both Visible & Playable Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Video 1: Adia's Client Testimonial Video */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#141012] border border-white/10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#e05a85] uppercase tracking-wider flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Client Video Review
                </span>
                <span className="text-[11px] text-[#a89b93] font-medium">Adia's Experience</span>
              </div>

              {/* Video Player */}
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-black shadow-lg mb-5">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/media/adia-testimonial-thumb.jpg"
                  className="w-full max-h-[420px] object-cover mx-auto"
                >
                  <source src="/media/adia-testimonial.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <h3 className="text-lg font-serif font-bold text-white mb-2 leading-snug">
                "My silk presses have so much movement and shine without feeling stiff or heavy!"
              </h3>

              <p className="text-xs text-[#d6c8be] leading-relaxed mb-4">
                "My hair is dramatically softer, shinier, and easier to manage while still feeling healthy and full. Wash days and blow dries are so much faster now, detangling is easier, and I’ve noticed significantly less shedding overall. My curls have retained most of their coils!"
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-2 text-xs text-[#a89b93]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Less Shedding & Breakage</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Retained Natural Curls</span>
              </div>
            </div>
          </div>

          {/* Video 2: Salon Blowout & Sealing Artistry Video */}
          <div className="p-6 sm:p-7 rounded-3xl bg-[#141012] border border-white/10 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wider flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5" />
                  In The Salon
                </span>
                <span className="text-[11px] text-[#a89b93] font-medium">Clint's Blowout Artistry</span>
              </div>

              {/* Video Player */}
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-black shadow-lg mb-5">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster="/media/portfolio-video-thumb.jpg"
                  className="w-full max-h-[420px] object-cover mx-auto"
                >
                  <source src="/media/portfolio-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <h3 className="text-lg font-serif font-bold text-white mb-2 leading-snug">
                Controlled Thermal Sealing & Texture Reading
              </h3>

              <p className="text-xs text-[#d6c8be] leading-relaxed mb-4">
                Watch how the hair flows like liquid silk. Clint carefully seals the pure keratin, Glyoxylic Carbocysteine, and exclusive Abaco Neem Oil deep into the cortex with controlled thermal passes, creating featherweight bounce that responds freely to every turn.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-[#d4af37] font-semibold">100% Formaldehyde-Free Formulation</span>
              <a href="#book" className="text-[#e05a85] font-bold hover:underline">
                Book With Clint →
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
