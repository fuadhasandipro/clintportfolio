import React from 'react';
import { Phone, MessageCircle, CreditCard, ClipboardList } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function FloatingBar({ onOpenCard }) {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const barCfg = content.floatingBarConfig || {};

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 p-2 sm:hidden shadow-lg font-sans">
      <div className="grid grid-cols-4 gap-1.5 text-center">
        
        {/* Direct Call */}
        <a
          href={`tel:${cfg.phoneRaw || '+12025671190'}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-[10px] font-bold"
        >
          <Phone className="w-4 h-4 mb-0.5 text-[#cda24f]" />
          <span>{barCfg.callLabel || 'Call'}</span>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20keratin%20treatment%20for%20my%20hair`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200"
        >
          <MessageCircle className="w-4 h-4 mb-0.5 text-emerald-600" />
          <span>{barCfg.whatsappLabel || 'WhatsApp'}</span>
        </a>

        {/* Digital Card */}
        <button
          onClick={onOpenCard}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-[10px] font-bold cursor-pointer"
        >
          <CreditCard className="w-4 h-4 mb-0.5 text-[#cda24f]" />
          <span>{barCfg.cardLabel || 'Card'}</span>
        </button>

        {/* Book */}
        <a
          href="#booking"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 text-[10px] font-bold shadow-xs"
        >
          <ClipboardList className="w-4 h-4 mb-0.5" />
          <span>{barCfg.bookLabel || 'Book'}</span>
        </a>

      </div>
    </div>
  );
}
