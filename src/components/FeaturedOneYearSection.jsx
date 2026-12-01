import React from 'react';
import { Quote } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText } from './EditableComponents';

export default function FeaturedOneYearSection() {
  const { content } = useContent();
  const item = content.featuredOneYearTestimonial || {};

  if (!item.quote) return null;

  return (
    <section className="py-14 bg-[#faf9f6] border-t border-stone-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
          {item.image && (
            <div className="w-full lg:w-5/12 shrink-0 rounded-2xl overflow-hidden border border-stone-200 bg-white">
              <img
                src={item.image}
                alt="1-Year Hair Transformation"
                className="w-full h-auto max-h-[460px] object-contain block mx-auto"
              />
            </div>
          )}

          <div className="flex-1 space-y-4">
            <Quote className="w-8 h-8 text-[#cda24f]/40" />
            <p className="text-stone-800 text-base sm:text-lg leading-relaxed font-medium">
              <EditableText
                path="featuredOneYearTestimonial.quote"
                defaultValue={item.quote}
                multiline={true}
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
