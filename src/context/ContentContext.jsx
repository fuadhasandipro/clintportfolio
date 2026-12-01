import React, { createContext, useContext, useState, useEffect } from 'react';
import * as defaultData from '../data/content';

const ContentContext = createContext(null);

const STORAGE_KEY = 'ctosy_site_content_override_v2';
const AUTH_KEY = 'ctosy_admin_token';

export function ContentProvider({ children }) {
  // Initial baseline content from original content.js
  const [content, setContent] = useState(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed._schemaVersion === 2) {
          return parsed;
        }
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (e) {
      console.warn('Failed reading from localStorage', e);
    }
    return defaultData;
  });

  // Admin authentication state
  const [isAdmin, setIsAdmin] = useState(() => {
    return Boolean(localStorage.getItem(AUTH_KEY));
  });
  const [isEditMode, setIsEditMode] = useState(() => {
    return Boolean(localStorage.getItem(AUTH_KEY));
  });

  // Security lock: edit mode is NEVER allowed without authenticated admin session
  useEffect(() => {
    if (!isAdmin) {
      setIsEditMode(false);
    }
  }, [isAdmin]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // { type: 'success'|'error', text: '' }
  const [r2Status, setR2Status] = useState({ connected: false, bucket: '', publicUrl: '' });

  // Check R2 status & Load latest content on mount
  useEffect(() => {
    async function checkR2AndFetchContent() {
      try {
        const r2Res = await fetch('/api/r2-status');
        if (r2Res.ok) {
          const r2Data = await r2Res.json();
          setR2Status(r2Data);
        }
      } catch (e) {
        console.warn('R2 status check skipped:', e);
      }

      try {
        const res = await fetch('/api/content');
        if (res.ok) {
          const json = await res.json();
          if (json.data && json.data._schemaVersion === 2) {
            setContent(prev => ({
              ...defaultData,
              ...prev,
              ...json.data,
              sectionStyles: {
                ...defaultData.sectionStyles,
                ...(prev.sectionStyles || {}),
                ...(json.data.sectionStyles || {})
              }
            }));
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
              ...defaultData,
              ...json.data,
            }));
          }
        }
      } catch (err) {
        console.log('Using local baseline content (API offline or static mode):', err);
      }
    }
    checkR2AndFetchContent();
  }, []);

  // Secret URL trigger: Only show admin prompt if URL ends with #admin or ?admin
  const [showAdminTrigger, setShowAdminTrigger] = useState(false);

  useEffect(() => {
    const checkAdminUrl = () => {
      const isHash = window.location.hash.toLowerCase() === '#admin';
      const isQuery = new URLSearchParams(window.location.search).has('admin');
      if (isHash || isQuery) {
        setShowAdminTrigger(true);
      }
    };
    checkAdminUrl();
    window.addEventListener('hashchange', checkAdminUrl);
    return () => window.removeEventListener('hashchange', checkAdminUrl);
  }, []);

  // When in Edit Mode:
  // 1. Prevent any browser hash navigation or scrolling jumps to #struggles, #booking, etc.
  useEffect(() => {
    if (!isEditMode) return;

    const lockHashToAdmin = () => {
      // If user is editing and an anchor tries to change hash to anything other than #admin, prevent it
      if (window.location.hash && window.location.hash !== '#admin') {
        history.replaceState(null, '', window.location.pathname + '#admin');
      }
    };

    window.addEventListener('hashchange', lockHashToAdmin);
    return () => window.removeEventListener('hashchange', lockHashToAdmin);
  }, [isEditMode]);

  // 2. Intercept and neutralize any interactive button / link clicks across the page
  // so clicking them opens their inline editor instead of jumping/scrolling away
  useEffect(() => {
    if (!isEditMode) return;

    const handlePageClickCapture = (e) => {
      // Allow all clicks inside the admin drawer, admin dialogs, modals, and toolbars
      if (
        e.target.closest('aside') ||
        e.target.closest('[data-admin-ui]') ||
        e.target.closest('[role="dialog"]') ||
        e.target.closest('.fixed.z-50')
      ) {
        return;
      }

      // Check if clicking on an interactive link (<a>) or button (<button>) on the page
      const interactiveEl = e.target.closest('a, button, [role="button"]');
      if (interactiveEl) {
        // Prevent default browser jump/scroll or form submission
        e.preventDefault();
        e.stopPropagation();

        // If the user clicked on the container outside the editable text span (like the padding or icon),
        // trigger the editable text child inside it so the edit modal opens!
        const editableChild = interactiveEl.querySelector('[data-editable-text]');
        if (editableChild && !e.target.closest('[data-editable-text]')) {
          editableChild.click();
        }
      }
    };

    document.addEventListener('click', handlePageClickCapture, true); // true = capture phase
    return () => document.removeEventListener('click', handlePageClickCapture, true);
  }, [isEditMode]);

  // Update a nested key path in content (e.g., 'siteConfig.taglineKicker')
  const updateContent = (path, value) => {
    setContent(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      const parts = path.split('.');
      let current = next;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!current[parts[i]]) current[parts[i]] = {};
        current = current[parts[i]];
      }
      current[parts[parts.length - 1]] = value;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn('Local storage write error:', e);
      }
      return next;
    });
  };

  // Login as admin
  const login = (username, password) => {
    const cleanUser = (username || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    // Secure credentials for Clint McPherson
    if ((cleanUser === 'clint' || cleanUser === 'clintmcpherson') && cleanPass === 'ClintKeratin#2026!Master') {
      const token = btoa(`${cleanUser}:${cleanPass}`);
      localStorage.setItem(AUTH_KEY, token);
      setIsAdmin(true);
      setIsEditMode(true);
      return { success: true };
    }
    return { success: false, message: 'Invalid username or password.' };
  };

  // Logout admin
  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAdmin(false);
    setIsEditMode(false);
  };

  // Save changes to Cloudflare R2
  const saveToCloudflare = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    try {
      const token = localStorage.getItem(AUTH_KEY) || btoa('clint:ClintKeratin#2026!Master');
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ content: { ...content, _schemaVersion: 2 } }),
      });

      const result = await res.json();
      if (res.ok) {
        setSaveStatus({ type: 'success', text: result.message || 'Saved successfully!' });
      } else {
        setSaveStatus({ type: 'error', text: result.error || 'Failed saving to Cloudflare R2' });
      }
    } catch (err) {
      setSaveStatus({ type: 'error', text: err.message || 'Network error saving content' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveStatus(null), 6000);
    }
  };

  // Reset to default design
  const resetToDefault = () => {
    if (window.confirm('Reset all content back to Clint Portfolio default design?')) {
      setContent(defaultData);
      localStorage.removeItem(STORAGE_KEY);
      setSaveStatus({ type: 'success', text: 'Reset to default design!' });
      setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        updateContent,
        isAdmin,
        showAdminTrigger,
        setShowAdminTrigger,
        isEditMode,
        setIsEditMode,
        login,
        logout,
        saveToCloudflare,
        isSaving,
        saveStatus,
        r2Status,
        resetToDefault,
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
