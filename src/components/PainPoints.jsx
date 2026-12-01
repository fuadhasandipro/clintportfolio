import React from 'react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function PainPoints() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const items = content.painPoints || [];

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

        {/* PDF Page 4 Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            <EditableText
              path="siteConfig.painPointsTitle"
              defaultValue="Ladies, can you relate to any of these struggles?"
            />
          </h2>
        </div>

        {/* 6 Struggles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, idx) => (
            <div
              key={item.number || idx}
              className={`bg-[#faf9f6] border border-stone-200/90 ${cfg.cardRadius || 'rounded-2xl'} p-6 sm:p-7 hover:border-[#cda24f]/40 hover:shadow-md transition-all flex flex-col justify-start group`}
            >
              <div className="space-y-4">
                <span className="w-10 h-10 rounded-xl bg-white border border-stone-200 text-[#cda24f] font-serif font-black text-lg flex items-center justify-center shadow-2xs group-hover:bg-[#cda24f] group-hover:text-stone-950 transition-colors">
                  <EditableText
                    path={`painPoints.${idx}.number`}
                    defaultValue={String(idx + 1)}
                  />
                </span>

                <p className="text-stone-800 text-base sm:text-lg leading-relaxed font-medium">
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

      </div>
    </EditableSection>
  );
}
