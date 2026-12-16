import React, { useState, useEffect, useCallback } from 'react';
import {
  LayoutDashboard,
  Globe,
  Navigation,
  Sparkles,
  ListChecks,
  Film,
  PhoneCall,
  MessageSquareQuote,
  CheckSquare,
  Award,
  MessagesSquare,
  Images,
  ClipboardList,
  CalendarCheck,
  CreditCard,
  PanelBottom,
  Palette,
  FolderOpen,
  Save,
  ExternalLink,
  LogOut,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import {
  OverviewSection,
  SiteBrandSection,
  HeaderNavSection,
  HeroSection,
  StrugglesSection,
  PromoVideoAdminSection,
  ContactIntervalAdminSection,
} from './sections/CoreSections';
import {
  PastedTestimonialsSection,
  ExpectationsSection,
  FeaturedOneYearAdminSection,
  TestimonialsSliderSection,
  SlideshowSection,
  QuestionnaireAdminSection,
  BookingAdminSection,
  DigitalCardAdminSection,
  FooterBarAdminSection,
  StylesAdminSection,
} from './sections/ContentSections';
import { MediaLibraryBrowser } from './MediaLibraryModal';

const NAV_GROUPS = [
  {
    group: 'General',
    items: [
      { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'mediaLibrary', label: 'Media Library', icon: FolderOpen },
      { id: 'brand', label: 'Site & Brand', icon: Globe },
      { id: 'header', label: 'Header & Nav', icon: Navigation },
      { id: 'styles', label: 'Colors & Styles', icon: Palette },
    ],
  },
  {
    group: 'Page Sections',
    items: [
      { id: 'hero', label: 'Hero Section', icon: Sparkles },
      { id: 'struggles', label: '6 Struggles', icon: ListChecks },
      { id: 'promoVideo', label: 'Texture Video', icon: Film },
      { id: 'contactInterval', label: 'Contact Banners', icon: PhoneCall },
      { id: 'pastedTestimonials', label: 'Pasted Testimonials', icon: MessageSquareQuote },
      { id: 'expectations', label: 'Expectations', icon: CheckSquare },
      { id: 'featuredOneYear', label: '1-Year Featured', icon: Award },
      { id: 'testimonials', label: 'Testimonials Slider', icon: MessagesSquare },
      { id: 'slideshow', label: 'Slideshow', icon: Images },
    ],
  },
  {
    group: 'Forms & Footer',
    items: [
      { id: 'questionnaire', label: 'Questionnaire', icon: ClipboardList },
      { id: 'booking', label: 'Booking CTA', icon: CalendarCheck },
      { id: 'digitalCard', label: 'Digital Card', icon: CreditCard },
      { id: 'footer', label: 'Footer & Mobile Bar', icon: PanelBottom },
    ],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

function setByPath(obj, path, value) {
  const parts = path.split('.');
  const root = JSON.parse(JSON.stringify(obj));
  let curr = root;
  for (let i = 0; i < parts.length - 1; i++) {
    const k = parts[i];
    if (curr[k] == null || typeof curr[k] !== 'object') {
      curr[k] = Number.isInteger(Number(parts[i + 1])) ? [] : {};
    }
    curr = curr[k];
  }
  curr[parts[parts.length - 1]] = value;
  return root;
}

export default function AdminDashboard({ onBackToSite }) {
  const {
    content,
    saveContent,
    resetContent,
    isSaving,
    contentSource,
    authToken,
    adminUser,
    logout,
  } = useContent();

  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(content)));
  const [isDirty, setIsDirty] = useState(false);
  const [notice, setNotice] = useState(null); // { type: 'success' | 'error' | 'warning', text }
  const [telegramStatus, setTelegramStatus] = useState(null);
  const [loadingTelegram, setLoadingTelegram] = useState(false);

  // Sync draft when initial content finishes loading (if not dirty)
  useEffect(() => {
    if (!isDirty) {
      setDraft(JSON.parse(JSON.stringify(content)));
    }
  }, [content, isDirty]);

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  const checkTelegram = useCallback(async () => {
    if (!authToken) return;
    setLoadingTelegram(true);
    try {
      const res = await fetch('/api/telegram/status', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        setTelegramStatus(await res.json());
      }
    } catch {
      setTelegramStatus({ configured: false, connected: false, error: 'Backend server unreachable.' });
    } finally {
      setLoadingTelegram(false);
    }
  }, [authToken]);

  useEffect(() => {
    checkTelegram();
  }, [checkTelegram]);

  const updateField = useCallback((path, value) => {
    setDraft((prev) => setByPath(prev, path, value));
    setIsDirty(true);
  }, []);

  const handleSetDraft = useCallback((next) => {
    setDraft(next);
    setIsDirty(true);
  }, []);

  const handleSave = async () => {
    setNotice(null);
    const res = await saveContent(draft);
    if (!res.success) {
      setNotice({ type: 'error', text: res.message || 'Failed to save changes.' });
      return;
    }
    setIsDirty(false);
    if (res.savedToTelegram) {
      setNotice({ type: 'success', text: 'Changes published and synced to cloud storage.' });
    } else if (res.telegramError) {
      setNotice({
        type: 'warning',
        text: `Saved locally, but cloud sync failed: ${res.telegramError}`,
      });
    } else {
      setNotice({
        type: 'success',
        text: 'Changes saved locally. Cloud storage is not configured yet.',
      });
    }
  };

  const handleResetAll = async () => {
    const confirmed = window.confirm(
      'Reset all website content back to the original defaults? Any unsaved edits will be lost.'
    );
    if (!confirmed) return;
    const res = await resetContent();
    if (res.success) {
      setDraft(JSON.parse(JSON.stringify(res.content)));
      setIsDirty(false);
      setNotice({ type: 'success', text: 'All content has been restored to original defaults.' });
    } else {
      setNotice({ type: 'error', text: res.message || 'Reset failed.' });
    }
  };

  const activeItem = ALL_ITEMS.find((item) => item.id === activeTab) || ALL_ITEMS[0];

  const renderSection = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <OverviewSection
            draft={draft}
            setDraft={handleSetDraft}
            contentSource={contentSource}
            telegramStatus={telegramStatus}
            loadingTelegram={loadingTelegram}
            onRefreshTelegram={checkTelegram}
            onResetAll={handleResetAll}
          />
        );
      case 'mediaLibrary':
        return (
          <div className="bg-white border border-[#c3c4c7] rounded overflow-hidden min-h-[600px] flex flex-col">
            <MediaLibraryBrowser mediaType="all" mode="manager" />
          </div>
        );
      case 'brand':
        return <SiteBrandSection draft={draft} updateField={updateField} />;
      case 'header':
        return <HeaderNavSection draft={draft} updateField={updateField} />;
      case 'hero':
        return <HeroSection draft={draft} updateField={updateField} />;
      case 'struggles':
        return <StrugglesSection draft={draft} updateField={updateField} />;
      case 'promoVideo':
        return <PromoVideoAdminSection draft={draft} updateField={updateField} />;
      case 'contactInterval':
        return <ContactIntervalAdminSection draft={draft} updateField={updateField} />;
      case 'pastedTestimonials':
        return <PastedTestimonialsSection draft={draft} updateField={updateField} />;
      case 'expectations':
        return <ExpectationsSection draft={draft} updateField={updateField} />;
      case 'featuredOneYear':
        return <FeaturedOneYearAdminSection draft={draft} updateField={updateField} />;
      case 'testimonials':
        return <TestimonialsSliderSection draft={draft} updateField={updateField} />;
      case 'slideshow':
        return <SlideshowSection draft={draft} updateField={updateField} />;
      case 'questionnaire':
        return <QuestionnaireAdminSection draft={draft} updateField={updateField} />;
      case 'booking':
        return <BookingAdminSection draft={draft} updateField={updateField} />;
      case 'digitalCard':
        return <DigitalCardAdminSection draft={draft} updateField={updateField} />;
      case 'footer':
        return <FooterBarAdminSection draft={draft} updateField={updateField} />;
      case 'styles':
        return <StylesAdminSection draft={draft} updateField={updateField} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f0f1] text-[#1d2327] font-sans flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Left WordPress-style Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-60 bg-[#1d2327] text-[#f0f0f1] flex flex-col shrink-0 transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-12 px-4 flex items-center justify-between border-b border-[#2c3338] shrink-0">
          <span className="text-sm font-semibold tracking-tight text-white truncate">
            {draft.siteConfig?.businessName || 'Site Admin'}
          </span>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-[#a7aaad] hover:text-white cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 space-y-4">
          {NAV_GROUPS.map((grp) => (
            <div key={grp.group}>
              <div className="px-4 pb-1 text-[10px] font-semibold uppercase tracking-wider text-[#a7aaad]">
                {grp.group}
              </div>
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#2271b1] text-white'
                          : 'text-[#dcdcde] hover:bg-[#2c3338] hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-[#2c3338] text-[11px] text-[#a7aaad] flex items-center justify-between">
          <span className="truncate">Signed in as {adminUser || 'admin'}</span>
          <button
            type="button"
            onClick={logout}
            title="Log out"
            className="p-1 text-[#a7aaad] hover:text-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Right Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Sticky Admin Bar */}
        <header className="sticky top-0 z-30 h-12 bg-white border-b border-[#c3c4c7] px-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-[#1d2327] hover:bg-[#f0f0f1] rounded cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="text-sm font-semibold text-[#1d2327] truncate">
              {activeItem.label}
            </h1>
            {isDirty && (
              <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-medium bg-[#fcf9e8] text-[#996800] border border-[#dba617] rounded">
                Unsaved changes
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#1d2327] bg-white hover:bg-[#f0f0f1] border border-[#8c8f94] rounded cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Site</span>
            </button>

            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#2271b1] hover:bg-[#135e96] disabled:opacity-60 rounded transition-colors cursor-pointer"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="flex-1 p-4 sm:p-6 max-w-4xl w-full mx-auto space-y-4">
          {notice && (
            <div
              className={`flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs bg-white border border-[#c3c4c7] border-l-4 rounded ${
                notice.type === 'success'
                  ? 'border-l-[#00a32a]'
                  : notice.type === 'warning'
                  ? 'border-l-[#dba617]'
                  : 'border-l-[#d63638]'
              }`}
            >
              <div className="flex items-center gap-2">
                {notice.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#00a32a] shrink-0" />
                ) : (
                  <AlertCircle
                    className={`w-4 h-4 shrink-0 ${
                      notice.type === 'warning' ? 'text-[#996800]' : 'text-[#d63638]'
                    }`}
                  />
                )}
                <span>{notice.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="text-[#646970] hover:text-[#1d2327] cursor-pointer"
                aria-label="Dismiss notice"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {renderSection()}
        </main>
      </div>
    </div>
  );
}
