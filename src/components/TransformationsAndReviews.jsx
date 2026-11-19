import React from 'react';
import {
  Sparkles,
  CheckCircle,
  Star,
  Maximize2,
  Video,
  Camera,
  Play,
  Quote
} from 'lucide-react';
import {
  newClientShowcases,
  saraiCaseStudy,
  testimonials,
  textReceipts,
  clientCaseSlides
} from '../data/content';

export default function TransformationsAndReviews({ onSelectImage }) {
  return (
    <section id="transformations" className="py-20 bg-[#faf9f6] text-[#1c1917] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[#cda24f] text-xs font-bold uppercase tracking-wider border border-stone-200">
            <Sparkles className="w-3.5 h-3.5" />
            Client Proof & Transformations
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            Real Results. Real Women. Zero Hype.
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            Every video, photo, and review below is from real clients who trusted Clint McPherson with their hair — directly visible without needing to click or toggle.
          </p>
        </div>

        {/* 1. FEATURED TRANSFORMATIONS (VIDEOS & PHOTOS) */}
        <div className="space-y-10">
          <div className="border-b border-stone-200/80 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#cda24f]"></span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Featured Live Transformations & Video Proof
              </h3>
            </div>
            <p className="text-sm text-stone-500 mt-1">
              Recorded live in Clint's salon — unedited hair movement, silk finish, and shine.
            </p>
          </div>

          {/* Showcase 1: Item 1 with 1 Video + 4 Photos */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-stone-200 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-8 items-start">

              {/* Video Column */}
              <div className="w-full lg:w-5/12 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-[#cda24f]/15 text-stone-900 font-bold text-xs rounded-full flex items-center gap-1.5 border border-[#cda24f]/30">
                    <Video className="w-3.5 h-3.5 text-[#cda24f]" />
                    Live Video Proof
                  </span>
                  <span className="text-xs text-stone-500 font-medium">Recorded in Salon</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  {newClientShowcases[0].tagline}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed">
                  {newClientShowcases[0].description}
                </p>

                <div className="relative rounded-2xl overflow-hidden bg-black border border-stone-300 shadow-md aspect-9/16 max-h-[520px] mx-auto">
                  <video
                    src={newClientShowcases[0].video}
                    controls
                    playsInline
                    preload="metadata"
                    poster={newClientShowcases[0].videoPoster}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-stone-500 text-center flex items-center justify-center gap-1">
                  <Play className="w-3 h-3 fill-current text-[#cda24f]" />
                  Press play above to watch live movement and silk finish.
                </p>
              </div>

              {/* 4 Multi-Angle Photos Column */}
              <div className="w-full lg:w-7/12 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-[#cda24f]" />
                      Multi-Angle Visual Progression
                    </h4>
                    <p className="text-xs text-stone-500">
                      Click any photo below to zoom in high-resolution
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#cda24f] bg-amber-50/80 px-2.5 py-1 rounded-full border border-[#cda24f]/30">
                    4 Angles Captured
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {newClientShowcases[0].photos.map((photo, idx) => (
                    <div
                      key={idx}
                      onClick={() => onSelectImage(photo.src)}
                      className="group relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 cursor-pointer aspect-3/4 hover:shadow-md transition-all"
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white">
                        <p className="text-xs font-bold leading-tight drop-shadow-sm">{photo.label}</p>
                        <span className="text-[10px] text-stone-300 flex items-center gap-1 mt-0.5">
                          <Maximize2 className="w-3 h-3" /> Tap to zoom
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Showcase 2 & 3: Side by Side (Item 2 & Item 3) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Item 2 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-stone-100 text-stone-700 font-bold text-xs rounded-full border border-stone-200">
                    Case 02 • Bouncy Voluminous Layers
                  </span>
                  <span className="text-xs font-semibold text-[#cda24f]">Zero Reversion</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {newClientShowcases[1].tagline}
                </h3>

                <p className="text-stone-600 text-sm">
                  {newClientShowcases[1].description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Live Video with exact video thumbnail poster */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#cda24f]">
                      <span className="flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" /> Live Video Clip
                      </span>
                      <span className="text-stone-400 font-normal">Play to watch</span>
                    </div>
                    <div className="relative rounded-xl overflow-hidden bg-black aspect-9/16 border border-stone-300 shadow-xs">
                      <video
                        src={newClientShowcases[1].video}
                        controls
                        playsInline
                        preload="metadata"
                        poster={newClientShowcases[1].videoPoster}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Finished Style Photo */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-stone-700">
                      <span className="flex items-center gap-1">
                        <Camera className="w-3.5 h-3.5 text-[#cda24f]" /> Final Result • Still Photo
                      </span>
                      <span className="text-stone-400 font-normal">Tap to zoom</span>
                    </div>
                    <div
                      onClick={() => onSelectImage(newClientShowcases[1].photos[0].src)}
                      className="group relative rounded-xl overflow-hidden bg-stone-100 aspect-9/16 border border-stone-200 cursor-pointer shadow-xs"
                    >
                      <img
                        src={newClientShowcases[1].photos[0].src}
                        alt={newClientShowcases[1].photos[0].label}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
                        <span className="text-xs font-bold">{newClientShowcases[1].photos[0].label}</span>
                        <span className="text-[10px] text-stone-300 flex items-center gap-1 mt-0.5">
                          <Maximize2 className="w-3 h-3" /> Zoom full photo
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-stone-100 text-stone-700 font-bold text-xs rounded-full border border-stone-200">
                    Case 03 • Mirror Sheen & Straight Flow
                  </span>
                  <span className="text-xs font-semibold text-[#cda24f]">Sealed Cuticle</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {newClientShowcases[2].tagline}
                </h3>

                <p className="text-stone-600 text-sm">
                  {newClientShowcases[2].description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Live Video with exact video thumbnail poster */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#cda24f]">
                      <span className="flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" /> Live Video Clip
                      </span>
                      <span className="text-stone-400 font-normal">Play to watch</span>
                    </div>
                    <div className="relative rounded-xl overflow-hidden bg-black aspect-9/16 border border-stone-300 shadow-xs">
                      <video
                        src={newClientShowcases[2].video}
                        controls
                        playsInline
                        preload="metadata"
                        poster={newClientShowcases[2].videoPoster}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Finished Style Photo */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-bold text-stone-700">
                      <span className="flex items-center gap-1">
                        <Camera className="w-3.5 h-3.5 text-[#cda24f]" /> Final Result • Still Photo
                      </span>
                      <span className="text-stone-400 font-normal">Tap to zoom</span>
                    </div>
                    <div
                      onClick={() => onSelectImage(newClientShowcases[2].photos[0].src)}
                      className="group relative rounded-xl overflow-hidden bg-stone-100 aspect-9/16 border border-stone-200 cursor-pointer shadow-xs"
                    >
                      <img
                        src={newClientShowcases[2].photos[0].src}
                        alt={newClientShowcases[2].photos[0].label}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
                        <span className="text-xs font-bold">{newClientShowcases[2].photos[0].label}</span>
                        <span className="text-[10px] text-stone-300 flex items-center gap-1 mt-0.5">
                          <Maximize2 className="w-3 h-3" /> Zoom full photo
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>



          </div>
        </div>
        {/* Adia's Video Review & Salon Blowout */}
        <div className="bg-[#1c1917] text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-md -mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#cda24f] text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-current" />
                Adia's Live Video Review
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
                "My results completely exceeded my expectations."
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                "{testimonials[0].quote}"
              </p>
              <p className="text-stone-400 text-xs italic">
                "{testimonials[0].quoteExtra}"
              </p>
              <div className="pt-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#cda24f] flex items-center justify-center font-serif font-bold text-stone-950">
                  A
                </div>
                <div>
                  <p className="font-bold text-sm text-white">Adia</p>
                  <p className="text-xs text-stone-400">Verified Client • Wash & Blowout Results</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video border border-stone-700 shadow-md">
              <video
                src="/media/adia-testimonial.mp4"
                controls
                playsInline
                preload="metadata"
                poster="/media/adia-testimonial-thumb.jpg"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 2. VISUAL CASE STUDIES (Shrinkage vs. Elongation Proof - Fixed Aspect Ratio, Full Uncropped View) */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cda24f]/15 text-stone-900 text-xs font-bold uppercase tracking-wider border border-[#cda24f]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#cda24f]" />
                Visual Case Studies • Shrinkage vs. Elongation Proof
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Wash-n-Go Shrinkage vs. Elongation Visual Case Studies
              </h3>
              <p className="text-sm text-stone-600">
                Direct visual case studies from Clint McPherson's chair: demonstrating how the treatment eliminates shrinkage, enables effortless wash-n-go styling with just mousse, and promotes healthy length retention.
              </p>
            </div>

            {/* 16:9 Uncropped Slide Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {clientCaseSlides.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectImage(item.image)}
                  className="group bg-[#faf9f6] rounded-2xl border border-stone-200 overflow-hidden cursor-pointer hover:border-[#cda24f]/40 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  {/* Widescreen 16:9 Presentation View: Completely uncropped with full text visible */}
                  <div className="relative aspect-16/9 bg-white border-b border-stone-200 overflow-hidden flex items-center justify-center p-1.5 sm:p-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white px-2 py-1 rounded-lg text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-sm">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Tap to zoom</span>
                    </div>
                  </div>

                  {/* Editorial Slide Notes */}
                  <div className="p-5 sm:p-6 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#cda24f] bg-amber-50/80 px-2.5 py-0.5 rounded-full border border-[#cda24f]/30">
                        {item.highlight}
                      </span>
                      <span className="text-xs text-stone-400 flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" /> Click to enlarge
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-base sm:text-lg text-stone-900 group-hover:text-[#cda24f] transition-colors leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. SARAI'S CASE STUDY */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cda24f]/15 text-stone-900 text-xs font-bold uppercase tracking-wider border border-[#cda24f]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#cda24f]" />
                {saraiCaseStudy.badge}
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900">
                {saraiCaseStudy.headline}
              </h3>

              <div className="bg-stone-50 border-l-4 border-[#cda24f] p-4 sm:p-5 rounded-r-xl">
                <p className="font-serif text-base sm:text-lg text-stone-800 italic leading-relaxed">
                  "{saraiCaseStudy.description}"
                </p>
                <p className="text-xs font-bold text-[#cda24f] mt-2 uppercase tracking-wider">
                  — Clint McPherson's Client Note on Sarai
                </p>
              </div>
            </div>

            {/* 3 Photos Grid for Sarai */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {saraiCaseStudy.photos.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectImage(item.src)}
                  className="group bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col justify-between hover:border-[#cda24f]/40"
                >
                  <div className="relative aspect-3/4 overflow-hidden bg-stone-100">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-4 space-y-1">
                    <h4 className="font-serif font-bold text-base text-stone-900 group-hover:text-[#cda24f] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-600">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. WRITTEN TESTIMONIALS & TEXT RECEIPTS */}
        <div id="testimonials" className="space-y-12">

          <div className="border-b border-stone-200/80 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#cda24f]"></span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                  Client Testimonials & Written Reviews
                </h3>
              </div>
              <p className="text-sm text-stone-500 mt-1">
                Honest feedback and experiences shared by clients who received Clint's treatment.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 bg-white px-3.5 py-1.5 rounded-full border border-stone-200 shadow-2xs self-start sm:self-auto">
              <span className="flex text-[#cda24f]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </span>
              <span>5.0 Verified Client Rating</span>
            </div>
          </div>

          {/* Written Reviews 2-Column Balanced Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {testimonials.slice(1).map((testi, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs hover:border-[#cda24f]/50 hover:shadow-md transition-all flex flex-col justify-between relative group"
              >
                {/* Decorative subtle quotation mark */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-200/60 pointer-events-none group-hover:text-[#cda24f]/20 transition-colors" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#cda24f] bg-[#cda24f]/10 px-3 py-1 rounded-full border border-[#cda24f]/25">
                      {testi.badge}
                    </span>
                    <div className="flex text-[#cda24f] gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-stone-800 text-sm sm:text-base leading-relaxed font-serif italic">
                    "{testi.quote}"
                  </p>

                  {testi.quoteExtra && (
                    <div className="bg-[#faf9f6] rounded-xl p-3.5 border-l-2 border-[#cda24f] text-xs text-stone-600 leading-relaxed space-y-1">
                      <p className="font-medium text-stone-700 italic">"{testi.quoteExtra}"</p>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-stone-900 text-[#cda24f] font-serif font-bold text-sm flex items-center justify-center shrink-0 border border-stone-800 shadow-xs">
                      {testi.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-stone-900 leading-tight">{testi.name}</p>
                      <p className="text-[11px] text-stone-500 font-medium">{testi.tag}</p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Authentic WhatsApp Text Receipts */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Real WhatsApp Receipts & Client Updates
                </h3>
                <p className="text-xs sm:text-sm text-stone-600">
                  Unedited feedback sent to Clint's phone after summer heat, intense workouts, and home washes.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#cda24f] bg-[#cda24f]/10 px-3 py-1.5 rounded-full border border-[#cda24f]/25">
                Direct WhatsApp Proof
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {textReceipts.map((receipt, idx) => (
                <div
                  key={idx}
                  onClick={() => onSelectImage(receipt.src)}
                  className="group bg-stone-50 border border-stone-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-3/4 overflow-hidden bg-stone-100">
                    <img
                      src={receipt.src}
                      alt={receipt.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <span className="text-xs font-bold flex items-center gap-1">
                        <Maximize2 className="w-4 h-4" /> Tap to zoom
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-stone-900 leading-snug">{receipt.title}</p>
                    <p className="text-[11px] text-stone-500 line-clamp-2 mt-0.5">{receipt.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
