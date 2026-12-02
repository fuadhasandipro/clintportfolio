import React from 'react';
import { Quote } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function TreatmentExpectations() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const items = content.treatmentExpectations || [];

  return (
    <EditableSection
      id="expectations"
      sectionKey="expectations"
      title="Treatment Expectations Section"
      defaultBg="#ffffff"
      defaultTextColor="#1c1917"
      defaultPadding="py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* PDF Page 9 Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            <EditableText
              path="siteConfig.expectationsTitle"
              defaultValue='So, What will this "One Treatment" do for me, you ask?'
            />
          </h2>
        </div>

        {/* 6 Expectations List from PDF Pages 9, 10, 11 (+ Page 14 attached), 12, 15 */}
        <div className="space-y-6">
          {items.map((item, idx) => (
            <div
              key={item.number || idx}
              className={`bg-[#faf9f6] ${cfg.cardRadius || 'rounded-2xl'} p-6 sm:p-8 border border-stone-200 shadow-xs hover:border-[#cda24f]/40 hover:shadow-md transition-all flex flex-col md:flex-row items-start gap-6 group`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white text-[#cda24f] font-serif font-black text-xl flex items-center justify-center shrink-0 border border-stone-200 group-hover:bg-[#cda24f] group-hover:text-stone-950 transition-colors">
                <EditableText
                  path={`treatmentExpectations.${idx}.number`}
                  defaultValue={item.number || String(idx + 1)}
                />
              </div>

              <div className="flex-1 space-y-4 w-full">
                {item.title && (
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-[#cda24f] transition-colors">
                    <EditableText
                      path={`treatmentExpectations.${idx}.title`}
                      defaultValue={item.title}
                    />
                  </h3>
                )}

                <p className="text-stone-700 text-base sm:text-lg leading-relaxed">
                  <EditableText
                    path={`treatmentExpectations.${idx}.description`}
                    defaultValue={item.description}
                    multiline={true}
                  />
                </p>

                {item.quote && (
                  <div className="pt-1">
                    <span className="font-serif italic font-bold text-[#cda24f] text-base sm:text-lg">
                      <EditableText
                        path={`treatmentExpectations.${idx}.quote`}
                        defaultValue={item.quote}
                      />
                    </span>
                  </div>
                )}

                {/* Attached image + quote, or attached testimonial quote box (Page 10 on #3, Page 14 on #4, Page 12 on #5) */}
                {item.image && item.attachedQuote ? (
                  <div className="mt-4 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6">
                    <div className="w-full sm:w-52 shrink-0 rounded-xl overflow-hidden border border-stone-200 bg-white">
                      <img
                        src={item.image}
                        alt={item.title || 'Client Result'}
                        className="w-full h-auto max-h-[320px] object-contain block mx-auto"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <Quote className="w-6 h-6 text-[#cda24f]/40" />
                      <p className="text-stone-800 text-sm sm:text-base leading-relaxed font-medium">
                        <EditableText
                          path={`treatmentExpectations.${idx}.attachedQuote`}
                          defaultValue={item.attachedQuote}
                          multiline={true}
                        />
                      </p>
                    </div>
                  </div>
                ) : item.attachedQuote ? (
                  <div className="mt-4 bg-white rounded-2xl border-2 border-dotted border-[#cda24f]/60 p-5 sm:p-6 space-y-2">
                    <Quote className="w-6 h-6 text-[#cda24f]/50" />
                    <p className="text-stone-800 text-sm sm:text-base leading-relaxed font-medium">
                      <EditableText
                        path={`treatmentExpectations.${idx}.attachedQuote`}
                        defaultValue={item.attachedQuote}
                        multiline={true}
                      />
                    </p>
                  </div>
                ) : item.image ? (
                  <div className="mt-4 rounded-xl overflow-hidden border border-stone-200 bg-white max-w-2xl">
                    <img
                      src={item.image}
                      alt={item.title || 'Treatment Result'}
                      className="w-full h-auto max-h-[420px] object-contain block"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

      </div>
    </EditableSection>
  );
}
