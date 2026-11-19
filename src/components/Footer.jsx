import React from 'react';
import { siteConfig } from '../data/content';
import { Phone, Mail, MapPin, CreditCard, MessageCircle } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from './Icons';

export default function Footer({ onOpenCard }) {
  return (
    <footer className="bg-[#1c1917] text-stone-300 pt-16 pb-24 lg:pb-12 px-4 sm:px-6 lg:px-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="/media/clintportfolio-logo-light.png" 
                alt="Clint Portfolio" 
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>

            <p className="font-serif italic text-base text-[#cda24f]">
              "One Treatment & Black Women, Your Hair will never be the same again."
            </p>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              Master Healthy Hair Care by Clint McPherson. Over 20 years dedicated to the crown of Black women. Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, and Abaco Neem Oil.
            </p>

            {/* Digital Card Pill */}
            <div className="pt-2">
              <button
                onClick={onOpenCard}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 border border-stone-700 text-stone-200 text-xs font-bold hover:bg-[#cda24f] hover:text-stone-950 transition-all shadow-xs cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#cda24f]" />
                <span>Save Clint's Digital Business Card</span>
              </button>
            </div>
          </div>

          {/* Quick Navigation (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <a href="#struggles" className="hover:text-white transition-colors">Ladies, Do You Identify With These?</a>
              </li>
              <li>
                <a href="#transformations" className="hover:text-white transition-colors">Video Proof & Transformations</a>
              </li>
              <li>
                <a href="#questionnaire" className="hover:text-white transition-colors">Hair Questionnaire</a>
              </li>
              <li>
                <a href="#expectations" className="hover:text-white transition-colors">What You Can Expect</a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition-colors">Schedule Consultation</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Direct Contacts & Location (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Direct Inquiries
            </h4>

            <a 
              href={`tel:${siteConfig.phoneRaw}`} 
              className="flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#cda24f] shrink-0" />
              <span>Call / Text: {siteConfig.phone}</span>
            </a>

            <a 
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'd%20like%20to%20connect%20regarding%20hair%20care`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-stone-300 hover:text-[#25D366] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>WhatsApp Direct Chat</span>
            </a>

            <a 
              href={`mailto:${siteConfig.email}`} 
              className="flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#cda24f] shrink-0" />
              <span>{siteConfig.email}</span>
            </a>

            <div className="flex items-start gap-3 text-stone-400">
              <MapPin className="w-4 h-4 text-[#cda24f] shrink-0 mt-0.5" />
              <span>{siteConfig.location} • Clients Travel Nationwide & From New York</span>
            </div>

            {/* Social Handles */}
            <div className="pt-2 flex items-center gap-4">
              <a 
                href={siteConfig.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-400 hover:text-white flex items-center gap-1.5"
              >
                <InstagramIcon className="w-4 h-4 text-[#cda24f]" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
              <a 
                href={siteConfig.tiktok} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-400 hover:text-white flex items-center gap-1.5"
              >
                <TikTokIcon className="w-4 h-4 text-[#cda24f]" />
                <span>{siteConfig.tiktokHandle}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © 2026 Clint McPherson. All rights reserved. 100% Formaldehyde-Free Glyoxylic Keratin.
          </p>
          <div className="flex items-center gap-2">
            <span>Washington, DC</span>
            <span>•</span>
            <a href="#questionnaire" className="hover:text-stone-300">Hair Consultation</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
