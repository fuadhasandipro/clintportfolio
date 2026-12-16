import React, { useState } from 'react';
import { Lock, ArrowLeft } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function AdminLogin({ onBackToSite }) {
  const { login } = useContent();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await login(username, password);
    setSubmitting(false);
    if (!res.success) {
      setError(res.message || 'Invalid username or password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f0f1] text-[#1d2327] font-sans flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="w-11 h-11 rounded bg-[#1d2327] text-white flex items-center justify-center mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-semibold text-[#1d2327]">Site Admin</h1>
          <p className="text-xs text-[#646970] mt-1">Sign in to manage portfolio content</p>
        </div>

        <div className="bg-white border border-[#c3c4c7] rounded p-6 shadow-xs">
          {error && (
            <div className="mb-4 px-3 py-2.5 bg-[#fcf0f1] border-l-4 border-[#d63638] text-xs text-[#1d2327]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-xs font-medium text-[#1d2327] mb-1">
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1]"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-medium text-[#1d2327] mb-1">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2 px-4 bg-[#2271b1] hover:bg-[#135e96] disabled:opacity-60 text-white text-sm font-medium rounded transition-colors cursor-pointer"
            >
              {submitting ? 'Signing in...' : 'Log In'}
            </button>
          </form>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#50575e]">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1 hover:text-[#2271b1] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to website</span>
          </button>
          <span className="text-[11px] text-[#646970]">Credentials: admin-credentials.txt</span>
        </div>
      </div>
    </div>
  );
}
