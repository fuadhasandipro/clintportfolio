import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function FAQ() {
  const { content } = useContent();
  const faqList = content.faqs || [];
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <EditableSection
      id="faq"
      sectionKey="faq"
      title="FAQ Section"
      defaultBg="#faf9f6"
      defaultTextColor="#1c1917"
      defaultPadding="py-20"
      className="border-b border-stone-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-[#cda24f] text-xs font-bold uppercase tracking-wider border border-stone-200">
            <HelpCircle className="w-3.5 h-3.5" />
            <EditableText
              path="siteConfig.faqKicker"
              defaultValue="Clear Answers • Transparent Care"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#1c1917]">
            <EditableText
              path="siteConfig.faqTitle"
              defaultValue="Frequently Asked Questions"
            />
          </h2>

          <p className="text-stone-600 text-sm sm:text-base">
            <EditableText
              path="siteConfig.faqSubtitle"
              defaultValue="Everything you need to know about the science, formaldehyde-free formula, curl retention, and daily wash days."
              multiline={true}
            />
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqList.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-2xs transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-serif font-bold text-stone-900 group-hover:text-[#cda24f] transition-colors">
                    <EditableText
                      path={`faqs.${idx}.q`}
                      defaultValue={faq.q}
                    />
                  </span>
                  <div className={`w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-stone-950 bg-[#cda24f] border-[#cda24f]' : 'text-stone-400 bg-stone-50'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-stone-100 animate-in fade-in duration-200">
                    <EditableText
                      path={`faqs.${idx}.a`}
                      defaultValue={faq.a}
                      multiline={true}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </EditableSection>
  );
}
