import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';

/**
 * AdminEditorToolbar
 * Handles the secret authentication gate:
 * - Hidden from regular visitors
 * - Opens login modal ONLY when #admin or ?admin is accessed
 * - Credentials configured in .env and ContentContext
 */
export default function AdminEditorToolbar() {
  const { 
    isAdmin, 
    showAdminTrigger, 
    setShowAdminTrigger,
    login 
  } = useContent();

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Auto open login modal when secret URL is visited
  useEffect(() => {
    if (showAdminTrigger && !isAdmin) {
      setLoginModalOpen(true);
    }
  }, [showAdminTrigger, isAdmin]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');
    const res = login(username, password);
    if (res.success) {
      setLoginModalOpen(false);
    } else {
      setLoginError(res.message);
    }
  };

  // Completely invisible to public visitors. Only visible if authenticated OR secret URL accessed
  if (!showAdminTrigger && !isAdmin) {
    return null;
  }

  return (
    <>
      {/* Admin Login Modal (Triggered ONLY via #admin or ?admin) */}
      {loginModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-stone-900 shadow-2xl space-y-5 border border-stone-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#cda24f]" />
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Client Admin Login
                </h3>
              </div>
              <button 
                onClick={() => {
                  setLoginModalOpen(false);
                  setShowAdminTrigger(false);
                  if (window.location.hash === '#admin') {
                    history.replaceState(null, '', window.location.pathname);
                  }
                }}
                className="text-stone-400 hover:text-stone-700 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-stone-600">
              Enter your credentials to unlock the frontend editor for all text, photos, and colors.
            </p>

            {loginError && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs font-semibold">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#cda24f]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#cda24f]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLoginModalOpen(false);
                    setShowAdminTrigger(false);
                    if (window.location.hash === '#admin') {
                      history.replaceState(null, '', window.location.pathname);
                    }
                  }}
                  className="px-4 py-2.5 text-stone-600 hover:text-stone-900 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#cda24f] hover:bg-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Enter Editor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
