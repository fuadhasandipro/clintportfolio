import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function TransformationsAndReviews() {
  const { content } = useContent();

  const pastedList = content.pastedTestimonials || [];
  const testiList = content.testimonials || [];
  const slides = content.transformationSlides || [];

  const [testiIdx, setTestiIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);

  const safeTestiIdx = testiList.length > 0 ? testiIdx % testiList.length : 0;
  const currentTesti = testiList[safeTestiIdx];

  const safeSlideIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const currentSlide = slides[safeSlideIdx];

  const prevTesti = () => {
    if (!testiList.length) return;
    setTestiIdx((i) => (i - 1 + testiList.length) % testiList.length);
  };

  const nextTesti = () => {
    if (!testiList.length) return;
    setTestiIdx((i) => (i + 1) % testiList.length);
  };

  const prevSlide = () => {
    if (!slides.length) return;
    setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    if (!slides.length) return;
    setSlideIdx((i) => (i + 1) % slides.length);
  };

  return (
    <EditableSection
      id="transformations"
      sectionKey="transformations"
      title="Testimonials & Transformations"
      defaultBg="#faf9f6"
      defaultTextColor="#1c1917"
      defaultPadding="py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* 1. PASTED TESTIMONIALS (PDF Pages 5, 6+7, 8 — NOT in slideshow) */}
        <div id="testimonials" className="space-y-8 scroll-mt-28">
          {pastedList.map((item, idx) => (
            <div
              key={item.id || idx}
              className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-8"
            >
              <div className={`flex flex-col ${item.image ? 'lg:flex-row items-center gap-8' : 'max-w-3xl mx-auto text-center'}`}>
                {item.image && (
                  <div className="w-full lg:w-5/12 shrink-0 rounded-2xl overflow-hidden border border-stone-200 bg-white">
                    <img
                      src={item.image}
                      alt={item.title || item.name || 'Client'}
                      className="w-full h-auto max-h-[460px] object-contain block mx-auto"
                    />
                  </div>
                )}

                <div className="flex-1 space-y-4">
                  {item.title && (
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#cda24f]">
                      <EditableText
                        path={`pastedTestimonials.${idx}.title`}
                        defaultValue={item.title}
                      />
                    </h3>
                  )}

                  <Quote className={`w-7 h-7 text-[#cda24f]/40 ${item.image ? '' : 'mx-auto'}`} />

                  <p className="text-stone-800 text-base sm:text-lg leading-relaxed font-medium whitespace-pre-line">
                    <EditableText
                      path={`pastedTestimonials.${idx}.quote`}
                      defaultValue={item.quote}
                      multiline={true}
                    />
                  </p>

                  {item.name && (
                    <p className="font-serif text-lg font-bold text-stone-900">
                      <EditableText
                        path={`pastedTestimonials.${idx}.name`}
                        defaultValue={item.name}
                      />
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. TESTIMONIALS SLIDER (Controls pinned at TOP so arrows/dots never jump) */}
        <div>
          {currentTesti && (
            <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
              {/* Pinned Top Controls Bar */}
              <div className="px-6 sm:px-10 py-4 bg-stone-50/80 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {safeTestiIdx + 1} / {testiList.length}
                </span>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {testiList.map((t, idx) => (
                    <button
                      key={t.id || idx}
                      type="button"
                      onClick={() => setTestiIdx(idx)}
                      aria-label={`Testimonial ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === safeTestiIdx
                          ? 'w-7 bg-[#cda24f]'
                          : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevTesti}
                    aria-label="Previous testimonial"
                    className="p-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTesti}
                    aria-label="Next testimonial"
                    className="p-2.5 rounded-xl bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Slide Content (natural height, zero empty white space) */}
              <div className="p-6 sm:p-10">
                <div className={`flex flex-col ${currentTesti.image ? 'lg:flex-row items-center gap-8 lg:gap-10' : 'items-center text-center max-w-3xl mx-auto'}`}>
                  {currentTesti.image && (
                    <div className="w-full lg:w-5/12 shrink-0 rounded-2xl overflow-hidden border border-stone-200 bg-white">
                      <img
                        src={currentTesti.image}
                        alt={currentTesti.title || 'Client Transformation'}
                        className="w-full h-auto max-h-[460px] object-contain block mx-auto"
                      />
                    </div>
                  )}

                  <div className={`flex-1 space-y-5 ${currentTesti.image ? '' : 'py-2'}`}>
                    {currentTesti.title && (
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#cda24f]">
                        <EditableText
                          path={`testimonials.${safeTestiIdx}.title`}
                          defaultValue={currentTesti.title}
                        />
                      </h3>
                    )}

                    <Quote className={`w-8 h-8 text-[#cda24f]/40 ${currentTesti.image ? '' : 'mx-auto'}`} />

                    <p className="text-stone-800 text-base sm:text-lg leading-relaxed font-medium whitespace-pre-line">
                      <EditableText
                        path={`testimonials.${safeTestiIdx}.quote`}
                        defaultValue={currentTesti.quote}
                        multiline={true}
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3. SLIDESHOW (Controls pinned at TOP so arrows/dots never jump) */}
        <div>
          {currentSlide && (
            <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
              {/* Pinned Top Controls Bar */}
              <div className="px-6 sm:px-8 py-4 bg-stone-50/80 border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {safeSlideIdx + 1} / {slides.length}
                </span>

                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id || idx}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === safeSlideIdx
                          ? 'w-7 bg-[#cda24f]'
                          : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="p-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="p-2.5 rounded-xl bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Slide Viewport */}
              <div className="p-5 sm:p-8 space-y-5">
                <div className="rounded-2xl overflow-hidden border border-stone-200 bg-black flex items-center justify-center">
                  {currentSlide.type === 'video' ? (
                    <video
                      key={currentSlide.src}
                      src={currentSlide.src}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full max-h-[440px] object-contain block mx-auto"
                    />
                  ) : currentSlide.type === 'gallery' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-stone-900 w-full">
                      {(currentSlide.images || []).map((imgSrc, i) => (
                        <div key={i} className="rounded-xl overflow-hidden bg-black flex items-center justify-center">
                          <img
                            src={imgSrc}
                            alt={`Transformation ${i + 1}`}
                            className="w-full h-auto max-h-[420px] object-contain block mx-auto"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white w-full">
                      <img
                        src={currentSlide.src}
                        alt={currentSlide.caption || 'Transformation'}
                        className="w-full h-auto max-h-[500px] object-contain block mx-auto"
                      />
                    </div>
                  )}
                </div>

                {currentSlide.caption && (
                  <p className="text-center text-stone-800 font-serif text-base sm:text-lg font-medium max-w-3xl mx-auto">
                    {currentSlide.caption}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

      </div>
    </EditableSection>
  );
}
