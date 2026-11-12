import React from 'react';
import { siteConfig } from '../data/content';
import { Phone, MessageCircle, CreditCard, Calendar } from 'lucide-react';

export default function FloatingBar({ onOpenCard }) {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-[#120d11]/95 backdrop-blur-md border-t border-[#e5c07b]/25 p-2 sm:hidden shadow-2xl">
      <div className="grid grid-cols-4 gap-1.5 text-center">
        
        {/* Direct Call */}
        <a
          href={`tel:${siteConfig.phoneRaw}`}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/5 hover:bg-white/10 text-[#e5c07b] text-[10px] font-bold"
        >
          <Phone className="w-4 h-4 mb-0.5" />
          <span>Call</span>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20keratin%20treatment%20for%20my%20hair`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366]/20 text-[#25D366] text-[10px] font-bold"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {/* Digital Card */}
        <button
          onClick={onOpenCard}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#f26895]/20 text-[#f26895] text-[10px] font-bold"
        >
          <CreditCard className="w-4 h-4 mb-0.5" />
          <span>Card</span>
        </button>

        {/* Book */}
        <a
          href="#book"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-[#e5c07b] to-[#d4af37] text-black text-[10px] font-extrabold shadow-md"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span>Book</span>
        </a>

      </div>
    </div>
  );
}

