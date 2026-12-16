import React, { useRef, useState } from 'react';
import { Upload, Trash2, Loader2, Image as ImageIcon, Film, Music, FolderOpen } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import MediaLibraryModal from './MediaLibraryModal';

const MAX_BYTES = 20 * 1024 * 1024; // 20MB Telegram Bot API getFile limit

export default function MediaField({
  label,
  value = '',
  onChange,
  mediaType = 'image', // 'image' | 'video' | 'audio'
  helpText = '',
  allowClear = true,
}) {
  const { uploadMedia } = useContent();
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [error, setError] = useState('');

  const accept =
    mediaType === 'video'
      ? 'video/*'
      : mediaType === 'audio'
      ? 'audio/*'
      : 'image/*';

  const isTelegramAsset = typeof value === 'string' && value.startsWith('/api/media/');

  const handleFileChange = async (e) => {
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
      const res = await uploadMedia(file);
      onChange(res.url);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label className="block text-xs font-semibold text-[#1d2327]">{label}</label>
          {value && (
            <span
              className={`text-[11px] px-2 py-0.5 rounded border ${
                isTelegramAsset
                  ? 'bg-[#edfaef] text-[#007017] border-[#b8e6bf]'
                  : 'bg-[#f6f7f7] text-[#50575e] border-[#dcdcde]'
              }`}
            >
              {isTelegramAsset ? 'Cloud Media' : 'Default / Local Asset'}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 items-start p-3 bg-[#f6f7f7] border border-[#dcdcde] rounded">
        {/* Preview */}
        <div className="w-full sm:w-36 shrink-0">
          {value ? (
            mediaType === 'video' ? (
              <video
                key={value}
                src={value}
                controls
                muted
                className="w-full h-24 object-contain bg-black rounded border border-[#dcdcde]"
              />
            ) : mediaType === 'audio' ? (
              <div className="p-2 bg-white rounded border border-[#dcdcde] flex flex-col items-center gap-1.5">
                <Music className="w-5 h-5 text-[#50575e]" />
                <audio key={value} src={value} controls className="w-full h-8" />
              </div>
            ) : (
              <div className="w-full h-24 bg-white rounded border border-[#dcdcde] flex items-center justify-center overflow-hidden">
                <img
                  src={value}
                  alt={label || 'Media preview'}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            )
          ) : (
            <div className="w-full h-24 bg-white rounded border border-dashed border-[#c3c4c7] flex flex-col items-center justify-center text-[#646970] text-xs gap-1">
              {mediaType === 'video' ? (
                <Film className="w-5 h-5" />
              ) : mediaType === 'audio' ? (
                <Music className="w-5 h-5" />
              ) : (
                <ImageIcon className="w-5 h-5" />
              )}
              <span>No media</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/media/... or /api/media/..."
            className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1]"
          />

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-[#f0f0f1] text-[#2271b1] border border-[#2271b1] rounded transition-colors disabled:opacity-60 cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setLibraryOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-[#f0f0f1] text-[#1d2327] border border-[#8c8f94] rounded transition-colors cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Media Library</span>
            </button>

            {allowClear && value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#b32d2e] hover:bg-[#fcf0f1] border border-[#dcdcde] rounded transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>

          {helpText && <p className="text-[11px] text-[#646970]">{helpText}</p>}
          {error && <p className="text-[11px] text-[#d63638] font-medium">{error}</p>}
        </div>
      </div>
      <MediaLibraryModal
        isOpen={libraryOpen}
        onClose={() => setLibraryOpen(false)}
        onConfirm={(url) => onChange(url)}
        initialUrl={value || ''}
        mediaType={mediaType}
      />
    </div>
  );
}
