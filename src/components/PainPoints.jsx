import React from 'react';
import { HelpCircle, ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function PainPoints() {
  const { content, isEditMode } = useContent();
  const cfg = content.siteConfig || {};
  const items = content.painPoints || [];
  const bridge = content.painPointsBridge || {};

  return (
    <EditableSection
      id="struggles"
      sectionKey="struggles"
      title="6 Struggles Section"
      defaultBg="#ffffff"
      defaultTextColor="#1c1917"
      defaultPadding="py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header - Exact phrasing from Clint */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#cda24f]" />
            <EditableText
              path="siteConfig.painPointsKicker"
              defaultValue="Real Struggles We Face Daily"
            />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            <EditableText
              path="siteConfig.painPointsTitle"
              defaultValue="Ladies, do you identify with any of these?"
            />
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            <EditableText
              path="siteConfig.painPointsSubtitle"
              defaultValue="For generations, Black women have been forced into costly compromises. Clint believes it's time to end the cycle."
            />
          </p>
        </div>

        {/* 6 Pain Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, idx) => (
            <div
              key={item.number || idx}
              className={`bg-[#faf9f6] border border-stone-200/90 ${cfg.cardRadius || 'rounded-2xl'} p-6 sm:p-7 hover:border-[#cda24f]/40 hover:shadow-md transition-all flex flex-col justify-start group`}
            >
              <div className="space-y-4">
                {/* Number Badge & Tag */}
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-[#cda24f] font-serif font-black text-lg flex items-center justify-center shadow-2xs group-hover:bg-[#cda24f] group-hover:text-stone-950 transition-colors">
                    <EditableText
                      path={`painPoints.${idx}.number`}
                      defaultValue={String(idx + 1)}
                    />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 bg-white/80 px-2.5 py-1 rounded-full border border-stone-200">
                    <EditableText
                      path={`painPoints.${idx}.tag`}
                      defaultValue={item.tag || `Point ${idx + 1}`}
                    />
                  </span>
                </div>

                {/* Subheading */}
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 group-hover:text-[#cda24f] transition-colors leading-snug">
                  <EditableText
                    path={`painPoints.${idx}.headline`}
                    defaultValue={item.headline}
                  />
                </h3>

                {/* Exact Text from Clint */}
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                  <EditableText
                    path={`painPoints.${idx}.text`}
                    defaultValue={item.text}
                    multiline={true}
                  />
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bridge Box - Exact phrasing from changes.txt lines 26-27 */}
        <div className={`mt-16 max-w-4xl mx-auto bg-stone-900 text-white ${cfg.cardRadius || 'rounded-2xl'} p-8 sm:p-10 shadow-lg text-center space-y-6 relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#cda24f]/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="space-y-3 relative z-10">
            <p className="text-lg sm:text-xl font-serif italic text-[#cda24f]">
              "
              <EditableText
                path="painPointsBridge.question1"
                defaultValue={bridge.question1 || "Do you know anyone with these struggles?"}
              />
              "
            </p>
            <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-relaxed">
              "
              <EditableText
                path="painPointsBridge.question2"
                defaultValue={bridge.question2 || "Also, do you want to be free from these limitations so you can enjoy Long, Healthy, Refined, easy to manage Hair, Beautiful Hair that gives you Flexibility?"}
                multiline={true}
              />
              "
            </h3>
          </div>

          <div className="pt-2 relative z-10 flex flex-wrap items-center justify-center gap-4">
            {isEditMode ? (
              <div
                role="button"
                className="px-6 py-3 bg-[#cda24f] text-stone-950 font-bold text-sm sm:text-base rounded-xl shadow-md inline-flex items-center gap-2 cursor-pointer select-none"
              >
                <EditableText
                  path="painPointsBridge.cta1"
                  defaultValue="See Real Testimonies & Video Proof"
                />
                <ArrowRight className="w-4 h-4" />
              </div>
            ) : (
              <a
                href="#transformations"
                className="px-6 py-3 bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 font-bold text-sm sm:text-base rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{bridge.cta1 || "See Real Testimonies & Video Proof"}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            )}

            {isEditMode ? (
              <div
                role="button"
                className="px-6 py-3 bg-white/10 text-white border border-white/20 font-bold text-sm sm:text-base rounded-xl inline-flex items-center gap-2 cursor-pointer select-none"
              >
                <EditableText
                  path="painPointsBridge.cta2"
                  defaultValue="Tell Clint Your Hair Struggles"
                />
              </div>
            ) : (
              <a
                href="#questionnaire"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm sm:text-base rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{bridge.cta2 || "Tell Clint Your Hair Struggles"}</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </EditableSection>
  );
}
