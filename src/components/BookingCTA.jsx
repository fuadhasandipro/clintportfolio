import React, { useState } from 'react';
import { siteConfig } from '../data/content';
import {
  MessageCircle, Sparkles,
  CheckCircle2, PhoneCall, Mail, CreditCard
} from 'lucide-react';

export default function BookingCTA({ onOpenCard }) {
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
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${generateWhatsAppMessage()}`;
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
    <section id="booking" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-stone-200 text-[#1c1917]">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cda24f]/15 text-stone-900 text-xs font-bold uppercase tracking-wider border border-[#cda24f]/30">
              <Sparkles className="w-3.5 h-3.5 text-[#cda24f]" />
              Connect With Clint
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-300">
              🎁 $50 OFF First 100 Clients
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1c1917]">
            Schedule Your Consultation
          </h2>

          <p className="text-stone-600 text-base sm:text-lg">
            Have questions or ready to book? Clint McPherson personally consults with each client to ensure complete safety and results. <strong className="text-emerald-700 font-bold">Lock in $50 OFF when you schedule now.</strong>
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
                    Clint McPherson
                  </h3>
                  <p className="text-xs text-[#cda24f] font-semibold uppercase tracking-wider">
                    Master Healthy Hair Specialist • 20+ Years
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-[#cda24f] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Direct Phone / Call</p>
                    <a href={`tel:${siteConfig.phoneRaw}`} className="text-[#cda24f] hover:underline font-semibold">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">WhatsApp Chat</p>
                    <a
                      href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'd%20like%20to%20learn%20more%20about%20your%20Keratin%20Treatment`}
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
                    <a href={`mailto:${siteConfig.email}`} className="text-stone-700 hover:underline">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-stone-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">Digital Business Card</p>
                    <button
                      onClick={onOpenCard}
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
                Need a quick answer right now?
              </h4>
              <p className="text-xs text-stone-300">
                Text Clint directly on WhatsApp with photos or questions about your curl pattern.
              </p>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20a%20consultation`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Message Clint on WhatsApp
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
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open in WhatsApp
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-[#cda24f] font-semibold underline px-3 py-2"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    Request an Appointment Consultation
                  </h3>
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                    $50 OFF Applied
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Angela Davis"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(202) 555-0188"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="angela@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Current Hair Texture / Curl Type</label>
                  <select
                    value={formData.hairType}
                    onChange={(e) => setFormData({ ...formData, hairType: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  >
                    <option value="4C / 4B Coils (Severe Shrinkage)">4C / 4B Coils (Tight Curls & Shrinkage)</option>
                    <option value="4A Curls (Moderate Shrinkage)">4A Curls (Defined Coils)</option>
                    <option value="3B / 3C Curls (High Frizz in Humidity)">3B / 3C Curls (Frizz & Humidity Sensitive)</option>
                    <option value="Transitioning / Heat Damaged">Transitioning or Past Damage</option>
                    <option value="Kids Tender Scalp (Young Daughters)">Kids Tender Scalp (Young Daughters)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Primary Hair Goal</label>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  >
                    <option value="End Reversion & Faster Wash Days">Stop Reversion & 30-Minute Wash Days</option>
                    <option value="Sweat-Proof Workouts (Gym / Track / Fitness)">Workout Freedom (Gym / Sweat / Health)</option>
                    <option value="Elongate Natural Curl Pattern without Heavy Creams">Elongated Curls (Less Product, No Shrinkage)</option>
                    <option value="Longer Healthy Hair Growth Past Shoulders">Length Retention Past Shoulders</option>
                    <option value="Tear-Free Kid Wash Days">Tear-Free Kids Wash Days</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Additional Notes / Questions for Clint</label>
                  <textarea
                    rows="3"
                    placeholder="Tell Clint about any previous chemical treatments, hair goals, or preferred dates..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl p-3.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm sm:text-base rounded-xl flex items-center justify-center gap-2.5 shadow-md transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Send Consultation Request via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
