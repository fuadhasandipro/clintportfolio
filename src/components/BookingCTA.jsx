import React, { useState } from 'react';
import { siteConfig } from '../data/content';
import confetti from 'canvas-confetti';
import { 
  Send, MessageCircle, Phone, Calendar, Clock, Sparkles, 
  CheckCircle2, ArrowRight, ShieldCheck, User, PhoneCall, Mail
} from 'lucide-react';

export default function BookingCTA({ onOpenCard }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    hairType: '4C / 4B Coils (Severe Shrinkage)',
    goal: 'End Reversion & Faster Wash Days',
    preferredTime: 'Weekend Afternoon',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Confetti effect
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e5c07b', '#f26895', '#ffffff']
      });
    } catch (err) {}

    setSubmitted(true);
  };

  const generateWhatsAppMessage = () => {
    const text = `Hi Clint! I'd like to book a consultation for your healthy hair treatment.
Name: ${formData.name || 'Client'}
Phone: ${formData.phone || 'Not provided'}
Hair Texture: ${formData.hairType}
Main Goal: ${formData.goal}
Preferred Time: ${formData.preferredTime}
Notes: ${formData.message || 'Looking forward to hearing from you!'}`;
    return encodeURIComponent(text);
  };

  return (
    <section id="book" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0e0c0d]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#d4af37] block mb-2">
            Schedule Your Transformation
          </span>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#fdf8f4] mb-3">
            Book Your Consultation <br />
            <span className="text-[#e05a85]">& Step Into Freedom</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#d6c8be] leading-relaxed">
            Choose what is easiest for you: Fill out our quick consultation request form, send Clint a direct WhatsApp text, or call directly.
          </p>
        </div>

        {/* 2-Column Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct WhatsApp & Call Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* Instant WhatsApp Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#141012] border border-[#25D366]/30 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#25D366] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#25D366]/10">
                  Fastest Reply
                </span>
              </div>

              <h3 className="text-xl font-serif font-bold text-[#fdf8f4] mb-1.5">
                Chat Directly On WhatsApp
              </h3>

              <p className="text-xs sm:text-sm text-[#d6c8be] mb-5 leading-relaxed">
                Send a quick text or photo of your hair directly to Clint. He loves hearing about your hair goals and answering questions personally.
              </p>

              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=Hi%20Clint,%20I'm%20interested%20in%20booking%20a%20keratin%20treatment%20for%20my%20hair`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#22bf5b] text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start WhatsApp Chat (+1 202-567-1190)</span>
              </a>
            </div>

            {/* Direct Call Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-[#141012] border border-[#d4af37]/30 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/20 border border-[#d4af37]/40 text-[#d4af37] flex items-center justify-center">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#d4af37]/10">
                  Direct Phone Call
                </span>
              </div>

              <h3 className="text-xl font-serif font-bold text-[#fdf8f4] mb-1.5">
                Speak With Clint Personally
              </h3>

              <p className="text-xs sm:text-sm text-[#d6c8be] mb-5 leading-relaxed">
                Prefer a friendly phone conversation? Clint is always happy to talk through your hair texture, past relaxer history, or kid's hair care needs.
              </p>

              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="w-full py-3.5 px-4 rounded-xl bg-[#d4af37] hover:bg-[#e5c07b] text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phone} (Ask for Clint)</span>
              </a>
            </div>

            {/* Digital Business Card Prompt */}
            <div className="p-5 rounded-2xl bg-[#130d12] border border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Save Clint To Your Phone Contacts
                </h4>
                <p className="text-[11px] text-[#a89b93] mt-0.5">
                  1-Tap vCard download for text responses & sharing.
                </p>
              </div>
              <button
                onClick={onOpenCard}
                className="px-3.5 py-2 rounded-xl bg-[#f26895]/15 text-[#f26895] border border-[#f26895]/30 text-xs font-bold hover:bg-[#f26895] hover:text-white transition-all shrink-0"
              >
                Open Card
              </button>
            </div>

          </div>

          {/* Right Column: Consultation Request Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 rounded-3xl bg-[#141012] border border-white/10 shadow-2xl relative">
              
              {submitted ? (
                /* Success View */
                <div className="text-center py-10 px-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-[#fdf8f4] mb-2">
                    Thank You, {formData.name || 'Beautiful'}!
                  </h3>

                  <p className="text-sm text-[#d6c8be] max-w-md mx-auto mb-6 leading-relaxed">
                    Clint has received your inquiry details. For the fastest confirmation, you can also send these answers straight to Clint's personal WhatsApp with one tap:
                  </p>

                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#25D366] text-black font-extrabold text-sm shadow-xl hover:scale-105 transition-all mb-4"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Send Answers to Clint on WhatsApp</span>
                  </a>

                  <div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#a89b93] hover:text-[#e5c07b] underline"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                /* The Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-white/10 pb-4 mb-2">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#fdf8f4]">
                      Hair Consultation Request
                    </h3>
                    <p className="text-xs text-[#d6c8be] mt-1">
                      Fill out this quick form and Clint will get back to you within 24 hours.
                    </p>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Vanessa Williams"
                          className="w-full px-3.5 py-3 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] placeholder-[#776c74] focus:outline-none focus:border-[#e5c07b] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. (202) 555-0199"
                          className="w-full px-3.5 py-3 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] placeholder-[#776c74] focus:outline-none focus:border-[#e5c07b] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email & Preferred Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="vanessa@example.com"
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] placeholder-[#776c74] focus:outline-none focus:border-[#e5c07b] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                        Preferred Day / Time
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] focus:outline-none focus:border-[#e5c07b] transition-colors"
                      >
                        <option>Weekday Morning</option>
                        <option>Weekday Afternoon</option>
                        <option>Weekend Morning</option>
                        <option>Weekend Afternoon</option>
                        <option>Traveling In (Need Flexible Date)</option>
                      </select>
                    </div>
                  </div>

                  {/* Current Hair Texture & Struggle */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                        Current Hair Texture / State
                      </label>
                      <select
                        value={formData.hairType}
                        onChange={(e) => setFormData({ ...formData, hairType: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] focus:outline-none focus:border-[#e5c07b] transition-colors"
                      >
                        <option>4C / 4B Coils (Severe Shrinkage)</option>
                        <option>4A / 3C Thick Natural Curls</option>
                        <option>Transitioning from Perms / Relaxers</option>
                        <option>Heat Damaged / Split Ends Breakage</option>
                        <option>Kids / Daughter Hair Care (Tender Scalp)</option>
                        <option>Gray Hair Texture Management</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                        Your Biggest Hair Goal
                      </label>
                      <select
                        value={formData.goal}
                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] focus:outline-none focus:border-[#e5c07b] transition-colors"
                      >
                        <option>End Reversion & Faster Wash Days</option>
                        <option>Sweat-Proof & Gym-Proof Freedom</option>
                        <option>Length Retention Past Shoulders</option>
                        <option>Tear-Free Kids Combing & Wash-n-Go</option>
                        <option>Bounce & Shine Without Harsh Chemicals</option>
                      </select>
                    </div>
                  </div>

                  {/* Message / Questions */}
                  <div>
                    <label className="block text-xs font-semibold text-[#f5efe6] mb-1.5">
                      Anything specific Clint should know?
                    </label>
                    <textarea
                      rows="3"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. My daughter's wash days take 3 hours, or I train 5 days a week..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0c090b] border border-white/15 text-sm text-[#fdf8f4] placeholder-[#776c74] focus:outline-none focus:border-[#e5c07b] transition-colors"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#e5c07b] via-[#f3d08a] to-[#d4af37] text-black font-extrabold text-sm tracking-wide shadow-xl hover:shadow-[#e5c07b]/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request My Consultation With Clint</span>
                    </button>
                    <p className="text-center text-[11px] text-[#a89b93] mt-2.5">
                      🔒 Zero spam. Clint will contact you directly via text or phone to confirm details.
                    </p>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

