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
import { useContent } from '../context/ContentContext';
import { EditableText, EditableMedia, EditableSection } from './EditableComponents';

export default function TransformationsAndReviews({ onSelectImage }) {
  const { content } = useContent();

  const showcases = content.newClientShowcases || [];
  const sarai = content.saraiCaseStudy || {};
  const testiList = content.testimonials || [];
  const canvaSlides = content.clientCaseSlides || [];
  const receipts = content.textReceipts || [];

  return (
    <EditableSection
      id="transformations"
      sectionKey="transformations"
      title="Transformations & Reviews Section"
      defaultBg="#faf9f6"
      defaultTextColor="#1c1917"
      defaultPadding="py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[#cda24f] text-xs font-bold uppercase tracking-wider border border-stone-200">
            <Sparkles className="w-3.5 h-3.5" />
            <EditableText
              path="siteConfig.transformationsKicker"
              defaultValue="Client Proof & Transformations"
            />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            <EditableText
              path="siteConfig.transformationsTitle"
              defaultValue="Real Results. Real Women. Zero Hype."
            />
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            <EditableText
              path="siteConfig.transformationsSubtitle"
              defaultValue="Every video, photo, and review below is from real clients who trusted Clint McPherson with their hair — directly visible without needing to click or toggle."
              multiline={true}
            />
          </p>
        </div>

        {/* 1. FEATURED TRANSFORMATIONS (VIDEOS & PHOTOS) */}
        <div className="space-y-10">
          <div className="border-b border-stone-200/80 pb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#cda24f]"></span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                <EditableText
                  path="siteConfig.videoProofHeading"
                  defaultValue="Featured Live Transformations & Video Proof"
                />
              </h3>
            </div>
            <p className="text-sm text-stone-500 mt-1">
              <EditableText
                path="siteConfig.videoProofSubheading"
                defaultValue="Recorded live in Clint's salon — unedited hair movement, silk finish, and shine."
              />
            </p>
          </div>

          {/* Showcase 1: Item 1 with 1 Video + 4 Photos */}
          {showcases[0] && (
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
                    <EditableText
                      path="newClientShowcases.0.tagline"
                      defaultValue={showcases[0].tagline}
                    />
                  </h3>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    <EditableText
                      path="newClientShowcases.0.description"
                      defaultValue={showcases[0].description}
                      multiline={true}
                    />
                  </p>

                  <div className="relative rounded-2xl overflow-hidden bg-black border border-stone-300 shadow-md aspect-9/16 max-h-[520px] mx-auto">
                    <EditableMedia
                      path="newClientShowcases.0.video"
                      defaultSrc={showcases[0].video}
                      type="video"
                      poster={showcases[0].videoPoster}
                      className="w-full h-full"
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
                    {(showcases[0].photos || []).map((photo, idx) => (
                      <div
                        key={idx}
                        onClick={() => onSelectImage(photo.src)}
                        className="group relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 cursor-pointer aspect-3/4 hover:shadow-md transition-all"
                      >
                        <EditableMedia
                          path={`newClientShowcases.0.photos.${idx}.src`}
                          defaultSrc={photo.src}
                          alt={photo.label}
                          className="w-full h-full"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white pointer-events-none">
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
          )}

          {/* Showcase 2 & 3: Side by Side (Item 2 & Item 3) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {showcases[1] && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-stone-100 text-stone-700 font-bold text-xs rounded-full border border-stone-200">
                      Case 02 • Bouncy Voluminous Layers
                    </span>
                    <span className="text-xs font-semibold text-[#cda24f]">Zero Reversion</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    <EditableText
                      path="newClientShowcases.1.tagline"
                      defaultValue={showcases[1].tagline}
                    />
                  </h3>

                  <p className="text-stone-600 text-sm">
                    <EditableText
                      path="newClientShowcases.1.description"
                      defaultValue={showcases[1].description}
                      multiline={true}
                    />
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#cda24f]">
                        <span className="flex items-center gap-1">
                          <Video className="w-3.5 h-3.5" /> Live Video Clip
                        </span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden bg-black aspect-9/16 border border-stone-300 shadow-xs">
                        <EditableMedia
                          path="newClientShowcases.1.video"
                          defaultSrc={showcases[1].video}
                          type="video"
                          poster={showcases[1].videoPoster}
                          className="w-full h-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-stone-700">
                        <span className="flex items-center gap-1">
                          <Camera className="w-3.5 h-3.5 text-[#cda24f]" /> Final Result
                        </span>
                      </div>
                      <div
                        onClick={() => onSelectImage(showcases[1].photos?.[0]?.src)}
                        className="group relative rounded-xl overflow-hidden bg-stone-100 aspect-9/16 border border-stone-200 cursor-pointer shadow-xs"
                      >
                        <EditableMedia
                          path="newClientShowcases.1.photos.0.src"
                          defaultSrc={showcases[1].photos?.[0]?.src}
                          alt="Photo"
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showcases[2] && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-stone-100 text-stone-700 font-bold text-xs rounded-full border border-stone-200">
                      Case 03 • Mirror Sheen & Straight Flow
                    </span>
                    <span className="text-xs font-semibold text-[#cda24f]">Sealed Cuticle</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                    <EditableText
                      path="newClientShowcases.2.tagline"
                      defaultValue={showcases[2].tagline}
                    />
                  </h3>

                  <p className="text-stone-600 text-sm">
                    <EditableText
                      path="newClientShowcases.2.description"
                      defaultValue={showcases[2].description}
                      multiline={true}
                    />
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#cda24f]">
                        <span className="flex items-center gap-1">
                          <Video className="w-3.5 h-3.5" /> Live Video Clip
                        </span>
                      </div>
                      <div className="relative rounded-xl overflow-hidden bg-black aspect-9/16 border border-stone-300 shadow-xs">
                        <EditableMedia
                          path="newClientShowcases.2.video"
                          defaultSrc={showcases[2].video}
                          type="video"
                          poster={showcases[2].videoPoster}
                          className="w-full h-full"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-stone-700">
                        <span className="flex items-center gap-1">
                          <Camera className="w-3.5 h-3.5 text-[#cda24f]" /> Final Result
                        </span>
                      </div>
                      <div
                        onClick={() => onSelectImage(showcases[2].photos?.[0]?.src)}
                        className="group relative rounded-xl overflow-hidden bg-stone-100 aspect-9/16 border border-stone-200 cursor-pointer shadow-xs"
                      >
                        <EditableMedia
                          path="newClientShowcases.2.photos.0.src"
                          defaultSrc={showcases[2].photos?.[0]?.src}
                          alt="Photo"
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Adia's Video Review & Salon Blowout */}
        <div className="bg-[#1c1917] text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-md -mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#cda24f] text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <EditableText
                  path="testimonials.0.badge"
                  defaultValue="Adia's Live Video Review"
                />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
                "
                <EditableText
                  path="testimonials.0.headline"
                  defaultValue="My results completely exceeded my expectations."
                />
                "
              </h3>
              <p className="text-stone-300 text-sm leading-relaxed">
                "
                <EditableText
                  path="testimonials.0.quote"
                  defaultValue={testiList[0]?.quote || ''}
                  multiline={true}
                />
                "
              </p>
              <p className="text-stone-400 text-xs italic">
                "
                <EditableText
                  path="testimonials.0.quoteExtra"
                  defaultValue={testiList[0]?.quoteExtra || ''}
                  multiline={true}
                />
                "
              </p>
              <div className="pt-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#cda24f] flex items-center justify-center font-serif font-bold text-stone-950">
                  A
                </div>
                <div>
                  <p className="font-bold text-sm text-white">
                    <EditableText path="testimonials.0.name" defaultValue="Adia" />
                  </p>
                  <p className="text-xs text-stone-400">
                    <EditableText path="testimonials.0.tag" defaultValue="Verified Client • Wash & Blowout Results" />
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video border border-stone-700 shadow-md">
              <EditableMedia
                path="testimonials.0.video"
                defaultSrc="/media/adia-testimonial.mp4"
                type="video"
                poster="/media/adia-testimonial-thumb.jpg"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* 2. VISUAL CASE STUDIES (Shrinkage vs. Elongation Proof - Full Canva Progression Slides) */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cda24f]/15 text-stone-900 text-xs font-bold uppercase tracking-wider border border-[#cda24f]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#cda24f]" />
                Visual Case Studies • Shrinkage vs. Elongation Proof
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                <EditableText
                  path="siteConfig.caseStudiesHeading"
                  defaultValue="Wash-n-Go Shrinkage vs. Elongation Visual Case Studies"
                />
              </h3>
              <p className="text-sm text-stone-600">
                <EditableText
                  path="siteConfig.caseStudiesSubheading"
                  defaultValue="Direct visual case studies from Clint McPherson's chair: demonstrating how the treatment eliminates shrinkage, enables effortless wash-n-go styling with just mousse, and promotes healthy length retention."
                  multiline={true}
                />
              </p>
            </div>

            {/* 16:9 Slide Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {canvaSlides.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="group bg-[#faf9f6] rounded-2xl border border-stone-200 overflow-hidden hover:border-[#cda24f]/40 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div 
                    onClick={() => onSelectImage(item.image)}
                    className="relative aspect-16/9 bg-white border-b border-stone-200 overflow-hidden flex items-center justify-center p-1.5 sm:p-2 cursor-pointer"
                  >
                    <EditableMedia
                      path={`clientCaseSlides.${idx}.image`}
                      defaultSrc={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white px-2 py-1 rounded-lg text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-sm pointer-events-none">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Tap to zoom</span>
                    </div>
                  </div>

                  {/* Editorial Slide Notes */}
                  <div className="p-5 sm:p-6 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#cda24f] bg-amber-50/80 px-2.5 py-0.5 rounded-full border border-[#cda24f]/30">
                        <EditableText
                          path={`clientCaseSlides.${idx}.highlight`}
                          defaultValue={item.highlight}
                        />
                      </span>
                      <span className="text-xs text-stone-400 flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" /> Click to enlarge
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-base sm:text-lg text-stone-900 group-hover:text-[#cda24f] transition-colors leading-snug">
                      <EditableText
                        path={`clientCaseSlides.${idx}.title`}
                        defaultValue={item.title}
                      />
                    </h4>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      <EditableText
                        path={`clientCaseSlides.${idx}.subtitle`}
                        defaultValue={item.subtitle}
                        multiline={true}
                      />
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
                <EditableText
                  path="saraiCaseStudy.badge"
                  defaultValue={sarai.badge || "Featured Client Spotlight"}
                />
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-900">
                <EditableText
                  path="saraiCaseStudy.headline"
                  defaultValue={sarai.headline}
                />
              </h3>

              <div className="bg-stone-50 border-l-4 border-[#cda24f] p-4 sm:p-5 rounded-r-xl">
                <p className="font-serif text-base sm:text-lg text-stone-800 italic leading-relaxed">
                  "
                  <EditableText
                    path="saraiCaseStudy.description"
                    defaultValue={sarai.description}
                    multiline={true}
                  />
                  "
                </p>
                <p className="text-xs font-bold text-[#cda24f] mt-2 uppercase tracking-wider">
                  — Clint McPherson's Client Note on Sarai
                </p>
              </div>
            </div>

            {/* 3 Photos Grid for Sarai */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(sarai.photos || []).map((item, idx) => (
                <div
                  key={idx}
                  className="group bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between hover:border-[#cda24f]/40"
                >
                  <div 
                    onClick={() => onSelectImage(item.src)}
                    className="relative aspect-3/4 overflow-hidden bg-stone-100 cursor-pointer"
                  >
                    <EditableMedia
                      path={`saraiCaseStudy.photos.${idx}.src`}
                      defaultSrc={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-4 space-y-1">
                    <h4 className="font-serif font-bold text-base text-stone-900 group-hover:text-[#cda24f] transition-colors">
                      <EditableText
                        path={`saraiCaseStudy.photos.${idx}.title`}
                        defaultValue={item.title}
                      />
                    </h4>
                    <p className="text-xs text-stone-600">
                      <EditableText
                        path={`saraiCaseStudy.photos.${idx}.caption`}
                        defaultValue={item.caption}
                        multiline={true}
                      />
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
                  <EditableText
                    path="siteConfig.testiHeading"
                    defaultValue="Client Testimonials & Written Reviews"
                  />
                </h3>
              </div>
              <p className="text-sm text-stone-500 mt-1">
                <EditableText
                  path="siteConfig.testiSubheading"
                  defaultValue="Honest feedback and experiences shared by clients who received Clint's treatment."
                />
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
            {testiList.slice(1).map((testi, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs hover:border-[#cda24f]/50 hover:shadow-md transition-all flex flex-col justify-between relative group"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-200/60 pointer-events-none group-hover:text-[#cda24f]/20 transition-colors" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#cda24f] bg-[#cda24f]/10 px-3 py-1 rounded-full border border-[#cda24f]/25">
                      <EditableText
                        path={`testimonials.${idx + 1}.badge`}
                        defaultValue={testi.badge}
                      />
                    </span>
                    <div className="flex text-[#cda24f] gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-stone-800 text-sm sm:text-base leading-relaxed font-serif italic">
                    "
                    <EditableText
                      path={`testimonials.${idx + 1}.quote`}
                      defaultValue={testi.quote}
                      multiline={true}
                    />
                    "
                  </p>

                  {testi.quoteExtra && (
                    <div className="bg-[#faf9f6] rounded-xl p-3.5 border-l-2 border-[#cda24f] text-xs text-stone-600 leading-relaxed space-y-1">
                      <p className="font-medium text-stone-700 italic">
                        "
                        <EditableText
                          path={`testimonials.${idx + 1}.quoteExtra`}
                          defaultValue={testi.quoteExtra}
                          multiline={true}
                        />
                        "
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-stone-900 text-[#cda24f] font-serif font-bold text-sm flex items-center justify-center shrink-0 border border-stone-800 shadow-xs">
                      {testi.name?.charAt(0) || 'C'}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-stone-900 leading-tight">
                        <EditableText
                          path={`testimonials.${idx + 1}.name`}
                          defaultValue={testi.name}
                        />
                      </p>
                      <p className="text-[11px] text-stone-500 font-medium">
                        <EditableText
                          path={`testimonials.${idx + 1}.tag`}
                          defaultValue={testi.tag}
                        />
                      </p>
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
                  <EditableText
                    path="siteConfig.receiptsHeading"
                    defaultValue="Real WhatsApp Receipts & Client Updates"
                  />
                </h3>
                <p className="text-xs sm:text-sm text-stone-600">
                  <EditableText
                    path="siteConfig.receiptsSubheading"
                    defaultValue="Unedited feedback sent to Clint's phone after summer heat, intense workouts, and home washes."
                  />
                </p>
              </div>
              <span className="text-xs font-semibold text-[#cda24f] bg-[#cda24f]/10 px-3 py-1.5 rounded-full border border-[#cda24f]/25">
                Direct WhatsApp Proof
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {receipts.map((receipt, idx) => (
                <div
                  key={idx}
                  className="group bg-stone-50 border border-stone-200 rounded-xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div 
                    onClick={() => onSelectImage(receipt.src)}
                    className="relative aspect-3/4 overflow-hidden bg-stone-100 cursor-pointer"
                  >
                    <EditableMedia
                      path={`textReceipts.${idx}.src`}
                      defaultSrc={receipt.src}
                      alt={receipt.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white pointer-events-none">
                      <span className="text-xs font-bold flex items-center gap-1">
                        <Maximize2 className="w-4 h-4" /> Tap to zoom
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-bold text-stone-900 leading-snug">
                      <EditableText
                        path={`textReceipts.${idx}.title`}
                        defaultValue={receipt.title}
                      />
                    </p>
                    <p className="text-[11px] text-stone-500 line-clamp-2 mt-0.5">
                      <EditableText
                        path={`textReceipts.${idx}.caption`}
                        defaultValue={receipt.caption}
                      />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </EditableSection>
  );
}
