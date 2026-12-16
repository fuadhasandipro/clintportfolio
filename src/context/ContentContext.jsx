import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as defaultData from '../data/content';

const ContentContext = createContext(null);
const TOKEN_KEY = 'clintportfolio_admin_token';

function cloneDefaults() {
  return JSON.parse(JSON.stringify({
    _schemaVersion: defaultData._schemaVersion,
    siteConfig: defaultData.siteConfig,
    painPoints: defaultData.painPoints,
    treatmentExpectations: defaultData.treatmentExpectations,
    pastedTestimonials: defaultData.pastedTestimonials,
    featuredOneYearTestimonial: defaultData.featuredOneYearTestimonial,
    testimonials: defaultData.testimonials,
    transformationSlides: defaultData.transformationSlides,
    headerConfig: defaultData.headerConfig,
    promoVideoConfig: defaultData.promoVideoConfig,
    contactIntervalConfig: defaultData.contactIntervalConfig,
    questionnaireConfig: defaultData.questionnaireConfig,
    bookingConfig: defaultData.bookingConfig,
    digitalCardConfig: defaultData.digitalCardConfig,
    footerConfig: defaultData.footerConfig,
    floatingBarConfig: defaultData.floatingBarConfig,
    sectionStyles: defaultData.sectionStyles,
  }));
}

function deepMerge(base, override) {
  if (override === null || override === undefined) return base;
  if (Array.isArray(override)) return override;
  if (typeof base !== 'object' || typeof override !== 'object' || Array.isArray(base)) {
    return override;
  }
  const result = { ...base };
  for (const key of Object.keys(override)) {
    result[key] = deepMerge(base[key], override[key]);
  }
  return result;
}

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

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => cloneDefaults());
  const [contentSource, setContentSource] = useState('default');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [authToken, setAuthToken] = useState(() => {
    try {
      return localStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });
  const [adminUser, setAdminUser] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Fetch saved content from backend on mount
  const fetchContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content');
      if (res.ok) {
        const data = await res.json();
        if (data.content) {
          setContent(deepMerge(cloneDefaults(), data.content));
          setContentSource(data.source || 'saved');
        } else {
          setContent(cloneDefaults());
          setContentSource('default');
        }
      }
    } catch {
      // Backend offline or static preview — keep defaults cleanly
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  // Verify existing admin token on mount
  useEffect(() => {
    if (!authToken) {
      setIsAuthenticated(false);
      setAdminUser('');
      return;
    }
    let cancelled = false;
    fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${authToken}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data && data.authenticated) {
          setIsAuthenticated(true);
          setAdminUser(data.username || 'admin');
        } else {
          setIsAuthenticated(false);
          setAdminUser('');
          setAuthToken('');
          try { localStorage.removeItem(TOKEN_KEY); } catch {}
        }
      })
      .catch(() => {
        if (!cancelled) setIsAuthenticated(false);
      });
    return () => { cancelled = true; };
  }, [authToken]);

  // Keep document title, meta description & favicon in sync with siteConfig
  useEffect(() => {
    const cfg = content.siteConfig || {};
    if (cfg.seoTitle && typeof document !== 'undefined') {
      document.title = cfg.seoTitle;
    }
    if (cfg.seoDescription && typeof document !== 'undefined') {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', cfg.seoDescription);
    }
    if (cfg.favicon && typeof document !== 'undefined') {
      const link = document.querySelector('link[rel="icon"]');
      if (link) link.setAttribute('href', cfg.favicon);
    }
  }, [content.siteConfig]);

  const updateContent = useCallback((path, value) => {
    setContent((prev) => setByPath(prev, path, value));
  }, []);

  const login = useCallback(async (username, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, message: data.error || 'Invalid credentials.' };
      }
      setAuthToken(data.token);
      setAdminUser(data.username);
      setIsAuthenticated(true);
      try { localStorage.setItem(TOKEN_KEY, data.token); } catch {}
      return { success: true };
    } catch {
      return { success: false, message: 'Cannot reach backend server. Make sure the server is running.' };
    }
  }, []);

  const logout = useCallback(() => {
    setAuthToken('');
    setAdminUser('');
    setIsAuthenticated(false);
    try { localStorage.removeItem(TOKEN_KEY); } catch {}
  }, []);

  const saveContent = useCallback(async (nextContent) => {
    const payload = nextContent || content;
    setIsSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, message: data.error || 'Failed to save changes.' };
      }
      setContent(deepMerge(cloneDefaults(), payload));
      setContentSource(data.savedToTelegram ? 'telegram' : 'local');
      return {
        success: true,
        savedToTelegram: Boolean(data.savedToTelegram),
        savedToLocal: Boolean(data.savedToLocal),
        telegramError: data.telegramError || null,
      };
    } catch {
      return { success: false, message: 'Network error while saving.' };
    } finally {
      setIsSaving(false);
    }
  }, [authToken, content]);

  const resetContent = useCallback(async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/content/reset', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return { success: false, message: data.error || 'Failed to reset.' };
      }
      const defaults = cloneDefaults();
      setContent(defaults);
      setContentSource('default');
      return { success: true, content: defaults };
    } catch {
      return { success: false, message: 'Network error while resetting.' };
    } finally {
      setIsSaving(false);
    }
  }, [authToken]);

  const uploadMedia = useCallback(async (file) => {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
        'X-Filename': encodeURIComponent(file.name || 'upload.bin'),
        Authorization: `Bearer ${authToken}`,
      },
      body: file,
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Media upload failed.');
    }
    return data;
  }, [authToken]);

  return (
    <ContentContext.Provider
      value={{
        content,
        defaultContent: cloneDefaults(),
        setContent,
        updateContent,
        saveContent,
        resetContent,
        fetchContent,
        uploadMedia,
        contentSource,
        isLoading,
        isSaving,
        authToken,
        adminUser,
        isAuthenticated,
        isAdmin: isAuthenticated,
        isEditMode: false,
        login,
        logout,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within ContentProvider');
  }
  return ctx;
}
