import React from 'react';
import { siteConfig } from '../data/content';
import { Phone, Mail, MapPin, CreditCard, Sparkles, Heart } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from './Icons';

export default function Footer({ onOpenCard }) {
  return (
    <footer className="bg-[#080608] border-t border-[#e5c07b]/15 pt-16 pb-24 lg:pb-12 px-4 sm:px-6 lg:px-8 text-[#a89b93]">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="/media/clint-logo-transparent.png" 
                alt="Clint Portfolio" 
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="font-script text-xl text-[#e05a85]">
              "One Treatment + Black Women's Hair Will Never Be The Same Again"
            </p>

            <p className="text-xs text-[#a89b93] max-w-sm leading-relaxed">
              Master Healthy Hair Care by Clint McPherson. Over 20 years dedicated to the crown of Black women. Formaldehyde-free Glyoxylic Carbocysteine & Abaco Neem Oil.
            </p>

            {/* Digital Card Pill */}
            <div className="pt-2">
              <button
                onClick={onOpenCard}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1c141a] border border-[#f26895]/40 text-[#f26895] text-xs font-bold hover:bg-[#f26895] hover:text-white transition-all shadow-sm"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>Save Clint's Digital Business Card</span>
              </button>
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#e5c07b] mb-4">
              Explore The Site
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#struggle" className="hover:text-[#fdf8f4] transition-colors">The Hair Struggle & Pain Points</a>
              </li>
              <li>
                <a href="#science" className="hover:text-[#fdf8f4] transition-colors">The Glyoxylic Science</a>
              </li>
              <li>
                <a href="#transformations" className="hover:text-[#fdf8f4] transition-colors">Before & After Split Slider</a>
              </li>
              <li>
                <a href="#kids-wash-go" className="hover:text-[#fdf8f4] transition-colors">Kids & Wash-n-Go Freedom</a>
              </li>
              <li>
                <a href="#video-proof" className="hover:text-[#fdf8f4] transition-colors">Adia's Video Review</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#fdf8f4] transition-colors">Client Reviews & SMS Receipts</a>
              </li>
              <li>
                <a href="#book" className="hover:text-[#fdf8f4] transition-colors">Book Consultation</a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#e5c07b] mb-1">
              Direct Contact
            </h4>

            <a 
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2.5 text-xs text-[#f5efe6] hover:text-[#e5c07b] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#e5c07b] shrink-0" />
              <span>Call / Text: {siteConfig.phone}</span>
            </a>

            <a 
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20keratin%20treatment%20for%20my%20hair`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-xs text-[#25D366] hover:underline"
            >
              <span className="w-2 h-2 rounded-full bg-[#25D366] shrink-0 animate-pulse"></span>
              <span>WhatsApp: +1 202-567-1190</span>
            </a>

            <a 
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2.5 text-xs text-[#f5efe6] hover:text-[#e5c07b] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#f26895] shrink-0" />
              <span>{siteConfig.email}</span>
            </a>

            <div className="flex items-start gap-2.5 text-xs text-[#a89b93] mt-1">
              <MapPin className="w-4 h-4 text-[#e5c07b] shrink-0 mt-0.5" />
              <span>{siteConfig.serviceNote}</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#181116] border border-white/10 text-[#f26895] hover:bg-[#f26895] hover:text-white flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={siteConfig.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#181116] border border-white/10 text-xs font-semibold text-[#d6c8be] hover:text-white flex items-center gap-1.5 transition-all"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-3.5 h-3.5" />
                <span>@ctosy3h</span>
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#786b72]">
          <p>© {new Date().getFullYear()} Clint Portfolio. All Rights Reserved. Master Stylist Clint McPherson.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-[#f26895] fill-current" />
            <span>for our Sisters' healthy hair liberation</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
