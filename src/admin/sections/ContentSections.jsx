import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import MediaField from '../MediaField';
import {
  PanelCard,
  TextField,
  TextAreaField,
  ColorField,
  ItemToolbar,
  StringListEditor,
} from '../FieldPrimitives';

function moveItem(arr, from, to) {
  const next = [...arr];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function PastedTestimonialsSection({ draft, updateField }) {
  const items = draft.pastedTestimonials || [];
  const updateItem = (idx, key, val) => {
    const next = items.map((item, i) => (i === idx ? { ...item, [key]: val } : item));
    updateField('pastedTestimonials', next);
  };

  return (
    <PanelCard
      title="Pasted Testimonials"
      description="Standalone testimonial cards displayed before Treatment Expectations."
      actions={
        <button
          type="button"
          onClick={() =>
            updateField('pastedTestimonials', [
              ...items,
              { id: `pasted-${Date.now()}`, title: '', name: '', image: '', quote: '' },
            ])
          }
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Card</span>
        </button>
      }
    >
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={item.id || idx} className="p-4 bg-[#f6f7f7] border border-[#dcdcde] rounded space-y-3">
            <ItemToolbar
              index={idx}
              total={items.length}
              title={item.title || item.name || `Testimonial Card #${idx + 1}`}
              onMoveUp={() => updateField('pastedTestimonials', moveItem(items, idx, idx - 1))}
              onMoveDown={() => updateField('pastedTestimonials', moveItem(items, idx, idx + 1))}
              onRemove={() => updateField('pastedTestimonials', items.filter((_, i) => i !== idx))}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField label="Title (Optional)" value={item.title} onChange={(v) => updateItem(idx, 'title', v)} />
              <TextField label="Client Name (Optional)" value={item.name} onChange={(v) => updateItem(idx, 'name', v)} />
            </div>
            <TextAreaField label="Quote" value={item.quote} onChange={(v) => updateItem(idx, 'quote', v)} rows={4} />
            <MediaField
              label="Client Photo (Optional)"
              value={item.image}
              onChange={(v) => updateItem(idx, 'image', v)}
              mediaType="image"
            />
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

export function ExpectationsSection({ draft, updateField }) {
  const cfg = draft.siteConfig || {};
  const items = draft.treatmentExpectations || [];

  const updateItem = (idx, key, val) => {
    const next = items.map((item, i) => (i === idx ? { ...item, [key]: val } : item));
    updateField('treatmentExpectations', next);
  };

  return (
    <div className="space-y-4">
      <PanelCard title="Section Heading">
        <TextField
          label="Expectations Heading"
          value={cfg.expectationsTitle}
          onChange={(v) => updateField('siteConfig.expectationsTitle', v)}
        />
      </PanelCard>

      <PanelCard
        title="Treatment Expectations List"
        actions={
          <button
            type="button"
            onClick={() =>
              updateField('treatmentExpectations', [
                ...items,
                { number: String(items.length + 1), title: '', description: '', quote: '', image: '', attachedQuote: '' },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Expectation</span>
          </button>
        }
      >
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="p-4 bg-[#f6f7f7] border border-[#dcdcde] rounded space-y-3">
              <ItemToolbar
                index={idx}
                total={items.length}
                title={`#${item.number || idx + 1} ${item.title ? `— ${item.title}` : ''}`}
                onMoveUp={() => updateField('treatmentExpectations', moveItem(items, idx, idx - 1))}
                onMoveDown={() => updateField('treatmentExpectations', moveItem(items, idx, idx + 1))}
                onRemove={() => updateField('treatmentExpectations', items.filter((_, i) => i !== idx))}
              />
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <TextField label="Number" value={item.number} onChange={(v) => updateItem(idx, 'number', v)} />
                <div className="sm:col-span-3">
                  <TextField label="Title (Optional)" value={item.title} onChange={(v) => updateItem(idx, 'title', v)} />
                </div>
              </div>
              <TextAreaField label="Description" value={item.description} onChange={(v) => updateItem(idx, 'description', v)} rows={3} />
              <TextField label="Highlight Quote (Optional)" value={item.quote} onChange={(v) => updateItem(idx, 'quote', v)} />
              <MediaField
                label="Attached Photo (Optional)"
                value={item.image}
                onChange={(v) => updateItem(idx, 'image', v)}
                mediaType="image"
              />
              <TextAreaField
                label="Attached Client Testimonial Quote (Optional)"
                value={item.attachedQuote}
                onChange={(v) => updateItem(idx, 'attachedQuote', v)}
                rows={3}
              />
            </div>
          ))}
        </div>
      </PanelCard>
    </div>
  );
}

export function FeaturedOneYearAdminSection({ draft, updateField }) {
  const item = draft.featuredOneYearTestimonial || {};
  const set = (key, val) => updateField(`featuredOneYearTestimonial.${key}`, val);

  return (
    <PanelCard
      title="Featured 1-Year Transformation"
      description="Leave quote empty to hide this section."
    >
      <MediaField
        label="Transformation Photo"
        value={item.image}
        onChange={(v) => set('image', v)}
        mediaType="image"
      />
      <TextAreaField label="Client Quote" value={item.quote} onChange={(v) => set('quote', v)} rows={5} />
    </PanelCard>
  );
}

export function TestimonialsSliderSection({ draft, updateField }) {
  const cfg = draft.siteConfig || {};
  const items = draft.testimonials || [];

  const updateItem = (idx, patch) => {
    const next = items.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    updateField('testimonials', next);
  };

  const getMediaMode = (item) => {
    if (item.video) return 'video';
    if (Array.isArray(item.images) && item.images.length > 0) return 'gallery';
    if (item.image) return 'image';
    return 'none';
  };

  const switchMediaMode = (idx, mode) => {
    const item = items[idx];
    if (mode === 'none') {
      updateItem(idx, { image: '', images: [], video: '', poster: '' });
    } else if (mode === 'image') {
      updateItem(idx, { image: item.image || '', images: [], video: '', poster: '' });
    } else if (mode === 'gallery') {
      updateItem(idx, {
        image: '',
        images: item.images?.length ? item.images : [''],
        video: '',
        poster: '',
      });
    } else if (mode === 'video') {
      updateItem(idx, { image: '', images: [], video: item.video || '', poster: item.poster || '' });
    }
  };

  return (
    <div className="space-y-4">
      <PanelCard title="Testimonials Slider Headings">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Section Title"
            value={cfg.testimonialsHeading}
            onChange={(v) => updateField('siteConfig.testimonialsHeading', v)}
          />
          <TextField
            label="Closing Quote"
            value={cfg.testimonialsClosingQuote}
            onChange={(v) => updateField('siteConfig.testimonialsClosingQuote', v)}
          />
        </div>
      </PanelCard>

      <PanelCard
        title="Slider Testimonials"
        actions={
          <button
            type="button"
            onClick={() =>
              updateField('testimonials', [
                ...items,
                { id: `testimonial-${Date.now()}`, title: '', quote: '' },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Testimonial</span>
          </button>
        }
      >
        <div className="space-y-4">
          {items.map((item, idx) => {
            const mode = getMediaMode(item);
            return (
              <div key={item.id || idx} className="p-4 bg-[#f6f7f7] border border-[#dcdcde] rounded space-y-3">
                <ItemToolbar
                  index={idx}
                  total={items.length}
                  title={`Slide #${idx + 1} ${item.title ? `— ${item.title}` : ''}`}
                  onMoveUp={() => updateField('testimonials', moveItem(items, idx, idx - 1))}
                  onMoveDown={() => updateField('testimonials', moveItem(items, idx, idx + 1))}
                  onRemove={() => updateField('testimonials', items.filter((_, i) => i !== idx))}
                />

                <TextField
                  label="Title / Client Name (Optional)"
                  value={item.title}
                  onChange={(v) => updateItem(idx, { title: v })}
                />
                <TextAreaField
                  label="Testimonial Quote"
                  value={item.quote}
                  onChange={(v) => updateItem(idx, { quote: v })}
                  rows={5}
                />

                <div className="space-y-2 pt-2 border-t border-[#dcdcde]">
                  <label className="block text-xs font-semibold text-[#1d2327]">Attached Media Type</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'none', label: 'Text Only' },
                      { id: 'image', label: 'Single Image' },
                      { id: 'gallery', label: 'Multi-Image Gallery' },
                      { id: 'video', label: 'Video + Poster' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => switchMediaMode(idx, opt.id)}
                        className={`px-2.5 py-1 text-xs rounded border cursor-pointer ${
                          mode === opt.id
                            ? 'bg-[#2271b1] text-white border-[#2271b1]'
                            : 'bg-white text-[#1d2327] border-[#8c8f94] hover:bg-[#f0f0f1]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {mode === 'image' && (
                  <MediaField
                    label="Photo"
                    value={item.image}
                    onChange={(v) => updateItem(idx, { image: v })}
                    mediaType="image"
                  />
                )}

                {mode === 'gallery' && (
                  <div className="space-y-3">
                    {(item.images || []).map((imgUrl, imgIdx) => (
                      <div key={imgIdx} className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#50575e]">Gallery Photo #{imgIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateItem(idx, {
                                images: (item.images || []).filter((_, i) => i !== imgIdx),
                              })
                            }
                            className="text-xs text-[#b32d2e] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Remove photo
                          </button>
                        </div>
                        <MediaField
                          value={imgUrl}
                          onChange={(v) => {
                            const nextImgs = [...(item.images || [])];
                            nextImgs[imgIdx] = v;
                            updateItem(idx, { images: nextImgs });
                          }}
                          mediaType="image"
                          allowClear={false}
                        />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => updateItem(idx, { images: [...(item.images || []), ''] })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] bg-white border border-[#2271b1] rounded cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Gallery Photo
                    </button>
                  </div>
                )}

                {mode === 'video' && (
                  <div className="space-y-3">
                    <MediaField
                      label="Video File (MP4)"
                      value={item.video}
                      onChange={(v) => updateItem(idx, { video: v })}
                      mediaType="video"
                    />
                    <MediaField
                      label="Video Poster Thumbnail (Optional)"
                      value={item.poster}
                      onChange={(v) => updateItem(idx, { poster: v })}
                      mediaType="image"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </PanelCard>
    </div>
  );
}

export function SlideshowSection({ draft, updateField }) {
  const slides = draft.transformationSlides || [];

  const updateSlide = (idx, patch) => {
    const next = slides.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    updateField('transformationSlides', next);
  };

  return (
    <PanelCard
      title="Transformations Slideshow"
      description="Single photo slides or 2-3 photo comparison galleries."
      actions={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              updateField('transformationSlides', [
                ...slides,
                { id: `slide-${Date.now()}`, type: 'image', src: '', caption: '' },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Single Slide</span>
          </button>
          <button
            type="button"
            onClick={() =>
              updateField('transformationSlides', [
                ...slides,
                { id: `gallery-${Date.now()}`, type: 'gallery', images: ['', ''], caption: '' },
              ])
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#1d2327] hover:bg-[#f0f0f1] border border-[#8c8f94] rounded cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Gallery Slide</span>
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {slides.map((slide, idx) => (
          <div key={slide.id || idx} className="p-4 bg-[#f6f7f7] border border-[#dcdcde] rounded space-y-3">
            <ItemToolbar
              index={idx}
              total={slides.length}
              title={`Slide #${idx + 1} (${slide.type === 'gallery' ? 'Gallery' : 'Single Image'})`}
              onMoveUp={() => updateField('transformationSlides', moveItem(slides, idx, idx - 1))}
              onMoveDown={() => updateField('transformationSlides', moveItem(slides, idx, idx + 1))}
              onRemove={() => updateField('transformationSlides', slides.filter((_, i) => i !== idx))}
            />

            {slide.type === 'gallery' ? (
              <div className="space-y-3">
                {(slide.images || []).map((imgSrc, imgIdx) => (
                  <div key={imgIdx} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#50575e]">Photo #{imgIdx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateSlide(idx, {
                            images: (slide.images || []).filter((_, i) => i !== imgIdx),
                          })
                        }
                        className="text-xs text-[#b32d2e] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                    <MediaField
                      value={imgSrc}
                      onChange={(v) => {
                        const nextImgs = [...(slide.images || [])];
                        nextImgs[imgIdx] = v;
                        updateSlide(idx, { images: nextImgs });
                      }}
                      mediaType="image"
                      allowClear={false}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => updateSlide(idx, { images: [...(slide.images || []), ''] })}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] bg-white border border-[#2271b1] rounded cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Photo to Gallery
                </button>
              </div>
            ) : (
              <MediaField
                label="Slide Image"
                value={slide.src}
                onChange={(v) => updateSlide(idx, { src: v })}
                mediaType="image"
              />
            )}

            <TextAreaField
              label="Caption (Optional)"
              value={slide.caption}
              onChange={(v) => updateSlide(idx, { caption: v })}
              rows={2}
            />
          </div>
        ))}
      </div>
    </PanelCard>
  );
}

export function QuestionnaireAdminSection({ draft, updateField }) {
  const q = draft.questionnaireConfig || {};
  const set = (key, val) => updateField(`questionnaireConfig.${key}`, val);

  return (
    <div className="space-y-4">
      <PanelCard title="Questionnaire Header">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Kicker Badge" value={q.kicker} onChange={(v) => set('kicker', v)} />
          <TextField label="Promo Badge" value={q.promoBadge} onChange={(v) => set('promoBadge', v)} />
        </div>
        <TextField label="Heading" value={q.title} onChange={(v) => set('title', v)} />
        <TextAreaField label="Subtitle" value={q.subtitle} onChange={(v) => set('subtitle', v)} rows={2} />
      </PanelCard>

      <PanelCard title="Question 1 — Hair Struggles">
        <TextField label="Question 1 Title" value={q.q1Title} onChange={(v) => set('q1Title', v)} />
        <TextField label="Question 1 Subtitle" value={q.q1Subtitle} onChange={(v) => set('q1Subtitle', v)} />
        <StringListEditor
          label="Checkbox Options"
          items={q.struggleOptions || []}
          onChange={(v) => set('struggleOptions', v)}
          addLabel="Add Struggle Option"
        />
        <TextField label="Other Input Placeholder" value={q.q1OtherPlaceholder} onChange={(v) => set('q1OtherPlaceholder', v)} />
      </PanelCard>

      <PanelCard title="Question 2 — Current Services">
        <TextField label="Question 2 Title" value={q.q2Title} onChange={(v) => set('q2Title', v)} />
        <TextField label="Question 2 Subtitle" value={q.q2Subtitle} onChange={(v) => set('q2Subtitle', v)} />
        <StringListEditor
          label="Checkbox Options"
          items={q.serviceOptions || []}
          onChange={(v) => set('serviceOptions', v)}
          addLabel="Add Service Option"
        />
        <TextField label="Other Input Placeholder" value={q.q2OtherPlaceholder} onChange={(v) => set('q2OtherPlaceholder', v)} />
      </PanelCard>

      <PanelCard title="Question 3, Submit & Confirmation">
        <TextField label="Question 3 Title" value={q.q3Title} onChange={(v) => set('q3Title', v)} />
        <TextField label="Question 3 Subtitle" value={q.q3Subtitle} onChange={(v) => set('q3Subtitle', v)} />
        <TextAreaField label="Question 3 Placeholder" value={q.q3Placeholder} onChange={(v) => set('q3Placeholder', v)} rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Contact Section Heading" value={q.contactHeading} onChange={(v) => set('contactHeading', v)} />
          <TextField label="Submit Button Text" value={q.submitBtn} onChange={(v) => set('submitBtn', v)} />
          <TextField label="Thank-You Title" value={q.thankYouTitle} onChange={(v) => set('thankYouTitle', v)} />
        </div>
        <TextAreaField label="Thank-You Subtitle" value={q.thankYouSubtitle} onChange={(v) => set('thankYouSubtitle', v)} rows={2} />
      </PanelCard>
    </div>
  );
}

export function BookingAdminSection({ draft, updateField }) {
  const b = draft.bookingConfig || {};
  const set = (key, val) => updateField(`bookingConfig.${key}`, val);

  return (
    <div className="space-y-4">
      <PanelCard title="Booking Section Text">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Promo Badge" value={b.promoBadge} onChange={(v) => set('promoBadge', v)} />
          <TextField label="Kicker" value={b.kicker} onChange={(v) => set('kicker', v)} />
          <TextField label="Title" value={b.title} onChange={(v) => set('title', v)} />
          <TextField label="Specialist Name" value={b.specialistTitle} onChange={(v) => set('specialistTitle', v)} />
        </div>
        <TextField label="Specialist Subtitle" value={b.specialistSub} onChange={(v) => set('specialistSub', v)} />
        <TextAreaField label="Booking Subtitle" value={b.subtitle} onChange={(v) => set('subtitle', v)} rows={2} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Digital Card Button Text" value={b.digitalCardBtn} onChange={(v) => set('digitalCardBtn', v)} />
          <TextField label="Submit Button Text" value={b.submitBtn} onChange={(v) => set('submitBtn', v)} />
        </div>
      </PanelCard>

      <PanelCard title="Booking Dropdown Options">
        <StringListEditor
          label="Hair Texture Options"
          items={b.hairTypeOptions || []}
          onChange={(v) => set('hairTypeOptions', v)}
          addLabel="Add Hair Texture"
        />
        <StringListEditor
          label="Primary Goal Options"
          items={b.goalOptions || []}
          onChange={(v) => set('goalOptions', v)}
          addLabel="Add Goal"
        />
      </PanelCard>
    </div>
  );
}

export function DigitalCardAdminSection({ draft, updateField }) {
  const card = draft.digitalCardConfig || {};
  const set = (key, val) => updateField(`digitalCardConfig.${key}`, val);

  return (
    <PanelCard title="Digital Business Card & vCard (.vcf)">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Header Badge" value={card.badge} onChange={(v) => set('badge', v)} />
        <TextField label="Location Suffix" value={card.locationSuffix} onChange={(v) => set('locationSuffix', v)} />
      </div>
      <TextField label="Card Tagline" value={card.tagline} onChange={(v) => set('tagline', v)} />
      <TextField label="Card Sub-Tagline" value={card.subTagline} onChange={(v) => set('subTagline', v)} />
      <TextField label="Website URL (for vCard)" value={card.websiteUrl} onChange={(v) => set('websiteUrl', v)} />
      <TextAreaField label="vCard Contact Note" value={card.vcardNote} onChange={(v) => set('vcardNote', v)} rows={2} />
    </PanelCard>
  );
}

export function FooterBarAdminSection({ draft, updateField }) {
  const f = draft.footerConfig || {};
  const bar = draft.floatingBarConfig || {};
  const setF = (key, val) => updateField(`footerConfig.${key}`, val);
  const setBar = (key, val) => updateField(`floatingBarConfig.${key}`, val);
  const links = f.quickLinks || [];

  const updateLink = (idx, key, val) => {
    const next = links.map((l, i) => (i === idx ? { ...l, [key]: val } : l));
    setF('quickLinks', next);
  };

  return (
    <div className="space-y-4">
      <PanelCard title="Footer Content">
        <TextAreaField label="Brand Quote" value={f.quote} onChange={(v) => setF('quote', v)} rows={2} />
        <TextAreaField label="Brand Description" value={f.description} onChange={(v) => setF('description', v)} rows={3} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Digital Card Button" value={f.cardButton} onChange={(v) => setF('cardButton', v)} />
          <TextField label="Quick Nav Heading" value={f.quickNavHeading} onChange={(v) => setF('quickNavHeading', v)} />
          <TextField label="Inquiries Heading" value={f.inquiriesHeading} onChange={(v) => setF('inquiriesHeading', v)} />
          <TextField label="Bottom Location" value={f.bottomLocation} onChange={(v) => setF('bottomLocation', v)} />
          <TextField label="Bottom Link Label" value={f.bottomLinkText} onChange={(v) => setF('bottomLinkText', v)} />
        </div>
        <TextField label="Copyright Notice" value={f.copyright} onChange={(v) => setF('copyright', v)} />
      </PanelCard>

      <PanelCard
        title="Footer Quick Navigation Links"
        actions={
          <button
            type="button"
            onClick={() => setF('quickLinks', [...links, { name: 'New Link', href: '#' }])}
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
                title={`Footer Link #${idx + 1}`}
                onMoveUp={() => setF('quickLinks', moveItem(links, idx, idx - 1))}
                onMoveDown={() => setF('quickLinks', moveItem(links, idx, idx + 1))}
                onRemove={() => setF('quickLinks', links.filter((_, i) => i !== idx))}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <TextField label="Label" value={link.name} onChange={(v) => updateLink(idx, 'name', v)} />
                <TextField label="Target (#section or URL)" value={link.href} onChange={(v) => updateLink(idx, 'href', v)} />
              </div>
            </div>
          ))}
        </div>
      </PanelCard>

      <PanelCard title="Mobile Bottom Floating Bar Labels">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <TextField label="Call Button" value={bar.callLabel} onChange={(v) => setBar('callLabel', v)} />
          <TextField label="WhatsApp Button" value={bar.whatsappLabel} onChange={(v) => setBar('whatsappLabel', v)} />
          <TextField label="Card Button" value={bar.cardLabel} onChange={(v) => setBar('cardLabel', v)} />
          <TextField label="Book Button" value={bar.bookLabel} onChange={(v) => setBar('bookLabel', v)} />
        </div>
      </PanelCard>
    </div>
  );
}

export function StylesAdminSection({ draft, updateField }) {
  const theme = draft.siteConfig?.themeColors || {};
  const styles = draft.sectionStyles || {};

  const sectionList = [
    { key: 'announcementBar', label: 'Top Announcement Bar' },
    { key: 'navbar', label: 'Main Navigation Bar' },
    { key: 'hero', label: 'Hero Section' },
    { key: 'struggles', label: '6 Struggles Section' },
    { key: 'expectations', label: 'Treatment Expectations' },
    { key: 'transformations', label: 'Testimonials & Slideshow' },
    { key: 'booking', label: 'Booking CTA Section' },
    { key: 'footer', label: 'Footer Section' },
  ];

  return (
    <div className="space-y-4">
      <PanelCard title="Brand Theme Colors">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <ColorField label="Primary Accent" value={theme.primary} onChange={(v) => updateField('siteConfig.themeColors.primary', v)} />
          <ColorField label="Dark Base" value={theme.dark} onChange={(v) => updateField('siteConfig.themeColors.dark', v)} />
          <ColorField label="Light Canvas" value={theme.lightBg} onChange={(v) => updateField('siteConfig.themeColors.lightBg', v)} />
          <ColorField label="Card Surface" value={theme.cardBg} onChange={(v) => updateField('siteConfig.themeColors.cardBg', v)} />
          <ColorField label="Border Color" value={theme.border} onChange={(v) => updateField('siteConfig.themeColors.border', v)} />
        </div>
      </PanelCard>

      <PanelCard title="Section Background & Text Colors">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sectionList.map((sec) => {
            const s = styles[sec.key] || {};
            return (
              <div key={sec.key} className="p-3 bg-[#f6f7f7] border border-[#dcdcde] rounded space-y-2.5">
                <div className="text-xs font-semibold text-[#1d2327]">{sec.label}</div>
                <div className="grid grid-cols-2 gap-3">
                  <ColorField
                    label="Background"
                    value={s.bg}
                    onChange={(v) => updateField(`sectionStyles.${sec.key}.bg`, v)}
                  />
                  <ColorField
                    label="Text"
                    value={s.textColor}
                    onChange={(v) => updateField(`sectionStyles.${sec.key}.textColor`, v)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </PanelCard>
    </div>
  );
}
