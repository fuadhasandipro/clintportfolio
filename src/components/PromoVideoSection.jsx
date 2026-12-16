import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function PromoVideoSection() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const promoCfg = content.promoVideoConfig || {};
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  };

  return (
    <section className="py-16 bg-[#faf9f6] border-t border-stone-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-full max-w-[260px] sm:max-w-[280px] shrink-0 mx-auto">
            <div className="relative rounded-2xl overflow-hidden bg-black border-2 border-[#cda24f]/30 shadow-lg">
              <video
                ref={videoRef}
                src={cfg.page3Video || '/media/page3-texture-video.mp4'}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                className="w-full max-h-[420px] object-contain block mx-auto"
              />
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="absolute bottom-3 right-3 z-10 p-2 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 transition-all cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-[#cda24f]" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#cda24f]" />
                )}
              </button>
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <a
              href="#booking"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              {promoCfg.badge || '🎉 $50 Discount for First 100 Clients'}
            </a>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              {promoCfg.heading || 'See How One Treatment Evens & Transforms Two-Textured Hair'}
            </h3>
            <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
              {promoCfg.description || 'Watch Clint demonstrate the curl pattern created from root to ends—so you can wear your natural Wash-n-Go curls without puffing at the root, or wear your hair straight and work out without worrying about sweating it out or reverting.'}
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#cda24f]">
              {promoCfg.audioHint || 'Tap the speaker icon on the video to hear Clint explain'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
