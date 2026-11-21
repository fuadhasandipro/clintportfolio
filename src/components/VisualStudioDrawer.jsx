import React, { useState } from 'react';
import { 
  X, 
  Save, 
  RotateCcw, 
  LogOut, 
  Sliders, 
  Type, 
  Image as ImageIcon, 
  Layers, 
  Palette, 
  ChevronRight, 
  ChevronDown,
  Upload,
  Check,
  Plus,
  Trash2,
  Video,
  MessageSquare,
  HelpCircle,
  Phone,
  Sparkles,
  Heart,
  Calendar,
  Settings
} from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function VisualStudioDrawer() {
  const { 
    content, 
    updateContent, 
    isAdmin, 
    showAdminTrigger, 
    setShowAdminTrigger, 
    logout, 
    saveToCloudflare, 
    isSaving, 
    saveStatus, 
    r2Status,
    resetToDefault,
    isEditMode,
    setIsEditMode
  } = useContent();

  const [isOpen, setIsOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('sections'); // 'sections' | 'styles' | 'sectionStyles'
  const [openSection, setOpenSection] = useState('hero');
  const [uploadingField, setUploadingField] = useState(null);
  const [uploadNotice, setUploadNotice] = useState(null);

  // STRICT SECURITY GATE: Never render the editor drawer unless the user is logged in
  if (!isAdmin) {
    return null;
  }

  // Handle uploading media directly to Cloudflare R2 / local server
  const handleFileUpload = async (path, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(path);
    setUploadNotice({ type: 'loading', text: `Uploading "${file.name}" directly to Cloudflare R2 bucket ctosy-site...` });

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64Data = reader.result.split(',')[1];
          const res = await fetch('/api/upload', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('ctosy_admin_token') || btoa('clint:ClintKeratin#2026!Master')}`,
            },
            body: JSON.stringify({
              filename: file.name,
              contentType: file.type,
              base64Data,
            }),
          });

          const data = await res.json();
          if (data.url) {
            updateContent(path, data.url);
            setUploadNotice({ 
              type: 'success', 
              text: `Uploaded directly to Cloudflare R2: ${data.url.split('/').pop()}` 
            });
          } else {
            updateContent(path, reader.result);
            setUploadNotice({ type: 'success', text: `Media updated!` });
          }
        } catch (innerErr) {
          console.error('Server upload error:', innerErr);
          setUploadNotice({ type: 'error', text: `Upload failed: ${innerErr.message}` });
        } finally {
          setUploadingField(null);
          setTimeout(() => setUploadNotice(null), 4000);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('Upload failed:', err);
      setUploadNotice({ type: 'error', text: `File read error: ${err.message}` });
      setUploadingField(null);
      setTimeout(() => setUploadNotice(null), 4000);
    }
  };

  const primaryColor = content.siteConfig?.themeColors?.primary || '#cda24f';
  const cfg = content.siteConfig || {};
  const headerCfg = content.headerConfig || {};
  const bookingCfg = content.bookingConfig || {};
  const footerCfg = content.footerConfig || {};
  const styles = content.sectionStyles || {};

  return (
    <>
      {/* Toast Save Alert */}
      {saveStatus && (
        <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold border transition-all animate-bounce flex items-center gap-2 ${
          saveStatus.type === 'success' 
            ? 'bg-emerald-950 text-emerald-200 border-emerald-500' 
            : 'bg-red-950 text-red-200 border-red-500'
        }`}>
          {saveStatus.type === 'success' ? <Check className="w-4 h-4 text-emerald-400" /> : <X className="w-4 h-4 text-red-400" />}
          <span>{saveStatus.text}</span>
        </div>
      )}

      {/* Upload Progress Alert */}
      {uploadNotice && (
        <div className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold border transition-all flex items-center gap-2 ${
          uploadNotice.type === 'loading'
            ? 'bg-amber-950 text-amber-200 border-amber-500 animate-pulse'
            : uploadNotice.type === 'error'
            ? 'bg-red-950 text-red-200 border-red-500'
            : 'bg-emerald-950 text-emerald-200 border-emerald-500'
        }`}>
          {uploadNotice.type === 'loading' && <Upload className="w-4 h-4 animate-spin text-amber-400" />}
          {uploadNotice.type === 'success' && <Check className="w-4 h-4 text-emerald-400" />}
          {uploadNotice.type === 'error' && <X className="w-4 h-4 text-red-400" />}
          <span>{uploadNotice.text}</span>
        </div>
      )}

      {/* Floating Toggle Button when drawer is minimized */}
      {!isOpen && (
        <button
          data-admin-ui="true"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-stone-900 text-[#cda24f] border border-[#cda24f]/40 hover:border-[#cda24f] rounded-2xl shadow-2xl flex items-center gap-2 font-bold text-xs cursor-pointer transition-all hover:scale-105"
        >
          <Sliders className="w-4 h-4 text-[#cda24f]" />
          <span>Open Full Site Editor</span>
        </button>
      )}

      {/* Main Professional Studio Drawer */}
      {isOpen && (
        <aside 
          data-admin-ui="true"
          className="fixed top-0 right-0 h-screen w-96 max-w-[95vw] z-50 bg-[#121112]/98 backdrop-blur-xl border-l border-stone-800 shadow-2xl flex flex-col text-stone-200 font-sans"
        >
          
          {/* Header */}
          <div className="p-4 border-b border-stone-800 flex items-center justify-between bg-stone-900/80">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#cda24f] animate-pulse"></span>
              <h2 className="font-serif font-bold text-sm tracking-wide text-white">
                Clint Portfolio Editor
              </h2>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditMode(!isEditMode)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                  isEditMode ? 'bg-[#cda24f] text-stone-950' : 'bg-stone-800 text-stone-300'
                }`}
                title="Toggle visual click-to-edit indicators on page"
              >
                {isEditMode ? 'Inline On' : 'Preview'}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
                title="Minimize Drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* R2 Cloudflare Live Storage Status Bar */}
          <div className="px-4 py-2 bg-stone-950/70 border-b border-stone-800/80 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${r2Status?.connected ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
              <span className="text-stone-300 font-medium">Cloudflare R2:</span>
              <span className={`font-semibold ${r2Status?.connected ? 'text-emerald-400' : 'text-amber-400'}`}>
                {r2Status?.connected ? 'Connected (ctosy-site)' : 'Ready'}
              </span>
            </div>
            <span className="text-[10px] text-stone-500 font-mono">
              APAC
            </span>
          </div>

          {/* Navigation Tabs */}
          <div className="grid grid-cols-3 border-b border-stone-800 bg-stone-950/40 text-xs font-bold text-center">
            <button
              onClick={() => setActiveTab('sections')}
              className={`py-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'sections' 
                  ? 'border-b-2 border-[#cda24f] text-[#cda24f] bg-stone-900/40' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All Content</span>
            </button>
            <button
              onClick={() => setActiveTab('sectionStyles')}
              className={`py-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'sectionStyles' 
                  ? 'border-b-2 border-[#cda24f] text-[#cda24f] bg-stone-900/40' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Section Styles</span>
            </button>
            <button
              onClick={() => setActiveTab('styles')}
              className={`py-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'styles' 
                  ? 'border-b-2 border-[#cda24f] text-[#cda24f] bg-stone-900/40' 
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Theme Colors</span>
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">

            {/* TAB 1: ALL CONTENT SECTIONS */}
            {activeTab === 'sections' && (
              <div className="space-y-3">
                
                {/* 1. Header & Announcement Bar */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'navbar' ? '' : 'navbar')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#cda24f]" />
                      Top Announcement & Navbar
                    </span>
                    {openSection === 'navbar' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'navbar' && (
                    <div className="p-4 border-t border-stone-800 space-y-3 bg-stone-950/30">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Top Announcement Bar Text</label>
                        <input
                          type="text"
                          value={headerCfg.announcement || ''}
                          onChange={(e) => updateContent('headerConfig.announcement', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Promo Badge</label>
                        <input
                          type="text"
                          value={headerCfg.promoBadge || ''}
                          onChange={(e) => updateContent('headerConfig.promoBadge', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-400 mb-1">Phone Display</label>
                          <input
                            type="text"
                            value={cfg.phone || ''}
                            onChange={(e) => updateContent('siteConfig.phone', e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-400 mb-1">WhatsApp #</label>
                          <input
                            type="text"
                            value={cfg.whatsappNumber || ''}
                            onChange={(e) => updateContent('siteConfig.whatsappNumber', e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Hero & Taglines */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'hero' ? '' : 'hero')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Type className="w-4 h-4 text-[#cda24f]" />
                      Hero & Tagline Section
                    </span>
                    {openSection === 'hero' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'hero' && (
                    <div className="p-4 border-t border-stone-800 space-y-3 bg-stone-950/30">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Tagline Kicker (Top Badge)</label>
                        <input
                          type="text"
                          value={cfg.taglineKicker || ''}
                          onChange={(e) => updateContent('siteConfig.taglineKicker', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-400 mb-1">Bold Word</label>
                          <input
                            type="text"
                            value={cfg.taglineBold || ''}
                            onChange={(e) => updateContent('siteConfig.taglineBold', e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-400 mb-1">Audience Target</label>
                          <input
                            type="text"
                            value={cfg.taglineFocus1 || ''}
                            onChange={(e) => updateContent('siteConfig.taglineFocus1', e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Tagline Closing</label>
                        <input
                          type="text"
                          value={cfg.taglineClosing || ''}
                          onChange={(e) => updateContent('siteConfig.taglineClosing', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">"Powered by" Formula Note</label>
                        <textarea
                          rows={2}
                          value={cfg.poweredBy || ''}
                          onChange={(e) => updateContent('siteConfig.poweredBy', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs focus:outline-none focus:border-[#cda24f]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Pain Points & 6 Struggles */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'struggles' ? '' : 'struggles')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[#cda24f]" />
                      6 Struggles & Questions
                    </span>
                    {openSection === 'struggles' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'struggles' && (
                    <div className="p-4 border-t border-stone-800 space-y-4 bg-stone-950/30">
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase mb-1">Dark Callout Question 1</label>
                        <input
                          type="text"
                          value={content.painPointsBridge?.question1 || ''}
                          onChange={(e) => updateContent('painPointsBridge.question1', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-400 uppercase mb-1">Dark Callout Main Question</label>
                        <textarea
                          rows={2}
                          value={content.painPointsBridge?.question2 || ''}
                          onChange={(e) => updateContent('painPointsBridge.question2', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs"
                        />
                      </div>

                      {(content.painPoints || []).map((item, idx) => (
                        <div key={idx} className="p-3 bg-stone-900/80 rounded-xl border border-stone-800 space-y-2">
                          <span className="text-[10px] font-bold text-[#cda24f] uppercase tracking-wider block">
                            Point #{item.number || idx + 1}: {item.tag}
                          </span>
                          <div>
                            <input
                              type="text"
                              value={item.headline || ''}
                              onChange={(e) => updateContent(`painPoints.${idx}.headline`, e.target.value)}
                              placeholder="Headline"
                              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs mb-1.5 font-bold"
                            />
                            <textarea
                              rows={2}
                              value={item.text || ''}
                              onChange={(e) => updateContent(`painPoints.${idx}.text`, e.target.value)}
                              placeholder="Description"
                              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-300 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Live Transformations & Video Proofs */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'transformations' ? '' : 'transformations')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Video className="w-4 h-4 text-[#cda24f]" />
                      Featured Video Transformations
                    </span>
                    {openSection === 'transformations' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'transformations' && (
                    <div className="p-4 border-t border-stone-800 space-y-4 bg-stone-950/30">
                      {(content.newClientShowcases || []).map((showcase, sIdx) => (
                        <div key={sIdx} className="p-3 bg-stone-900/80 rounded-xl border border-stone-800 space-y-2.5">
                          <span className="text-[11px] font-bold text-[#cda24f] block">
                            {showcase.label || `Showcase ${sIdx + 1}`}
                          </span>
                          <div>
                            <label className="block text-[10px] text-stone-400 mb-1">Tagline</label>
                            <input
                              type="text"
                              value={showcase.tagline || ''}
                              onChange={(e) => updateContent(`newClientShowcases.${sIdx}.tagline`, e.target.value)}
                              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2 py-1 text-stone-100 text-xs"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] text-stone-400 mb-1">Video File (MP4)</label>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={showcase.video || ''}
                                onChange={(e) => updateContent(`newClientShowcases.${sIdx}.video`, e.target.value)}
                                className="flex-1 bg-stone-950 border border-stone-700 rounded-lg px-2 py-1 text-stone-300 text-xs"
                              />
                              <label className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg cursor-pointer flex items-center gap-1 shrink-0 text-[11px]">
                                <Upload className="w-3 h-3" />
                                <span>{uploadingField === `newClientShowcases.${sIdx}.video` ? '...' : 'Upload'}</span>
                                <input
                                  type="file"
                                  accept="video/*"
                                  onChange={(e) => handleFileUpload(`newClientShowcases.${sIdx}.video`, e)}
                                  className="hidden"
                                />
                              </label>
                            </div>
                          </div>

                          {/* Photos List */}
                          <div className="space-y-1.5 pt-1">
                            <label className="block text-[10px] text-stone-400">Photos in this Showcase</label>
                            {(showcase.photos || []).map((photo, pIdx) => (
                              <div key={pIdx} className="flex items-center gap-2 bg-stone-950 p-1.5 rounded-lg border border-stone-800">
                                <img src={photo.src} alt="" className="w-8 h-8 rounded object-cover" />
                                <input
                                  type="text"
                                  value={photo.label || ''}
                                  onChange={(e) => updateContent(`newClientShowcases.${sIdx}.photos.${pIdx}.label`, e.target.value)}
                                  className="flex-1 bg-transparent text-[11px] text-stone-200 focus:outline-none"
                                />
                                <label className="p-1 text-stone-400 hover:text-white cursor-pointer" title="Replace Photo">
                                  <Upload className="w-3.5 h-3.5" />
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(`newClientShowcases.${sIdx}.photos.${pIdx}.src`, e)}
                                    className="hidden"
                                  />
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. Canva Case Studies / Progressions */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'canva' ? '' : 'canva')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#cda24f]" />
                      Canva Case Studies (11 Cases)
                    </span>
                    {openSection === 'canva' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'canva' && (
                    <div className="p-4 border-t border-stone-800 space-y-4 bg-stone-950/30">
                      {(content.clientCaseSlides || []).map((slide, cIdx) => (
                        <div key={cIdx} className="p-3 bg-stone-900/80 rounded-xl border border-stone-800 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-bold text-[#cda24f] uppercase">
                              Case #{slide.id || cIdx + 1}
                            </span>
                            <span className="text-[10px] text-stone-400 bg-stone-950 px-2 py-0.5 rounded">
                              {slide.highlight}
                            </span>
                          </div>

                          <div className="flex items-start gap-2">
                            <img src={slide.image} alt="" className="w-12 h-12 rounded object-cover border border-stone-700" />
                            <div className="flex-1 space-y-1">
                              <input
                                type="text"
                                value={slide.title || ''}
                                onChange={(e) => updateContent(`clientCaseSlides.${cIdx}.title`, e.target.value)}
                                className="w-full bg-stone-950 border border-stone-700 rounded px-2 py-1 text-stone-100 text-xs font-bold"
                              />
                              <input
                                type="text"
                                value={slide.subtitle || ''}
                                onChange={(e) => updateContent(`clientCaseSlides.${cIdx}.subtitle`, e.target.value)}
                                className="w-full bg-stone-950 border border-stone-700 rounded px-2 py-1 text-stone-300 text-[11px]"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={slide.image || ''}
                              onChange={(e) => updateContent(`clientCaseSlides.${cIdx}.image`, e.target.value)}
                              className="flex-1 bg-stone-950 border border-stone-700 rounded px-2 py-1 text-stone-300 text-[10px]"
                            />
                            <label className="px-2.5 py-1 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded cursor-pointer text-[10px] flex items-center gap-1 shrink-0">
                              <Upload className="w-3 h-3" />
                              <span>{uploadingField === `clientCaseSlides.${cIdx}.image` ? '...' : 'Upload'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleFileUpload(`clientCaseSlides.${cIdx}.image`, e)}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 6. Sarai's Verified Spotlight */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'sarai' ? '' : 'sarai')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#cda24f]" />
                      Sarai's Verified Spotlight
                    </span>
                    {openSection === 'sarai' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'sarai' && (
                    <div className="p-4 border-t border-stone-800 space-y-3 bg-stone-950/30">
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-1">Headline</label>
                        <input
                          type="text"
                          value={content.saraiCaseStudy?.headline || ''}
                          onChange={(e) => updateContent('saraiCaseStudy.headline', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-1">Description</label>
                        <textarea
                          rows={3}
                          value={content.saraiCaseStudy?.description || ''}
                          onChange={(e) => updateContent('saraiCaseStudy.description', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-300 text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 7. Client Testimonies & Stories */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'testimonials' ? '' : 'testimonials')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#cda24f]" />
                      Client Testimonies (8 Reviews)
                    </span>
                    {openSection === 'testimonials' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'testimonials' && (
                    <div className="p-4 border-t border-stone-800 space-y-4 bg-stone-950/30">
                      {(content.testimonials || []).map((testi, tIdx) => (
                        <div key={tIdx} className="p-3 bg-stone-900/80 rounded-xl border border-stone-800 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-[#cda24f]">
                              {testi.name}
                            </span>
                            <span className="text-[10px] text-stone-400 bg-stone-950 px-2 py-0.5 rounded">
                              {testi.tag}
                            </span>
                          </div>
                          <div>
                            <input
                              type="text"
                              value={testi.name || ''}
                              onChange={(e) => updateContent(`testimonials.${tIdx}.name`, e.target.value)}
                              placeholder="Client Name"
                              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2 py-1 text-stone-100 text-xs font-bold mb-1"
                            />
                            <textarea
                              rows={3}
                              value={testi.quote || ''}
                              onChange={(e) => updateContent(`testimonials.${tIdx}.quote`, e.target.value)}
                              placeholder="Quote"
                              className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2 py-1 text-stone-300 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 8. Treatment Expectations (What to Expect) */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'expectations' ? '' : 'expectations')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#cda24f]" />
                      5 Treatment Expectations
                    </span>
                    {openSection === 'expectations' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'expectations' && (
                    <div className="p-4 border-t border-stone-800 space-y-4 bg-stone-950/30">
                      {(content.treatmentExpectations || []).map((exp, eIdx) => (
                        <div key={eIdx} className="p-3 bg-stone-900/80 rounded-xl border border-stone-800 space-y-2">
                          <span className="text-[10px] font-bold text-[#cda24f] uppercase">
                            #{exp.number || eIdx + 1}: {exp.benefit}
                          </span>
                          <input
                            type="text"
                            value={exp.title || ''}
                            onChange={(e) => updateContent(`treatmentExpectations.${eIdx}.title`, e.target.value)}
                            className="w-full bg-stone-950 border border-stone-700 rounded px-2 py-1 text-stone-100 text-xs font-bold"
                          />
                          <textarea
                            rows={2}
                            value={exp.description || ''}
                            onChange={(e) => updateContent(`treatmentExpectations.${eIdx}.description`, e.target.value)}
                            className="w-full bg-stone-950 border border-stone-700 rounded px-2 py-1 text-stone-300 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 9. Booking CTA & Contacts */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'booking' ? '' : 'booking')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#cda24f]" />
                      Booking CTA & Specialist Card
                    </span>
                    {openSection === 'booking' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'booking' && (
                    <div className="p-4 border-t border-stone-800 space-y-3 bg-stone-950/30">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Headline</label>
                        <input
                          type="text"
                          value={bookingCfg.title || 'Schedule Your Consultation'}
                          onChange={(e) => updateContent('bookingConfig.title', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Subtitle</label>
                        <textarea
                          rows={2}
                          value={bookingCfg.subtitle || ''}
                          onChange={(e) => updateContent('bookingConfig.subtitle', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 10. Frequently Asked Questions (FAQ) */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'faq' ? '' : 'faq')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#cda24f]" />
                      Frequently Asked Questions (FAQ)
                    </span>
                    {openSection === 'faq' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'faq' && (
                    <div className="p-4 border-t border-stone-800 space-y-4 bg-stone-950/30">
                      {(content.faqs || []).map((faq, fIdx) => (
                        <div key={fIdx} className="p-3 bg-stone-900/80 rounded-xl border border-stone-800 space-y-2">
                          <span className="text-[10px] font-bold text-[#cda24f] uppercase">
                            FAQ #{fIdx + 1}
                          </span>
                          <input
                            type="text"
                            value={faq.q || ''}
                            onChange={(e) => updateContent(`faqs.${fIdx}.q`, e.target.value)}
                            placeholder="Question"
                            className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-100 text-xs font-bold"
                          />
                          <textarea
                            rows={3}
                            value={faq.a || ''}
                            onChange={(e) => updateContent(`faqs.${fIdx}.a`, e.target.value)}
                            placeholder="Answer"
                            className="w-full bg-stone-950 border border-stone-700 rounded-lg px-2.5 py-1.5 text-stone-300 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 11. Footer Section */}
                <div className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/40">
                  <button
                    onClick={() => setOpenSection(openSection === 'footer' ? '' : 'footer')}
                    className="w-full p-3.5 flex items-center justify-between font-bold text-stone-100 hover:bg-stone-800/40 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-[#cda24f]" />
                      Footer & Copyright
                    </span>
                    {openSection === 'footer' ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  {openSection === 'footer' && (
                    <div className="p-4 border-t border-stone-800 space-y-3 bg-stone-950/30">
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Quote Line</label>
                        <input
                          type="text"
                          value={footerCfg.quote || ''}
                          onChange={(e) => updateContent('footerConfig.quote', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Description</label>
                        <textarea
                          rows={2}
                          value={footerCfg.description || ''}
                          onChange={(e) => updateContent('footerConfig.description', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-stone-400 mb-1">Copyright Notice</label>
                        <input
                          type="text"
                          value={footerCfg.copyright || ''}
                          onChange={(e) => updateContent('footerConfig.copyright', e.target.value)}
                          className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* TAB 2: SECTION STYLES (BACKGROUND, COLOR, BORDER, SPACING) */}
            {activeTab === 'sectionStyles' && (
              <div className="space-y-4 pt-1">
                <p className="text-[11px] text-stone-400 leading-relaxed bg-stone-900/60 p-3 rounded-xl border border-stone-800">
                  Customize the background color, text color, spacing, and border of every individual section across the site:
                </p>

                {[
                  { id: 'announcementBar', title: 'Top Announcement Bar' },
                  { id: 'navbar', title: 'Main Navigation Bar' },
                  { id: 'hero', title: 'Hero & Tagline Section' },
                  { id: 'struggles', title: '6 Hair Struggles' },
                  { id: 'transformations', title: 'Live Transformations & Proof' },
                  { id: 'questionnaire', title: 'Hair Questionnaire' },
                  { id: 'expectations', title: 'Treatment Expectations' },
                  { id: 'booking', title: 'Booking & Consultation CTA' },
                  { id: 'faq', title: 'Frequently Asked Questions' },
                  { id: 'footer', title: 'Footer Section' }
                ].map((sec) => {
                  const s = styles[sec.id] || {};
                  return (
                    <div key={sec.id} className="p-3.5 bg-stone-900/60 rounded-2xl border border-stone-800 space-y-3">
                      <span className="font-bold text-stone-200 block text-xs">
                        {sec.title}
                      </span>

                      {/* Background Color */}
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-1">Background Color</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={s.bg && s.bg.startsWith('#') ? s.bg : '#faf9f6'}
                            onChange={(e) => updateContent(`sectionStyles.${sec.id}.bg`, e.target.value)}
                            className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border border-stone-700"
                          />
                          <input
                            type="text"
                            value={s.bg || '#faf9f6'}
                            onChange={(e) => updateContent(`sectionStyles.${sec.id}.bg`, e.target.value)}
                            className="flex-1 bg-stone-950 border border-stone-700 rounded-lg px-2.5 py-1 text-stone-100 text-xs font-mono"
                          />
                        </div>
                      </div>

                      {/* Text Color */}
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-1">Text Color Theme</label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { name: 'Dark', color: '#1c1917' },
                            { name: 'Light', color: '#f5f5f4' },
                            { name: 'Gold', color: '#cda24f' }
                          ].map((t) => (
                            <button
                              key={t.name}
                              onClick={() => updateContent(`sectionStyles.${sec.id}.textColor`, t.color)}
                              className={`py-1 rounded border text-[10px] font-bold cursor-pointer ${
                                (s.textColor || '#1c1917') === t.color 
                                  ? 'bg-[#cda24f] text-stone-950 border-[#cda24f]' 
                                  : 'bg-stone-950 text-stone-300 border-stone-800'
                              }`}
                            >
                              {t.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Padding Height */}
                      <div>
                        <label className="block text-[10px] text-stone-400 mb-1">Vertical Height / Padding</label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {['py-12', 'py-16', 'py-20', 'py-28'].map((pad) => (
                            <button
                              key={pad}
                              onClick={() => updateContent(`sectionStyles.${sec.id}.paddingY`, pad)}
                              className={`py-1 rounded border text-[10px] font-bold cursor-pointer ${
                                (s.paddingY || 'py-20') === pad
                                  ? 'bg-[#cda24f] text-stone-950 border-[#cda24f]'
                                  : 'bg-stone-950 text-stone-300 border-stone-800'
                              }`}
                            >
                              {pad.replace('py-', '')}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 3: THEME COLORS */}
            {activeTab === 'styles' && (
              <div className="space-y-4 pt-1">
                <div className="p-3.5 bg-stone-900/50 rounded-2xl border border-stone-800 space-y-3">
                  <span className="font-bold text-stone-200 block text-xs">Primary Brand Color</span>
                  
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => {
                        updateContent('siteConfig.themeColors.primary', e.target.value);
                        updateContent('siteConfig.themeColors.accent', e.target.value);
                        document.documentElement.style.setProperty('--color-primary', e.target.value);
                        document.documentElement.style.setProperty('--color-gold', e.target.value);
                      }}
                      className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border border-stone-700"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => {
                        updateContent('siteConfig.themeColors.primary', e.target.value);
                        updateContent('siteConfig.themeColors.accent', e.target.value);
                      }}
                      className="flex-1 bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 font-mono text-xs uppercase"
                    />
                  </div>

                  {/* Preset Colors */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] text-stone-400">One-Click Presets:</span>
                    <div className="flex items-center gap-2">
                      {[
                        { name: 'Luxury Gold', color: '#cda24f' },
                        { name: 'Ruby Wine', color: '#991b1b' },
                        { name: 'Rose Gold', color: '#e0a96d' },
                        { name: 'Royal Emerald', color: '#047857' },
                        { name: 'Midnight Blue', color: '#2563eb' }
                      ].map((preset) => (
                        <button
                          key={preset.color}
                          onClick={() => {
                            updateContent('siteConfig.themeColors.primary', preset.color);
                            updateContent('siteConfig.themeColors.accent', preset.color);
                            document.documentElement.style.setProperty('--color-primary', preset.color);
                            document.documentElement.style.setProperty('--color-gold', preset.color);
                          }}
                          style={{ backgroundColor: preset.color }}
                          className="w-7 h-7 rounded-full border-2 border-stone-700 hover:scale-110 transition-transform cursor-pointer"
                          title={preset.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Action Footer */}
          <div className="p-4 border-t border-stone-800 bg-stone-950 space-y-2">
            <button
              onClick={saveToCloudflare}
              disabled={isSaving}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-xs"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Publishing Changes...' : 'Save & Publish Live'}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={resetToDefault}
                className="py-2 px-3 bg-stone-900 hover:bg-stone-800 text-stone-300 text-xs font-semibold rounded-xl border border-stone-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Reset to default design"
              >
                <RotateCcw className="w-3.5 h-3.5 text-stone-400" />
                <span>Reset Default</span>
              </button>

              <button
                onClick={() => {
                  logout();
                  setShowAdminTrigger(false);
                  if (window.location.hash === '#admin') {
                    history.replaceState(null, '', window.location.pathname);
                  }
                }}
                className="py-2 px-3 bg-stone-900 hover:bg-red-950/40 text-stone-300 hover:text-red-300 text-xs font-semibold rounded-xl border border-stone-800 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Log out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            </div>
          </div>

        </aside>
      )}
    </>
  );
}
