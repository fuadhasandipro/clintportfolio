import React, { useState, useRef } from 'react';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function Hero() {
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
    <EditableSection
      id="hero"
      sectionKey="hero"
      title="Hero Section"
      defaultBg="#faf9f6"
      defaultTextColor="#1c1917"
      defaultPadding="pt-10 pb-16 sm:pt-14 sm:pb-20"
      className="overflow-hidden"
    >
      {/* Subtle luxury background orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#cda24f]/10 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#cda24f]/5 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">

        {/* PDF Page 1: Editorial Title & Tagline */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#cda24f]/10 border border-[#cda24f]/35 shadow-xs">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#cda24f]" />
              <EditableText
                path="siteConfig.taglineKicker"
                defaultValue="The Revolution in Black Haircare"
                tag="span"
                className="font-serif italic text-xl sm:text-3xl md:text-4xl font-bold tracking-wide text-stone-900"
              />
            </div>
            <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#cda24f] tracking-wide">
              <EditableText
                path="siteConfig.taglineSubKicker"
                defaultValue="Is here."
              />
            </p>
            <a
              href="#booking"
              className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              🎉 Flat $50 Discount for First 100 Clients
            </a>
          </div>

          <h1 className="font-serif text-[26px] sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.2] text-[#1c1917]">
            <span className="inline-block whitespace-nowrap font-black text-[#cda24f] underline decoration-[#cda24f]/30 underline-offset-4">
              <EditableText
                path="siteConfig.taglineBold"
                defaultValue='"One Treatment"'
              />
            </span>
            <br />
            <span className="inline-block text-[#cda24f] font-bold my-0.5">
              <EditableText
                path="siteConfig.taglineConnector"
                defaultValue="&"
              />
            </span>
            <br />
            <span className="inline-block whitespace-nowrap font-bold underline decoration-[#cda24f] decoration-4 underline-offset-8">
              <EditableText
                path="siteConfig.taglineFocus1"
                defaultValue='My "Black Women,'
              />
            </span>{' '}
            <span className="inline-block whitespace-nowrap font-bold text-stone-900">
              <EditableText
                path="siteConfig.taglineFocus2"
                defaultValue='your “HAIR”'
              />
            </span>
            <br />
            <span className="inline-block font-normal text-stone-700 italic mt-1">
              <EditableText
                path="siteConfig.taglineClosing"
                defaultValue="will never be the same again!"
              />
            </span>
          </h1>
        </div>

        {/* PDF Page 2: Centered Formulation Card */}
        <div className={`max-w-3xl mx-auto bg-white border border-stone-200/90 ${cfg.cardRadius || 'rounded-3xl'} p-6 sm:p-8 shadow-sm`}>
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="w-40 sm:w-44 shrink-0 rounded-2xl overflow-hidden border border-stone-200 bg-white">
              <img
                src={cfg.neemOilImage || '/media/pdf_assets/page_2_img_1.jpeg'}
                alt="CERTIFIED ORGANIC ABACO NEEM OIL (Azadirachta Indica)"
                className="w-full h-auto object-contain block"
              />
            </div>

            <div className="flex-1 text-center sm:text-left space-y-3">
              <p className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                <EditableText
                  path="siteConfig.formulationIntro"
                  defaultValue="This is not your typical Keratin treatments of the past."
                />
              </p>
              <p className="text-xs uppercase tracking-widest text-[#cda24f] font-bold">
                <EditableText
                  path="siteConfig.formulationLead"
                  defaultValue="This is"
                />
              </p>
              <p className="font-serif italic text-lg sm:text-xl font-semibold text-[#1c1917] leading-relaxed">
                <EditableText
                  path="siteConfig.poweredBy"
                  defaultValue="Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, Certified Organic Neem Oil, Vitamins, Shea Butter, and so much more"
                  multiline={true}
                />
              </p>
            </div>
          </div>
        </div>

        {/* Swapped Video: Horizontal Promotional Video in Hero */}
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-black border-2 border-[#cda24f]/30 shadow-lg">
            <video
              ref={videoRef}
              src={cfg.promoVideo || '/media/updated-voiced.mp4'}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="auto"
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

      </div>
    </EditableSection>
  );
}
