import React from 'react';
import { Phone, MessageCircle, CalendarCheck } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function ContactInterval() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const intervalCfg = content.contactIntervalConfig || {};

  return (
    <section className="py-10 bg-stone-900 text-white border-y border-stone-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-1">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#cda24f]/20 border border-[#cda24f]/40 text-[#cda24f] text-[11px] font-bold uppercase tracking-wider mb-1">
            {intervalCfg.badge || '🎉 $50 Discount for First 100 Clients'}
          </span>
          <p className="font-serif text-xl sm:text-2xl font-bold text-[#cda24f]">
            {intervalCfg.title || 'Your next step to Beautiful, Healthy Hair'}
          </p>
          <p className="text-xs sm:text-sm text-stone-300">
            {cfg.founderName || 'Clint McPherson'} • {cfg.phone || '(202) 567-1190'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={`tel:${cfg.phoneRaw || '+12025671190'}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/15 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#cda24f]" />
            <span>{cfg.phone || '(202) 567-1190'}</span>
          </a>

          <a
            href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{intervalCfg.whatsappBtn || 'WhatsApp'}</span>
          </a>

          <a
            href="#booking"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 text-xs sm:text-sm font-bold transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{intervalCfg.bookBtn || 'Book Now'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
