import React from 'react';
import { Phone, Mail, MapPin, CreditCard, MessageCircle } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from './Icons';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function Footer({ onOpenCard }) {
  const { content, isEditMode } = useContent();
  const cfg = content.siteConfig || {};
  const footerCfg = content.footerConfig || {};

  return (
    <EditableSection
      id="footer"
      sectionKey="footer"
      title="Footer Section"
      defaultBg="#1c1917"
      defaultTextColor="#d6d3d1"
      defaultPadding="pt-16 pb-24 lg:pb-12"
      className="border-t border-stone-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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
              <EditableText
                path="footerConfig.quote"
                defaultValue={footerCfg.quote || '"One Treatment & Black Women, Your Hair will never be the same again."'}
                multiline={true}
              />
            </p>

            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              <EditableText
                path="footerConfig.description"
                defaultValue={footerCfg.description || "Master Healthy Hair Care by Clint McPherson. Over 20 years dedicated to the crown of Black women. Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, and Abaco Neem Oil."}
                multiline={true}
              />
            </p>

            {/* Digital Card Pill */}
            <div className="pt-2">
              <button
                type="button"
                onClick={(e) => {
                  if (isEditMode) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                  }
                  onOpenCard();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 border border-stone-700 text-stone-200 text-xs font-bold hover:bg-[#cda24f] hover:text-stone-950 transition-all shadow-xs cursor-pointer"
              >
                <CreditCard className="w-3.5 h-3.5 text-[#cda24f]" />
                <EditableText
                  path="footerConfig.cardButton"
                  defaultValue={footerCfg.cardButton || "Save Clint's Digital Business Card"}
                />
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
                <a 
                  href={isEditMode ? undefined : "#struggles"} 
                  onClick={(e) => { if (isEditMode) { e.preventDefault(); e.stopPropagation(); } }}
                  className="hover:text-white transition-colors"
                >
                  Ladies, Do You Identify With These?
                </a>
              </li>
              <li>
                <a 
                  href={isEditMode ? undefined : "#transformations"} 
                  onClick={(e) => { if (isEditMode) { e.preventDefault(); e.stopPropagation(); } }}
                  className="hover:text-white transition-colors"
                >
                  Video Proof & Transformations
                </a>
              </li>
              <li>
                <a 
                  href={isEditMode ? undefined : "#questionnaire"} 
                  onClick={(e) => { if (isEditMode) { e.preventDefault(); e.stopPropagation(); } }}
                  className="hover:text-white transition-colors"
                >
                  Hair Questionnaire
                </a>
              </li>
              <li>
                <a 
                  href={isEditMode ? undefined : "#expectations"} 
                  onClick={(e) => { if (isEditMode) { e.preventDefault(); e.stopPropagation(); } }}
                  className="hover:text-white transition-colors"
                >
                  What You Can Expect
                </a>
              </li>
              <li>
                <a 
                  href={isEditMode ? undefined : "#booking"} 
                  onClick={(e) => { if (isEditMode) { e.preventDefault(); e.stopPropagation(); } }}
                  className="hover:text-white transition-colors"
                >
                  Schedule Consultation
                </a>
              </li>
              <li>
                <a 
                  href={isEditMode ? undefined : "#faq"} 
                  onClick={(e) => { if (isEditMode) { e.preventDefault(); e.stopPropagation(); } }}
                  className="hover:text-white transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contacts & Location (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Direct Inquiries
            </h4>

            <a 
              href={`tel:${cfg.phoneRaw || '+12025671190'}`} 
              className="flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#cda24f] shrink-0" />
              <span>Call / Text: </span>
              <EditableText
                path="siteConfig.phone"
                defaultValue={cfg.phone || "(202) 567-1190"}
              />
            </a>

            <a 
              href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=Hi%20Clint,%20I'd%20like%20to%20connect%20regarding%20hair%20care`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-stone-300 hover:text-[#25D366] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
              <span>WhatsApp Direct Chat</span>
            </a>

            <a 
              href={`mailto:${cfg.email || 'clintportfolio@gmail.com'}`} 
              className="flex items-center gap-3 text-stone-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#cda24f] shrink-0" />
              <EditableText
                path="siteConfig.email"
                defaultValue={cfg.email || "clintportfolio@gmail.com"}
              />
            </a>

            <div className="flex items-start gap-3 text-stone-400">
              <MapPin className="w-4 h-4 text-[#cda24f] shrink-0 mt-0.5" />
              <EditableText
                path="siteConfig.serviceNote"
                defaultValue={cfg.serviceNote || "Serving Washington, DC & the DMV • Clients Travel Nationwide & From New York"}
              />
            </div>

            {/* Social Handles */}
            <div className="pt-2 flex items-center gap-4">
              <a 
                href={cfg.instagram || "https://instagram.com/ctosy_3h"} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-400 hover:text-white flex items-center gap-1.5"
              >
                <InstagramIcon className="w-4 h-4 text-[#cda24f]" />
                <EditableText
                  path="siteConfig.instagramHandle"
                  defaultValue={cfg.instagramHandle || "@ctosy_3h"}
                />
              </a>
              <a 
                href={cfg.tiktok || "https://www.tiktok.com/@ctosy3h?lang=en"} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-stone-400 hover:text-white flex items-center gap-1.5"
              >
                <TikTokIcon className="w-4 h-4 text-[#cda24f]" />
                <EditableText
                  path="siteConfig.tiktokHandle"
                  defaultValue={cfg.tiktokHandle || "@ctosy3h"}
                />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            <EditableText
              path="footerConfig.copyright"
              defaultValue={footerCfg.copyright || "© 2026 Clint Portfolio • Clint McPherson. All Rights Reserved."}
            />
          </p>
          <div className="flex items-center gap-2">
            <span>Washington, DC</span>
            <span>•</span>
            <a href="#questionnaire" className="hover:text-stone-300">Hair Consultation</a>
          </div>
        </div>

      </div>
    </EditableSection>
  );
}
