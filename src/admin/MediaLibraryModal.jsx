import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Upload,
  Search,
  Check,
  Trash2,
  Loader2,
  Film,
  Music,
  Image as ImageIcon,
  Copy,
  RefreshCw,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';

const MAX_BYTES = 20 * 1024 * 1024;

function classifyUrl(url = '', mimeType = '') {
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType.startsWith('audio/')) return 'audio';
  if (mimeType.startsWith('image/')) return 'image';
  const lower = url.toLowerCase();
  if (/\.(mp4|webm|mov|m4v)(\?|$)/.test(lower)) return 'video';
  if (/\.(mp3|wav|ogg|m4a)(\?|$)/.test(lower)) return 'audio';
  return 'image';
}

function formatBytes(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function collectDefaultMedia(obj, found = new Map()) {
  if (!obj) return found;
  if (typeof obj === 'string') {
    if (obj.startsWith('/media/') && !found.has(obj)) {
      const fileName = obj.split('/').pop() || obj;
      found.set(obj, {
        fileId: obj,
        url: obj,
        fileName,
        mimeType: '',
        kind: classifyUrl(obj),
        isLocal: true,
      });
    }
    return found;
  }
  if (Array.isArray(obj)) {
    obj.forEach((v) => collectDefaultMedia(v, found));
    return found;
  }
  if (typeof obj === 'object') {
    Object.values(obj).forEach((v) => collectDefaultMedia(v, found));
  }
  return found;
}

export function MediaLibraryBrowser({
  mediaType = 'all', // 'all' | 'image' | 'video' | 'audio'
  selectedUrl = '',
  onSelect,
  mode = 'picker', // 'picker' | 'manager'
}) {
  const { authToken, uploadMedia, defaultContent } = useContent();
  const [tab, setTab] = useState('uploaded'); // 'uploaded' | 'site'
  const [typeFilter, setTypeFilter] = useState(mediaType);
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [copiedUrl, setCopiedUrl] = useState('');
  const fileInputRef = useRef(null);

  const siteAssets = useMemo(() => {
    return Array.from(collectDefaultMedia(defaultContent).values());
  }, [defaultContent]);

  const fetchLibrary = async () => {
    if (!authToken) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/media-library', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) throw new Error('Failed to load media library.');
      const data = await res.json();
      const mapped = (data.items || []).map((i) => ({
        ...i,
        kind: classifyUrl(i.fileName || i.url, i.mimeType || ''),
      }));
      setItems(mapped);
    } catch (err) {
      setError(err.message || 'Could not load media library.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLibrary();
  }, [authToken]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');

    if (file.size > MAX_BYTES) {
      setError('File exceeds 20 MB limit. Please compress it first.');
      return;
    }

    setUploading(true);
    try {
      const uploaded = await uploadMedia(file);
      const entry = {
        ...uploaded,
        kind: classifyUrl(uploaded.fileName || uploaded.url, uploaded.mimeType || ''),
        uploadedAt: new Date().toISOString(),
      };
      setItems((prev) => [entry, ...prev.filter((i) => i.url !== entry.url)]);
      setTab('uploaded');
      if (onSelect) onSelect(entry.url);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (e, fileId) => {
    e.stopPropagation();
    if (!window.confirm('Remove this item from the media library list?')) return;
    try {
      const res = await fetch(`/api/media-library/${encodeURIComponent(fileId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        setItems((prev) => prev.filter((i) => i.fileId !== fileId));
      }
    } catch {
      setError('Failed to remove item.');
    }
  };

  const handleCopy = (e, url) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(''), 1800);
  };

  const sourceList = tab === 'uploaded' ? items : siteAssets;
  const filtered = sourceList.filter((item) => {
    if (typeFilter !== 'all' && item.kind !== typeFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (item.fileName || '').toLowerCase().includes(q) || (item.url || '').toLowerCase().includes(q);
    }
    return true;
  });

  const acceptAttr =
    typeFilter === 'video'
      ? 'video/*'
      : typeFilter === 'audio'
      ? 'audio/*'
      : typeFilter === 'image'
      ? 'image/*'
      : 'image/*,video/*,audio/*';

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="px-4 py-3 bg-[#f6f7f7] border-b border-[#dcdcde] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTab('uploaded')}
            className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
              tab === 'uploaded'
                ? 'bg-[#2271b1] text-white border-[#2271b1]'
                : 'bg-white text-[#1d2327] border-[#c3c4c7] hover:bg-[#f0f0f1]'
            }`}
          >
            Uploaded Media ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('site')}
            className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
              tab === 'site'
                ? 'bg-[#2271b1] text-white border-[#2271b1]'
                : 'bg-white text-[#1d2327] border-[#c3c4c7] hover:bg-[#f0f0f1]'
            }`}
          >
            Site Assets ({siteAssets.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#646970] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search files..."
              className="pl-8 pr-2.5 py-1.5 text-xs bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1] w-40 sm:w-48"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-2.5 py-1.5 text-xs bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1]"
          >
            <option value="all">All Types</option>
            <option value="image">Images</option>
            <option value="video">Videos</option>
            <option value="audio">Audio</option>
          </select>

          <button
            type="button"
            onClick={fetchLibrary}
            title="Refresh library"
            className="p-1.5 bg-white hover:bg-[#f0f0f1] border border-[#8c8f94] rounded text-[#1d2327] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept={acceptAttr}
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#2271b1] hover:bg-[#135e96] text-white rounded disabled:opacity-60 cursor-pointer"
          >
            {uploading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="w-3.5 h-3.5" />
                <span>Upload New</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="mx-4 mt-3 px-3 py-2 bg-[#fcf0f1] border-l-4 border-[#d63638] text-xs text-[#1d2327]">
          {error}
        </div>
      )}

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {loading && tab === 'uploaded' ? (
          <div className="py-16 flex items-center justify-center gap-2 text-xs text-[#646970]">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading media library...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center space-y-2 text-[#646970]">
            <ImageIcon className="w-8 h-8 mx-auto text-[#c3c4c7]" />
            <p className="text-xs font-medium text-[#1d2327]">No media found</p>
            <p className="text-xs">
              {tab === 'uploaded'
                ? 'Upload your first file using the "Upload New" button above, or switch to Site Assets.'
                : 'No matching files in this category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {filtered.map((item) => {
              const isSelected = selectedUrl === item.url;
              return (
                <div
                  key={item.url}
                  onClick={() => onSelect && onSelect(item.url)}
                  className={`group relative bg-white rounded border overflow-hidden transition-colors ${
                    onSelect ? 'cursor-pointer' : ''
                  } ${
                    isSelected
                      ? 'border-[#2271b1] ring-2 ring-[#2271b1]'
                      : 'border-[#c3c4c7] hover:border-[#2271b1]'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="h-32 bg-[#f0f0f1] flex items-center justify-center overflow-hidden relative">
                    {item.kind === 'video' ? (
                      <div className="w-full h-full bg-black flex items-center justify-center relative">
                        <video
                          src={item.url}
                          muted
                          preload="metadata"
                          className="w-full h-full object-contain"
                        />
                        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-black/75 text-white text-[10px] rounded inline-flex items-center gap-1">
                          <Film className="w-3 h-3" /> Video
                        </span>
                      </div>
                    ) : item.kind === 'audio' ? (
                      <div className="flex flex-col items-center gap-1.5 text-[#50575e] px-2">
                        <Music className="w-7 h-7" />
                        <span className="text-[11px] font-medium">Audio File</span>
                      </div>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.fileName}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    )}

                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#2271b1] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  {/* Metadata Footer */}
                  <div className="p-2 border-t border-[#dcdcde] flex items-center justify-between gap-1.5 bg-white">
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[#1d2327] truncate" title={item.fileName}>
                        {item.fileName}
                      </div>
                      {item.fileSize > 0 && (
                        <div className="text-[10px] text-[#646970]">{formatBytes(item.fileSize)}</div>
                      )}
                    </div>

                    <div className="flex items-center gap-0.5 shrink-0">
                      {mode === 'manager' && (
                        <button
                          type="button"
                          onClick={(e) => handleCopy(e, item.url)}
                          title="Copy URL"
                          className="p-1 text-[#50575e] hover:text-[#2271b1] hover:bg-[#f0f0f1] rounded cursor-pointer"
                        >
                          {copiedUrl === item.url ? (
                            <Check className="w-3.5 h-3.5 text-[#00a32a]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                      {tab === 'uploaded' && (
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, item.fileId)}
                          title="Remove from library"
                          className="p-1 text-[#b32d2e] hover:bg-[#fcf0f1] rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MediaLibraryModal({
  isOpen,
  onClose,
  onConfirm,
  initialUrl = '',
  mediaType = 'image',
}) {
  const [selected, setSelected] = useState(initialUrl);

  useEffect(() => {
    if (isOpen) setSelected(initialUrl);
  }, [isOpen, initialUrl]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 sm:p-6 font-sans">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl h-[82vh] bg-white border border-[#c3c4c7] rounded shadow-xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 border-b border-[#c3c4c7] flex items-center justify-between bg-white shrink-0">
          <h2 className="text-sm font-semibold text-[#1d2327]">Select or Upload Media</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#50575e] hover:text-[#1d2327] rounded cursor-pointer"
            aria-label="Close media library"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Browser */}
        <div className="flex-1 min-h-0">
          <MediaLibraryBrowser
            mediaType={mediaType}
            selectedUrl={selected}
            onSelect={setSelected}
            mode="picker"
          />
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-[#c3c4c7] bg-[#f6f7f7] flex items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-[#50575e] truncate">
            {selected ? (
              <span>
                Selected: <span className="font-mono text-[#1d2327]">{selected}</span>
              </span>
            ) : (
              <span>Click any file to select it</span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs font-medium text-[#1d2327] bg-white hover:bg-[#f0f0f1] border border-[#8c8f94] rounded cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!selected}
              onClick={() => {
                onConfirm(selected);
                onClose();
              }}
              className="px-4 py-1.5 text-xs font-medium text-white bg-[#2271b1] hover:bg-[#135e96] disabled:opacity-50 rounded cursor-pointer"
            >
              Use Selected Media
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
