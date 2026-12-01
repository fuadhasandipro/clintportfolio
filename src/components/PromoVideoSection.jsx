import React from 'react';
import { useContent } from '../context/ContentContext';

export default function PromoVideoSection() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};

  return (
    <section className="py-14 bg-[#faf9f6] border-t border-stone-200/80">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden bg-black border-2 border-[#cda24f]/30 shadow-lg">
          <video
            src={cfg.promoVideo || '/media/updated-voiced.mp4'}
            controls
            playsInline
            preload="metadata"
            className="w-full max-h-[460px] object-contain block mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
