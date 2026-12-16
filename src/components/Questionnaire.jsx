import React, { useState } from 'react';
import {
  ClipboardList,
  CheckCircle2,
  MessageCircle,
  Phone
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText, EditableSection } from './EditableComponents';

export default function Questionnaire() {
  const { content } = useContent();
  const cfg = content.siteConfig || {};
  const qCfg = content.questionnaireConfig || {};

  const [struggles, setStruggles] = useState([]);
  const [customStruggle, setCustomStruggle] = useState('');
  const [services, setServices] = useState([]);
  const [customService, setCustomService] = useState('');
  const [lifestyleVision, setLifestyleVision] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const struggleOptions = qCfg.struggleOptions || [
    'Silk press reverts from humidity or summer heat',
    'Not wanting to workout / sweat because of reverting hair',
    'Painful, exhausting wash days & detangling tears (you or kids)',
    'Wash-n-Go confirms extreme shrinkage ("Shrinkage is real")',
    'Dryness, breakage, hair never seems to grow past shoulders',
    'Defaulting to tight braids or wigs that tear up hairline',
    'Menopause hot flashes & heat sensitivity'
  ];

  const serviceOptions = qCfg.serviceOptions || [
    'Silk Press / Thermal Flat Ironing',
    'Wash-n-Go with heavy creams & gels',
    'Box Braids / Knotless / Protective Styles',
    'Wigs / Weaves / Lace Fronts',
    'Relaxers / Texturizers / Perms',
    'Coloring / Highlights / Bleach',
    'Strict DIY Natural Hair Care'
  ];

  const toggleStruggle = (item) => {
    setStruggles(prev =>
      prev.includes(item) ? prev.filter(s => s !== item) : [...prev, item]
    );
  };

  const toggleService = (item) => {
    setServices(prev =>
      prev.includes(item) ? prev.filter(s => s !== item) : [...prev, item]
    );
  };

  const generateWhatsAppMessage = () => {
    const strugglesText = struggles.length > 0 ? struggles.join(', ') : 'None selected';
    const servicesText = services.length > 0 ? services.join(', ') : 'None selected';

    return `Hello Clint! I completed your Hair Questionnaire on your website and would like to claim the $50 OFF discount for the first 100 clients:
*Name:* ${name || 'Prospective Client'}
*Phone:* ${phone || 'Not provided'}
*Email:* ${email || 'Not provided'}
*Location:* ${city || 'Not specified'}
*Promo:* $50 OFF First 100 Customers Special

*1. My Hair Struggles:*
${strugglesText}${customStruggle ? ` (Also: ${customStruggle})` : ''}

*2. Services I Currently Do:*
${servicesText}${customService ? ` (Also: ${customService})` : ''}

*3. My Perfect Hair Vision:*
${lifestyleVision || 'I would like to know if Clint\'s treatment can help me.'}`;
  };

  const handleSubmitWhatsApp = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(generateWhatsAppMessage());
    window.open(`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=${text}`, '_blank');
    setSubmitted(true);
  };

  return (
    <EditableSection
      id="questionnaire"
      sectionKey="questionnaire"
      title="Hair Questionnaire Section"
      defaultBg="#ffffff"
      defaultTextColor="#1c1917"
      defaultPadding="py-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#cda24f]/15 text-stone-900 text-xs font-bold uppercase tracking-wider border border-[#cda24f]/30">
              <ClipboardList className="w-3.5 h-3.5 text-[#cda24f]" />
              <EditableText
                path="questionnaireConfig.kicker"
                defaultValue={qCfg.kicker || "Quick Consultation Questionnaire"}
              />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-300">
              <EditableText
                path="questionnaireConfig.promoBadge"
                defaultValue={qCfg.promoBadge || "🎉 $50 OFF First 100 Customers Special"}
              />
            </div>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1c1917]">
            <EditableText
              path="questionnaireConfig.title"
              defaultValue={qCfg.title || "Tell Clint About Your Hair"}
            />
          </h2>

          <p className="text-stone-600 text-base max-w-2xl mx-auto">
            <EditableText
              path="questionnaireConfig.subtitle"
              defaultValue={qCfg.subtitle || "Answer these 3 quick questions so Master Specialist Clint McPherson can understand your struggles, current routine, and hair lifestyle goals — and claim your $50 OFF discount."}
              multiline={true}
            />
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#faf9f6] border border-emerald-300 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              {qCfg.thankYouTitle || 'Thank You! Your Answers Are Ready'}
            </h3>

            <p className="text-stone-600 max-w-lg mx-auto text-sm sm:text-base">
              {qCfg.thankYouSubtitle || 'Clint looks forward to connecting with you. If your WhatsApp did not open automatically, click the button below to send your responses directly.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <a
                href={`https://wa.me/${cfg.whatsappNumber || '12025671190'}?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm rounded-xl shadow-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Open in WhatsApp Now
              </a>

              <a
                href={`tel:${cfg.phoneRaw || '+12025671190'}`}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#1c1917] hover:bg-stone-800 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#cda24f]" />
                Call Clint: {cfg.phone || '(202) 567-1190'}
              </a>
            </div>

            <button
              onClick={() => setSubmitted(false)}
              className="text-xs text-stone-500 hover:text-stone-800 underline pt-4 cursor-pointer"
            >
              Edit your answers
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitWhatsApp} className="bg-[#faf9f6] border border-stone-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-10">

            {/* Question 1: What are your Hair struggles? */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#cda24f] text-stone-950 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  <EditableText
                    path="questionnaireConfig.q1Title"
                    defaultValue={qCfg.q1Title || "What are your Hair struggles?"}
                  />
                </h3>
              </div>
              <p className="text-xs text-stone-500 ml-10">
                <EditableText
                  path="questionnaireConfig.q1Subtitle"
                  defaultValue={qCfg.q1Subtitle || "Select all that apply to you:"}
                />
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 ml-0 sm:ml-10">
                {struggleOptions.map((opt, i) => {
                  const isChecked = struggles.includes(opt);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleStruggle(opt)}
                      className={`p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-all flex items-start gap-3 select-none ${isChecked
                        ? 'bg-amber-50/80 border-[#cda24f] text-amber-950 font-medium shadow-2xs'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => { }}
                        className="mt-0.5 accent-[#cda24f] shrink-0"
                      />
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              <div className="ml-0 sm:ml-10">
                <input
                  type="text"
                  placeholder={qCfg.q1OtherPlaceholder || "Other struggles (optional)..."}
                  value={customStruggle}
                  onChange={(e) => setCustomStruggle(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#cda24f]"
                />
              </div>
            </div>

            {/* Question 2: What services do you currently and consistently do to your Hair? */}
            <div className="space-y-4 pt-6 border-t border-stone-200/80">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#cda24f] text-stone-950 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  <EditableText
                    path="questionnaireConfig.q2Title"
                    defaultValue={qCfg.q2Title || "What services do you currently and consistently do to your Hair?"}
                  />
                </h3>
              </div>
              <p className="text-xs text-stone-500 ml-10">
                <EditableText
                  path="questionnaireConfig.q2Subtitle"
                  defaultValue={qCfg.q2Subtitle || "Select your regular maintenance styles:"}
                />
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 ml-0 sm:ml-10">
                {serviceOptions.map((opt, i) => {
                  const isChecked = services.includes(opt);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleService(opt)}
                      className={`p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-all flex items-start gap-3 select-none ${isChecked
                        ? 'bg-amber-50/80 border-[#cda24f] text-amber-900 font-medium shadow-2xs'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => { }}
                        className="mt-0.5 accent-[#cda24f] shrink-0"
                      />
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              <div className="ml-0 sm:ml-10">
                <input
                  type="text"
                  placeholder={qCfg.q2OtherPlaceholder || "Other services you currently do..."}
                  value={customService}
                  onChange={(e) => setCustomService(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#cda24f]"
                />
              </div>
            </div>

            {/* Question 3: If you had to fit your Perfect Hair into your lifestyle... */}
            <div className="space-y-4 pt-6 border-t border-stone-200/80">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#cda24f] text-stone-950 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  <EditableText
                    path="questionnaireConfig.q3Title"
                    defaultValue={qCfg.q3Title || "If you had to fit your Perfect Hair into your lifestyle, what would that be and look like?"}
                  />
                </h3>
              </div>
              <p className="text-xs text-stone-500 ml-10">
                <EditableText
                  path="questionnaireConfig.q3Subtitle"
                  defaultValue={qCfg.q3Subtitle || "PS: You can describe your dream everyday styling freedom, gym workouts, or hair goals:"}
                />
              </p>

              <div className="ml-0 sm:ml-10">
                <textarea
                  rows="3"
                  placeholder={qCfg.q3Placeholder || "e.g., I want to exercise 4 days a week, wash my hair in 30 minutes without crying or heavy creams, and rock defined curls or silky straight styles without summer frizz..."}
                  value={lifestyleVision}
                  onChange={(e) => setLifestyleVision(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-white border border-stone-200 rounded-xl p-4 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#cda24f] leading-relaxed"
                />
              </div>
            </div>

            {/* Contact Details Capture */}
            <div className="space-y-4 pt-6 border-t border-stone-200/80">
              <h4 className="font-serif text-lg font-bold text-stone-900">
                {qCfg.contactHeading || 'Where should Clint reply to you?'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Johnson"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(202) 555-0199"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="maya@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">City / State (DMV or Traveling?)</label>
                  <input
                    type="text"
                    placeholder="e.g. Washington, DC / New York"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-sm bg-white border border-stone-200 rounded-xl px-4 py-2.5 text-stone-800 focus:outline-none focus:border-[#cda24f]"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <EditableText
                  path="questionnaireConfig.submitBtn"
                  defaultValue={qCfg.submitBtn || "Submit Questionnaire via WhatsApp"}
                />
              </button>
            </div>

          </form>
        )}

      </div>
    </EditableSection>
  );
}
