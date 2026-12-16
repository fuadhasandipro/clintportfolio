import React, { useRef } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Download,
  Upload,
  RotateCcw,
  Plus,
  RefreshCw,
} from 'lucide-react';
import MediaField from '../MediaField';
import {
  PanelCard,
  TextField,
  TextAreaField,
  ItemToolbar,
} from '../FieldPrimitives';

function moveItem(arr, from, to) {
  const next = [...arr];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function OverviewSection({
  draft,
  setDraft,
  contentSource,
  telegramStatus,
  loadingTelegram,
  onRefreshTelegram,
  onResetAll,
}) {
  const importRef = useRef(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clintportfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === 'object') {
          setDraft(parsed);
        }
      } catch {
        alert('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const stats = [
    { label: 'Struggles', value: (draft.painPoints || []).length },
    { label: 'Pasted Testimonials', value: (draft.pastedTestimonials || []).length },
    { label: 'Expectations', value: (draft.treatmentExpectations || []).length },
    { label: 'Slider Testimonials', value: (draft.testimonials || []).length },
    { label: 'Slideshow Items', value: (draft.transformationSlides || []).length },
  ];

  return (
    <div className="space-y-4">
      {/* Quick Counts */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-white border border-[#c3c4c7] rounded p-3.5">
            <div className="text-2xl font-semibold text-[#1d2327]">{s.value}</div>
            <div className="text-xs text-[#646970] mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Cloud Storage Status */}
      <PanelCard
        title="Cloud Storage"
        description="Uploaded images, videos, audio files, and published site content are automatically stored in the cloud."
        actions={
          <button
            type="button"
            onClick={onRefreshTelegram}
            disabled={loadingTelegram}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#1d2327] bg-white hover:bg-[#f0f0f1] border border-[#8c8f94] rounded cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingTelegram ? 'animate-spin' : ''}`} />
            <span>Check Status</span>
          </button>
        }
      >
        {telegramStatus?.connected ? (
          <div className="flex items-start gap-2.5 p-3 bg-[#edfaef] border border-[#b8e6bf] rounded text-xs text-[#1d2327]">
            <CheckCircle2 className="w-4 h-4 text-[#007017] shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div className="font-semibold text-[#007017]">Cloud Storage Connected</div>
              <div className="text-[#50575e]">
                Active content source:{' '}
                <span className="font-mono">
                  {contentSource === 'telegram' ? 'cloud' : contentSource}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-2.5 p-3 bg-[#fcf9e8] border border-[#dba617] rounded text-xs text-[#1d2327]">
            <AlertCircle className="w-4 h-4 text-[#996800] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold">Cloud storage not connected</div>
              <p className="text-[#50575e] mt-0.5">
                {telegramStatus?.error || 'Cloud storage environment variables are not configured yet.'}
              </p>
            </div>
          </div>
        )}
      </PanelCard>

      {/* Backup & Reset */}
      <PanelCard
        title="Backup & Reset"
        description="Export a JSON copy of all site content, import a backup, or restore original factory defaults."
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-[#f0f0f1] text-[#1d2327] border border-[#8c8f94] rounded cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON Backup</span>
          </button>

          <input
            ref={importRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-[#f0f0f1] text-[#1d2327] border border-[#8c8f94] rounded cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-[#fcf0f1] text-[#b32d2e] border border-[#b32d2e] rounded cursor-pointer ml-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All to Defaults</span>
          </button>
        </div>
      </PanelCard>
    </div>
  );
}

export function SiteBrandSection({ draft, updateField }) {
  const cfg = draft.siteConfig || {};
  const set = (key, val) => updateField(`siteConfig.${key}`, val);

  return (
    <div className="space-y-4">
      <PanelCard title="Business & Specialist Info">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Business Name" value={cfg.businessName} onChange={(v) => set('businessName', v)} />
          <TextField label="Founder / Specialist Name" value={cfg.founderName} onChange={(v) => set('founderName', v)} />
          <TextField label="Founder Title" value={cfg.founderTitle} onChange={(v) => set('founderTitle', v)} />
          <TextField label="Years of Experience" value={cfg.experienceYears} onChange={(v) => set('experienceYears', v)} />
          <TextField label="Location" value={cfg.location} onChange={(v) => set('location', v)} />
          <TextField label="Service Area Note" value={cfg.serviceNote} onChange={(v) => set('serviceNote', v)} />
        </div>
      </PanelCard>

      <PanelCard title="Contact & Social Links">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Display Phone" value={cfg.phone} onChange={(v) => set('phone', v)} />
          <TextField label="Raw Phone (tel: link)" value={cfg.phoneRaw} onChange={(v) => set('phoneRaw', v)} helpText="Include country code, e.g. +12025671190" />
          <TextField label="WhatsApp Number (digits only)" value={cfg.whatsappNumber} onChange={(v) => set('whatsappNumber', v)} helpText="No + or spaces, e.g. 12025671190" />
          <TextField label="Email Address" value={cfg.email} onChange={(v) => set('email', v)} />
          <TextField label="Instagram URL" value={cfg.instagram} onChange={(v) => set('instagram', v)} />
          <TextField label="Instagram Handle" value={cfg.instagramHandle} onChange={(v) => set('instagramHandle', v)} />
          <TextField label="TikTok URL" value={cfg.tiktok} onChange={(v) => set('tiktok', v)} />
          <TextField label="TikTok Handle" value={cfg.tiktokHandle} onChange={(v) => set('tiktokHandle', v)} />
        </div>
      </PanelCard>

      <PanelCard title="Logos, Favicon & Voiceover Audio">
        <MediaField
          label="Header Logo (Transparent / Dark Text)"
          value={cfg.logoTransparent}
          onChange={(v) => set('logoTransparent', v)}
          mediaType="image"
        />
        <MediaField
          label="Footer & Digital Card Logo (Light Text)"
          value={cfg.logoLight}
          onChange={(v) => set('logoLight', v)}
          mediaType="image"
        />
        <MediaField
          label="Browser Tab Favicon"
          value={cfg.favicon}
          onChange={(v) => set('favicon', v)}
          mediaType="image"
        />
        <div className="pt-2 border-t border-[#dcdcde] space-y-4">
          <MediaField
            label="Background Voiceover Audio (MP3)"
            value={cfg.voiceoverAudio}
            onChange={(v) => set('voiceoverAudio', v)}
            mediaType="audio"
          />
          <TextField
            label="Floating Audio Button Label"
            value={cfg.voiceoverLabel}
            onChange={(v) => set('voiceoverLabel', v)}
          />
        </div>
      </PanelCard>

      <PanelCard title="SEO & Browser Tab">
        <TextField label="Page Title" value={cfg.seoTitle} onChange={(v) => set('seoTitle', v)} />
        <TextAreaField label="Meta Description" value={cfg.seoDescription} onChange={(v) => set('seoDescription', v)} rows={3} />
      </PanelCard>
    </div>
  );
}

export function HeaderNavSection({ draft, updateField }) {
  const hdr = draft.headerConfig || {};
  const set = (key, val) => updateField(`headerConfig.${key}`, val);
  const links = hdr.navLinks || [];

  const updateLink = (idx, key, val) => {
    const next = links.map((l, i) => (i === idx ? { ...l, [key]: val } : l));
    set('navLinks', next);
  };

  return (
    <div className="space-y-4">
      <PanelCard title="Top Announcement Bar & Header Buttons">
        <TextField label="Announcement Text" value={hdr.announcement} onChange={(v) => set('announcement', v)} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Promo Badge (Desktop)" value={hdr.promoBadgeDesktop} onChange={(v) => set('promoBadgeDesktop', v)} />
          <TextField label="Promo Badge (Mobile)" value={hdr.promoBadgeMobile} onChange={(v) => set('promoBadgeMobile', v)} />
          <TextField label="WhatsApp Button Text" value={hdr.whatsappText} onChange={(v) => set('whatsappText', v)} />
          <TextField label="Digital Card Button Text" value={hdr.digitalCardBtn} onChange={(v) => set('digitalCardBtn', v)} />
          <TextField label="Primary CTA Button" value={hdr.ctaBtn} onChange={(v) => set('ctaBtn', v)} />
          <TextField label="Mobile Menu Slideshow Button" value={hdr.mobileSlideshowBtn} onChange={(v) => set('mobileSlideshowBtn', v)} />
        </div>
        <TextField
          label="Top Bar WhatsApp Prefilled Message"
          value={hdr.whatsappPrefill}
          onChange={(v) => set('whatsappPrefill', v)}
        />
      </PanelCard>

      <PanelCard
        title="Navigation Menu Links"
        actions={
          <button
            type="button"
            onClick={() => set('navLinks', [...links, { name: 'New Link', href: '#' }])}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Link</span>
          </button>
        }
      >
        <div className="space-y-3">
          {links.map((link, idx) => (
            <div key={idx} className="p-3 bg-[#f6f7f7] border border-[#dcdcde] rounded">
              <ItemToolbar
                index={idx}
                total={links.length}
                title={`Link #${idx + 1}`}
                onMoveUp={() => set('navLinks', moveItem(links, idx, idx - 1))}
                onMoveDown={() => set('navLinks', moveItem(links, idx, idx + 1))}
                onRemove={() => set('navLinks', links.filter((_, i) => i !== idx))}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField label="Label" value={link.name} onChange={(v) => updateLink(idx, 'name', v)} />
                <TextField label="Target (#section or URL)" value={link.href} onChange={(v) => updateLink(idx, 'href', v)} />
              </div>
            </div>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}

export function HeroSection({ draft, updateField }) {
  const cfg = draft.siteConfig || {};
  const set = (key, val) => updateField(`siteConfig.${key}`, val);

  return (
    <div className="space-y-4">
      <PanelCard title="Hero Headlines">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Top Pill Kicker" value={cfg.taglineKicker} onChange={(v) => set('taglineKicker', v)} />
          <TextField label="Sub-Kicker" value={cfg.taglineSubKicker} onChange={(v) => set('taglineSubKicker', v)} />
          <TextField label="Bold Highlight Line" value={cfg.taglineBold} onChange={(v) => set('taglineBold', v)} />
          <TextField label="Connector (&)" value={cfg.taglineConnector} onChange={(v) => set('taglineConnector', v)} />
          <TextField label="Focus Line 1" value={cfg.taglineFocus1} onChange={(v) => set('taglineFocus1', v)} />
          <TextField label="Focus Line 2" value={cfg.taglineFocus2} onChange={(v) => set('taglineFocus2', v)} />
        </div>
        <TextField label="Closing Line" value={cfg.taglineClosing} onChange={(v) => set('taglineClosing', v)} />
      </PanelCard>

      <PanelCard title="Formulation Card">
        <TextAreaField
          label="Powered By Text"
          value={cfg.poweredBy}
          onChange={(v) => set('poweredBy', v)}
          rows={3}
        />
        <MediaField
          label="Neem Oil / Formulation Image"
          value={cfg.neemOilImage}
          onChange={(v) => set('neemOilImage', v)}
          mediaType="image"
        />
      </PanelCard>

      <PanelCard title="Hero Promotional Video">
        <MediaField
          label="Horizontal Promo Video (MP4)"
          value={cfg.promoVideo}
          onChange={(v) => set('promoVideo', v)}
          mediaType="video"
          helpText="Plays automatically muted in the Hero section (recommended under 4.5 MB for fast loading)."
        />
      </PanelCard>
    </div>
  );
}

export function StrugglesSection({ draft, updateField }) {
  const cfg = draft.siteConfig || {};
  const items = draft.painPoints || [];

  const updateItem = (idx, key, val) => {
    const next = items.map((item, i) => (i === idx ? { ...item, [key]: val } : item));
    updateField('painPoints', next);
  };

  return (
    <div className="space-y-4">
      <PanelCard title="Section Heading">
        <TextField
          label="Struggles Title"
          value={cfg.painPointsTitle}
          onChange={(v) => updateField('siteConfig.painPointsTitle', v)}
        />
      </PanelCard>

      <PanelCard
        title="Struggle Cards"
        actions={
          <button
            type="button"
            onClick={() =>
              updateField('painPoints', [
                ...items,
                { number: String(items.length + 1), text: '' },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Struggle</span>
          </button>
        }
      >
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div key={idx} className="p-3 bg-[#f6f7f7] border border-[#dcdcde] rounded space-y-3">
              <ItemToolbar
                index={idx}
                total={items.length}
                title={`Struggle #${item.number || idx + 1}`}
                onMoveUp={() => updateField('painPoints', moveItem(items, idx, idx - 1))}
                onMoveDown={() => updateField('painPoints', moveItem(items, idx, idx + 1))}
                onRemove={() => updateField('painPoints', items.filter((_, i) => i !== idx))}
              />
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <TextField label="Number" value={item.number} onChange={(v) => updateItem(idx, 'number', v)} />
                <div className="sm:col-span-3">
                  <TextAreaField label="Description" value={item.text} onChange={(v) => updateItem(idx, 'text', v)} rows={2} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}

export function PromoVideoAdminSection({ draft, updateField }) {
  const cfg = draft.siteConfig || {};
  const promo = draft.promoVideoConfig || {};
  const set = (key, val) => updateField(`promoVideoConfig.${key}`, val);

  return (
    <PanelCard title="Texture Demonstration Video Section">
      <MediaField
        label="Vertical Texture Video (MP4)"
        value={cfg.page3Video}
        onChange={(v) => updateField('siteConfig.page3Video', v)}
        mediaType="video"
      />
      <TextField label="Promo Badge" value={promo.badge} onChange={(v) => set('badge', v)} />
      <TextField label="Heading" value={promo.heading} onChange={(v) => set('heading', v)} />
      <TextAreaField label="Description" value={promo.description} onChange={(v) => set('description', v)} rows={3} />
      <TextField label="Audio Hint Text" value={promo.audioHint} onChange={(v) => set('audioHint', v)} />
    </PanelCard>
  );
}

export function ContactIntervalAdminSection({ draft, updateField }) {
  const ci = draft.contactIntervalConfig || {};
  const set = (key, val) => updateField(`contactIntervalConfig.${key}`, val);

  return (
    <PanelCard
      title="Contact Interval Banner"
      description="Shown twice between page sections for quick calling, WhatsApp, and booking."
    >
      <TextField label="Promo Badge" value={ci.badge} onChange={(v) => set('badge', v)} />
      <TextField label="Banner Title" value={ci.title} onChange={(v) => set('title', v)} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="WhatsApp Button Text" value={ci.whatsappBtn} onChange={(v) => set('whatsappBtn', v)} />
        <TextField label="Book Button Text" value={ci.bookBtn} onChange={(v) => set('bookBtn', v)} />
      </div>
    </PanelCard>
  );
}
