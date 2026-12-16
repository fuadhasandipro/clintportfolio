import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { generateVCard, shareDigitalCard } from '../utils/vcard';
import { 
  X, Phone, MessageCircle, Mail, MapPin, Download, Share2, 
  ExternalLink, Sparkles, Check, QrCode
} from 'lucide-react';
import { InstagramIcon, TikTokIcon } from './Icons';

export default function DigitalBusinessCardModal({ isOpen, onClose }) {
  const { content } = useContent();
  const siteConfig = content.siteConfig || {};
  const cardCfg = content.digitalCardConfig || {};
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  if (!isOpen) return null;

  const homepageUrl = typeof window !== 'undefined' ? (window.location.origin || window.location.href.split('#')[0].split('?')[0]) : (cardCfg.websiteUrl || 'https://ctosy.com');

  const handleCopyLink = () => {
    navigator.clipboard.writeText(homepageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Card Container (Mobile Wallet Card Proportions) */}
      <div className="relative w-full max-w-sm sm:max-w-md bg-[#130d12] border-2 border-[#e5c07b]/40 rounded-3xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        
        {/* Top Header Background Bar */}
        <div className="h-28 bg-gradient-to-r from-[#20151c] via-[#2f1b27] to-[#1c1218] p-4 flex items-start justify-between relative border-b border-[#e5c07b]/20">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#e5c07b] uppercase tracking-wider bg-black/40 px-2.5 py-1 rounded-full border border-[#e5c07b]/30">
            <Sparkles className="w-3 h-3 text-[#f26895]" />
            <span>{cardCfg.badge || 'Digital Business Card'}</span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/50 text-[#d6c8be] hover:text-white flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Brand Header */}
        <div className="px-6 -mt-8 relative z-10 flex items-end justify-between">
          <div className="px-3 py-2 rounded-2xl bg-[#0e0c0d] border border-[#d4af37]/40 shadow-xl flex items-center justify-center">
            <img 
              src={siteConfig.logoLight || "/media/clintportfolio-logo-light.png"} 
              alt={siteConfig.businessName || "Clint Portfolio"} 
              className="h-10 w-auto object-contain"
            />
          </div>

          <button
            onClick={() => setShowQR(!showQR)}
            className="px-3 py-1.5 rounded-xl bg-[#1c1619] hover:bg-[#251e23] border border-[#d4af37]/30 text-xs font-semibold text-[#d4af37] flex items-center gap-1.5 transition-colors shadow-md"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{showQR ? "Hide QR" : "Show QR"}</span>
          </button>
        </div>

        {/* Card Body */}
        <div className="p-6 pt-3">
          
          {/* QR Code Overlay (If toggled) */}
          {showQR ? (
            <div className="p-6 rounded-2xl bg-black border border-[#e5c07b]/30 text-center flex flex-col items-center justify-center mb-4 animate-in fade-in">
              <div className="w-44 h-44 bg-white p-3 rounded-2xl shadow-xl flex items-center justify-center">
                {/* QR code leading directly to homepage URL */}
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(homepageUrl)}`} 
                  alt="Scan to visit homepage" 
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-xs text-[#e5c07b] font-medium mt-3">
                Scan with any smartphone camera to visit homepage
              </p>
            </div>
          ) : (
            <>
              {/* Name & Title */}
              <div className="mb-4">
                <h3 className="text-2xl font-serif font-bold text-[#fdf8f4]">
                  {siteConfig.founderName}
                </h3>
                <p className="text-xs font-semibold text-[#f26895] uppercase tracking-wider mt-0.5">
                  {siteConfig.businessName} • {siteConfig.founderTitle}
                </p>
                <p className="text-xs text-[#a89b93] mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#e5c07b]" />
                  {siteConfig.location} {cardCfg.locationSuffix || '(Serving DC & Nationwide)'}
                </p>
              </div>

              {/* Tagline */}
              <div className="p-3 rounded-xl bg-[#181116] border border-white/5 mb-5 text-center">
                <p className="font-script text-base text-[#f26895]">
                  {cardCfg.tagline || "\"One Treatment + Black Women's Hair Will Never Be The Same Again\""}
                </p>
                <p className="text-[11px] text-[#d6c8be] mt-0.5">
                  {cardCfg.subTagline || 'Formaldehyde-Free Glyoxylic Keratin & Abaco Neem Oil'}
                </p>
              </div>

              {/* Action Buttons Grid (Primary Tap Targets) */}
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                
                {/* Direct Call */}
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="py-3 px-3 rounded-xl bg-[#1d161c] hover:bg-[#281e27] border border-[#e5c07b]/40 text-[#fdf8f4] font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4 text-[#e5c07b]" />
                  <span>Call {siteConfig.phone}</span>
                </a>

                {/* WhatsApp Chat */}
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I%20got%20your%20digital%20card!%20I'd%20like%20to%20know%20more%20about%20your%20keratin%20treatment`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}?subject=Consultation%20Inquiry%20via%20Digital%20Card`}
                  className="py-3 px-3 rounded-xl bg-[#1d161c] hover:bg-[#281e27] border border-white/10 text-[#d6c8be] hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#f26895]" />
                  <span>Email Clint</span>
                </a>

                {/* SMS Text */}
                <a
                  href={`sms:${siteConfig.phoneRaw}?&body=Hi%20Clint,%20I'm%20interested%20in%20learning%20more%20about%20your%20hair%20transformation%20treatment`}
                  className="py-3 px-3 rounded-xl bg-[#1d161c] hover:bg-[#281e27] border border-white/10 text-[#d6c8be] hover:text-white font-medium text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#e5c07b]" />
                  <span>Text SMS</span>
                </a>

              </div>
            </>
          )}

          {/* Big "Save Contact to Phone" Download Button */}
          <button
            onClick={() => generateVCard(siteConfig, cardCfg)}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#e5c07b] via-[#f3d08a] to-[#d4af37] text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl hover:shadow-[#e5c07b]/30 hover:scale-[1.02] active:scale-[0.98] transition-all mb-3"
          >
            <Download className="w-4 h-4" />
            <span>Save Contact To Phone (.vcf)</span>
          </button>

          {/* Secondary Actions: Share Card & Copy Link */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => shareDigitalCard(siteConfig, cardCfg)}
              className="flex-1 py-2 px-3 rounded-xl bg-[#1d161c] hover:bg-[#261d25] border border-white/10 text-xs font-semibold text-[#f5efe6] flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#f26895]" />
              <span>Share Card</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="flex-1 py-2 px-3 rounded-xl bg-[#1d161c] hover:bg-[#261d25] border border-white/10 text-xs font-semibold text-[#f5efe6] flex items-center justify-center gap-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Link Copied!</span>
                </>
              ) : (
                <>
                  <ExternalLink className="w-3.5 h-3.5 text-[#e5c07b]" />
                  <span>Copy Website Link</span>
                </>
              )}
            </button>
          </div>

          {/* Social Links Footer */}
          <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-center gap-4 text-xs text-[#a89b93]">
            <a 
              href={siteConfig.instagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 hover:text-[#f26895] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>{siteConfig.instagramHandle}</span>
            </a>
            <span>•</span>
            <a 
              href={siteConfig.tiktok} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 hover:text-[#e5c07b] transition-colors"
            >
              <TikTokIcon className="w-3.5 h-3.5" />
              <span>TikTok: {siteConfig.tiktokHandle}</span>
            </a>
          </div>

        </div>

      </div>

    </div>
  );
}
