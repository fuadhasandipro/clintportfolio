import React from 'react';
import { Quote } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText } from './EditableComponents';

export default function PastedTestimonials() {
  const { content } = useContent();
  const pastedList = content.pastedTestimonials || [];

  return (
    <section className="py-16 sm:py-20 bg-[#faf9f6]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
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
    </section>
  );
}
