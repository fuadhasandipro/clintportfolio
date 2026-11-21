import React, { useState } from 'react';
import {
  MessageCircle, Sparkles,
  CheckCircle2, PhoneCall, Mail, CreditCard
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function BookingCTA({ onOpenCard }) {
  const { content, isEditMode } = useContent();
  const cfg = content.siteConfig || {};
  const bookingCfg = content.bookingConfig || {};

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    hairType: '4C / 4B Coils (Severe Shrinkage)',
    goal: 'End Reversion & Faster Wash Days',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
    setSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const text = `Hi Clint! I'd like to book a consultation and claim the $50 OFF special for the first 100 clients.
Name: ${formData.name || 'Client'}
Phone: ${formData.phone || 'Not provided'}
Hair Texture: ${formData.hairType}
Goal: ${formData.goal}
Promo: $50 OFF First 100 Clients Special
Notes: ${formData.message || 'Looking forward to speaking with you!'}`;
    return encodeURIComponent(text);
  };

  return (
    <EditableSection
      id="booking"
      sectionKey="booking"
      title="Booking & Consultation Section"
      defaultBg="#ffffff"
      defaultTextColor="#1c1917"
      defaultPadding="py-20"
      className="border-b border-stone-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cda24f]/15 text-stone-900 text-xs font-bold uppercase tracking-wider border border-[#cda24f]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#cda24f]" />
              <EditableText
                path="bookingConfig.kicker"
                defaultValue={bookingCfg.kicker || "Connect With Clint"}
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-300">
              <EditableText
                path="bookingConfig.promo"
                defaultValue={bookingCfg.promo || "🎁 $50 OFF First 100 Clients"}
              />
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1c1917]">
            <EditableText
              path="bookingConfig.title"
              defaultValue={bookingCfg.title || "Schedule Your Consultation"}
            />
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            <EditableText
              path="bookingConfig.subtitle"
              defaultValue={bookingCfg.subtitle || "Have questions or ready to book? Clint McPherson personally consults with each client to ensure complete safety and results. Lock in $50 OFF when you schedule now."}
              multiline={true}
            />
          </p>
        </div>

        {/* 2-Column Booking Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Direct Contact & Specialist Info */}
          <div className="lg:col-span-5 space-y-6">

            <div className="bg-[#faf9f6] rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src="/media/brand-symbol.png"
                  alt="Clint McPherson Brand"
                  className="w-14 h-14 rounded-2xl object-contain bg-white p-2 border border-stone-200"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    <EditableText
                      path="bookingConfig.specialistTitle"
                      defaultValue={bookingCfg.specialistTitle || "Clint McPherson"}
                    />
                  </h3>
                  <p className="text-xs text-[#cda24f] font-semibold uppercase tracking-wider">
                    <EditableText
                      path="bookingConfig.specialistSub"
                      defaultValue={bookingCfg.specialistSub || "Master Healthy Hair Specialist • 20+ Years"}
                    />
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#cda24f] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">
                      <EditableText
                        path="bookingConfig.phoneTitle"
                        defaultValue={bookingCfg.phoneTitle || "Direct Phone / Call"}
                      />
                    </p>
                    <a href={`tel:${cfg.phoneRaw || '+12025671190'}`} className="text-[#cda24f] hover:underline font-semibold">
                      <EditableText
                        path="siteConfig.phone"
                        defaultValue={cfg.phone || "(202) 567-1190"}
                      />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">
                      <EditableText
                        path="bookingConfig.whatsappTitle"
                        defaultValue={bookingCfg.whatsappTitle || "WhatsApp Chat Directly"}
                      />
                    </p>
                    <a
                      href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=Hi%20Clint,%20I'd%20like%20to%20learn%20more%20about%20your%20Keratin%20Treatment`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline font-semibold"
                    >
                      Chat Directly on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#cda24f] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Email Inquiries</p>
                    <a href={`mailto:${cfg.email || 'clintportfolio@gmail.com'}`} className="text-stone-700 hover:underline">
                      <EditableText
                        path="siteConfig.email"
                        defaultValue={cfg.email || "clintportfolio@gmail.com"}
                      />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-stone-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Digital Business Card</p>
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
                      className="text-[#cda24f] hover:underline font-semibold cursor-pointer text-left"
                    >
                      Open & Save Digital Contact Card
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200/80 space-y-2 text-xs text-stone-600">
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Serving Washington DC & DMV area
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Clients travel nationwide & from New York
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Strictly 100% Formaldehyde-Free
                </p>
              </div>
            </div>

            {/* Quick WhatsApp Action Banner */}
            <div className="bg-[#1c1917] text-white p-6 rounded-2xl space-y-3">
              <h4 className="font-serif font-bold text-lg text-white">
                <EditableText
                  path="bookingConfig.bannerTitle"
                  defaultValue="Need a quick answer right now?"
                />
              </h4>
              <p className="text-xs text-stone-300">
                <EditableText
                  path="bookingConfig.bannerSub"
                  defaultValue="Text Clint directly on WhatsApp with photos or questions about your curl pattern."
                />
              </p>
              <a
                href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20consultation`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message Clint on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Clean Booking Form */}
          <div className="lg:col-span-7 bg-[#faf9f6] rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Ready in WhatsApp!
                </h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto">
                  Thank you, {formData.name || 'valued client'}. Your consultation message was prepared for WhatsApp. If it didn't open automatically, tap below:
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open in WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-[#cda24f] font-semibold underline px-3 py-2 cursor-pointer"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  Request a Consultation
                </h3>
                <p className="text-xs text-stone-500 pb-2">
                  Fill in your details below and send directly to Clint's personal WhatsApp.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jessica Williams"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(202) 555-0182"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="jessica@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Primary Hair Goal</label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  >
                    <option value="End Reversion & Faster Wash Days">End Reversion & Faster Wash Days</option>
                    <option value="Workout / Sweat Freedom without Puffy Hair">Workout / Sweat Freedom without Puffy Hair</option>
                    <option value="Longer Healthier Hair Growth Retention">Longer Healthier Hair Growth Retention</option>
                    <option value="Kids Tear-Free Easy Combing">Kids Tear-Free Easy Combing</option>
                    <option value="Transitioning Off Heavy Products / Gels">Transitioning Off Heavy Products / Gels</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Notes / Questions for Clint</label>
                  <textarea
                    rows="3"
                    placeholder="Any specific questions about your hair, current chemical history, or schedule availability..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl p-4 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#cda24f] hover:bg-[#b88f3e] text-stone-950 font-bold text-sm sm:text-base rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5 text-stone-950" />
                    <span>Send Consultation Request on WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-stone-500 text-center mt-2">
                    🔒 Direct personal reply from Master Specialist Clint McPherson. No bots.
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </EditableSection>
  );
}
