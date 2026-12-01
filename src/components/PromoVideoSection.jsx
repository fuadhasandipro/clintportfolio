import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function PromoVideoSection() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  };

  return (
    <section className="py-14 bg-[#faf9f6] border-t border-stone-200/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-black border-2 border-[#cda24f]/30 shadow-lg">
          <video
            ref={videoRef}
            src={cfg.promoVideo || '/media/updated-voiced.mp4'}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="auto"
            className="w-full max-h-[460px] object-contain block mx-auto"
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
    </section>
  );
}
