import React, { useState } from 'react';
import { MessageCircle, CheckCircle2, PhoneCall, Mail, CreditCard } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function BookingCTA({ onOpenCard }) {
  const { content, isEditMode } = useContent();
  const cfg = content.siteConfig || {};
  const bookingCfg = content.bookingConfig || {};

  const hairTypeOptions = bookingCfg.hairTypeOptions || [
    'Natural / Coily (4A-4C)',
    'Curly / Wavy (3A-3C)',
    'Two-Textured / Transitioning',
    'Gray / Coarse Hair',
    'Child / Teen Hair (10+)',
  ];
  const goalOptions = bookingCfg.goalOptions || [
    'Silk Press & Wash-n-Go Freedom',
    'Workout / Sweat-Proof Hair',
    'Eliminate Shrinkage & Heavy Products',
    'Easier Wash Days & Length Growth',
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    hairType: hairTypeOptions[0] || 'Natural / Coily (4A-4C)',
    goal: goalOptions[0] || 'Silk Press & Wash-n-Go Freedom',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const generateWhatsAppMessage = () => {
    const text = `Hi Clint! I'd like to book a consultation and claim the $50 Discount for the first 100 clients.
Name: ${formData.name || 'Client'}
Phone: ${formData.phone || 'Not provided'}
Hair Texture: ${formData.hairType}
Goal: ${formData.goal}
Notes: ${formData.message || 'Looking forward to speaking with you!'}`;
    return encodeURIComponent(text);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
    setSubmitted(true);
  };

  return (
    <EditableSection
      id="booking"
      sectionKey="booking"
      title="Booking & Consultation Section"
      defaultBg="#faf9f6"
      defaultTextColor="#1c1917"
      defaultPadding="py-16 sm:py-20"
      className="border-t border-stone-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-300">
            {bookingCfg.promoBadge || '🎉 $50 Discount for First 100 Clients'}
          </span>
          <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#cda24f]">
            <EditableText
              path="bookingConfig.kicker"
              defaultValue={bookingCfg.kicker || "Your next step to Beautiful, Healthy Hair"}
            />
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1c1917]">
            <EditableText
              path="bookingConfig.title"
              defaultValue={bookingCfg.title || "Book Your Consultation"}
            />
          </h2>

          <p className="text-stone-600 text-base">
            <EditableText
              path="bookingConfig.subtitle"
              defaultValue={bookingCfg.subtitle || "Send your details directly to Clint McPherson on WhatsApp to schedule your appointment."}
              multiline={true}
            />
          </p>
        </div>

        {/* 2-Column Booking Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Direct Contact */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                <EditableText
                  path="bookingConfig.specialistTitle"
                  defaultValue={bookingCfg.specialistTitle || "Clint McPherson"}
                />
              </h3>
              <p className="text-xs text-[#cda24f] font-semibold uppercase tracking-wider mt-0.5">
                <EditableText
                  path="bookingConfig.specialistSub"
                  defaultValue={bookingCfg.specialistSub || "Master Healthy Hair Specialist • 20+ Years"}
                />
              </p>
            </div>

            <div className="space-y-4 text-sm text-stone-700">
              <a
                href={isEditMode ? undefined : `tel:${cfg.phoneRaw || '+12025671190'}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#faf9f6] border border-stone-200 hover:border-[#cda24f]/50 transition-colors"
              >
                <PhoneCall className="w-5 h-5 text-[#cda24f] shrink-0" />
                <div>
                  <span className="text-xs text-stone-500 block">Call Directly</span>
                  <span className="font-bold text-stone-900">{cfg.phone || '(202) 567-1190'}</span>
                </div>
              </a>

              <a
                href={isEditMode ? undefined : `https://wa.me/${cfg.whatsappNumber || '12025671190'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#faf9f6] border border-stone-200 hover:border-emerald-400 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-xs text-stone-500 block">WhatsApp</span>
                  <span className="font-bold text-stone-900">{cfg.phone || '(202) 567-1190'}</span>
                </div>
              </a>

              <a
                href={isEditMode ? undefined : `mailto:${cfg.email || 'clintportfolio@yahoo.com'}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#faf9f6] border border-stone-200 hover:border-[#cda24f]/50 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#cda24f] shrink-0" />
                <div>
                  <span className="text-xs text-stone-500 block">Email</span>
                  <span className="font-bold text-stone-900">{cfg.email || 'clintportfolio@yahoo.com'}</span>
                </div>
              </a>
            </div>

            {onOpenCard && (
              <button
                type="button"
                onClick={onOpenCard}
                className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-black text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-[#cda24f]" />
                <span>{bookingCfg.digitalCardBtn || 'Save Digital Business Card'}</span>
              </button>
            )}
          </div>

          {/* Right Column: Clean WhatsApp Booking Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Opening WhatsApp...
                </h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto">
                  Your booking details have been prepared for WhatsApp. Send the message to connect directly with Clint.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold text-stone-800 hover:bg-stone-100 cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-[#faf9f6] text-stone-900 text-sm focus:outline-none focus:border-[#cda24f]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(202) 555-0199"
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-[#faf9f6] text-stone-900 text-sm focus:outline-none focus:border-[#cda24f]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                      Hair Texture
                    </label>
                    <select
                      value={formData.hairType}
                      onChange={(e) => setFormData({ ...formData, hairType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-[#faf9f6] text-stone-900 text-sm focus:outline-none focus:border-[#cda24f]"
                    >
                      {hairTypeOptions.map((opt, idx) => (
                        <option key={idx} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                      Primary Goal
                    </label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-[#faf9f6] text-stone-900 text-sm focus:outline-none focus:border-[#cda24f]"
                    >
                      {goalOptions.map((opt, idx) => (
                        <option key={idx} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5">
                    Preferred Day / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your preferred day or any questions..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-[#faf9f6] text-stone-900 text-sm focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{bookingCfg.submitBtn || 'Book via WhatsApp'}</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </EditableSection>
  );
}
