import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function TreatmentExpectations() {
  const { content, isEditMode } = useContent();
  const cfg = content.siteConfig || {};
  const items = content.treatmentExpectations || [];

  return (
    <EditableSection
      id="expectations"
      sectionKey="expectations"
      title="Treatment Expectations Section"
      defaultBg="#faf9f6"
      defaultTextColor="#1c1917"
      defaultPadding="py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Exact Clint Phrasing */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[#cda24f] text-xs font-bold uppercase tracking-wider border border-stone-200">
            <Sparkles className="w-3.5 h-3.5" />
            <EditableText
              path="siteConfig.expectationsKicker"
              defaultValue="Your Transformation Journey"
            />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            <EditableText
              path="siteConfig.expectationsTitle"
              defaultValue='What can you expect after your "Treatment!!"'
            />
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            <EditableText
              path="siteConfig.expectationsSubtitle"
              defaultValue="Straight from Clint McPherson and his clients: 5 transformative results you will immediately feel in your daily life."
            />
          </p>
        </div>

        {/* 5 Expectations List */}
        <div className="space-y-6">
          {items.map((item, idx) => (
            <div
              key={item.number || idx}
              className={`bg-white ${cfg.cardRadius || 'rounded-2xl'} p-6 sm:p-8 border border-stone-200 shadow-xs hover:border-[#cda24f]/40 hover:shadow-md transition-all flex flex-col md:flex-row items-start gap-6 group`}
            >
              {/* Number Badge */}
              <div className="w-12 h-12 rounded-2xl bg-stone-100 text-[#cda24f] font-serif font-black text-xl flex items-center justify-center shrink-0 border border-stone-200 group-hover:bg-[#cda24f] group-hover:text-stone-950 transition-colors">
                <EditableText
                  path={`treatmentExpectations.${idx}.number`}
                  defaultValue={item.number || String(idx + 1)}
                />
              </div>

              {/* Main Content */}
              <div className="flex-1 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-[#cda24f] transition-colors">
                    <EditableText
                      path={`treatmentExpectations.${idx}.title`}
                      defaultValue={item.title}
                    />
                  </h3>
                  <span className="text-xs font-bold text-[#cda24f] bg-[#cda24f]/10 px-3 py-1 rounded-full border border-[#cda24f]/20">
                    <EditableText
                      path={`treatmentExpectations.${idx}.benefit`}
                      defaultValue={item.benefit}
                    />
                  </span>
                </div>

                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  <EditableText
                    path={`treatmentExpectations.${idx}.description`}
                    defaultValue={item.description}
                    multiline={true}
                  />
                </p>

                {item.quote && (
                  <div className="pt-2">
                    <span className="font-serif italic font-bold text-[#cda24f] text-sm sm:text-base">
                      <EditableText
                        path={`treatmentExpectations.${idx}.quote`}
                        defaultValue={item.quote}
                      />
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-12 text-center bg-white rounded-2xl p-8 border border-stone-200 shadow-xs max-w-3xl mx-auto space-y-4">
          <p className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
            <EditableText
              path="siteConfig.expectationsBottomQuote"
              defaultValue='"Break Free and be Happy with your own Hair"'
            />
          </p>
          <p className="text-stone-600 text-sm">
            <EditableText
              path="siteConfig.expectationsBottomSub"
              defaultValue="Experience the revolution for yourself. Safe, formaldehyde-free, and personalized to your curl pattern."
            />
          </p>
          <div className="pt-2">
            {isEditMode ? (
              <div
                role="button"
                className="px-8 py-3.5 bg-[#cda24f] text-stone-950 font-bold text-sm sm:text-base rounded-xl shadow-md inline-flex items-center gap-2 cursor-pointer select-none"
              >
                <EditableText
                  path="siteConfig.expectationsBottomCta"
                  defaultValue="Schedule Your Consultation With Clint"
                />
                <ArrowRight className="w-4 h-4" />
              </div>
            ) : (
              <a
                href="#booking"
                className="px-8 py-3.5 bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 font-bold text-sm sm:text-base rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{cfg.expectationsBottomCta || "Schedule Your Consultation With Clint"}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

      </div>
    </EditableSection>
  );
}
