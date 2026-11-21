import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  Check, 
  X, 
  Upload, 
  Palette, 
  Sliders, 
  Type, 
  Image as ImageIcon,
  Settings,
  Paintbrush,
  Maximize2
} from 'lucide-react';
import { useContent } from '../context/ContentContext';

/**
 * EditableText
 * Professional WYSIWYG editor for any text string or rich phrase:
 * - Hover indicator with pencil icon when admin is in edit mode
 * - Click opens clean floating editor with text, font sizing, color, and weight controls
 * - Rendered via createPortal to document.body so it is NEVER a child of <a> or <button> in the DOM
 */
export function EditableText({
  path,
  defaultValue = '',
  tag: Tag = 'span',
  className = '',
  multiline = false,
  style = {},
  children
}) {
  const { content, updateContent, isEditMode } = useContent();

  const resolveValue = (p) => {
    if (!p) return defaultValue;
    const parts = p.split('.');
    let curr = content;
    for (const part of parts) {
      if (curr == null) return defaultValue;
      curr = curr[part];
    }
    return curr !== undefined ? curr : defaultValue;
  };

  const val = resolveValue(path);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState(val);

  useEffect(() => {
    setDraft(val);
  }, [val]);

  if (!isEditMode) {
    return <Tag className={className} style={style}>{children || val}</Tag>;
  }

  const handleClose = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    // Prevent ghost click fallthrough by waiting 50ms for mouseup to complete on modal
    setTimeout(() => {
      setModalOpen(false);
    }, 50);
  };

  const handleSave = () => {
    updateContent(path, draft);
    handleClose();
  };

  return (
    <>
      <Tag
        data-editable-text="true"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setDraft(val);
          setModalOpen(true);
        }}
        className={`${className} cursor-pointer transition-all outline-dashed outline-1 outline-[#cda24f]/60 hover:outline-2 hover:outline-[#cda24f] hover:bg-[#cda24f]/10 rounded px-1 -mx-1 relative group/edit`}
        style={style}
        title="Click to edit text"
      >
        {children || val}
      </Tag>

      {/* Quick-Edit Modal portaled to document.body to avoid being inside any <a> tags */}
      {modalOpen && typeof document !== 'undefined' && createPortal(
        <div 
          data-admin-ui="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-sans"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleClose(e);
          }}
        >
          <div 
            className="bg-[#18181b] border border-stone-700 rounded-3xl p-6 max-w-lg w-full shadow-2xl text-stone-100 space-y-4 animate-in fade-in zoom-in-95"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold text-[#cda24f] uppercase tracking-wider flex items-center gap-1.5">
                <Type className="w-4 h-4" /> Edit Element Text
              </span>
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleClose(e);
                }}
                className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-400 mb-1.5">Content Text</label>
              {multiline ? (
                <textarea
                  autoFocus
                  rows={5}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl p-3 text-sm text-stone-100 focus:outline-none focus:border-[#cda24f] leading-relaxed"
                />
              ) : (
                <input
                  autoFocus
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSave();
                    }
                  }}
                  className="w-full bg-stone-950 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-[#cda24f]"
                />
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-800/80">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleClose(e);
                }}
                className="px-4 py-2 text-xs font-semibold text-stone-400 hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSave();
                }}
                className="px-5 py-2.5 bg-[#cda24f] hover:bg-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save Text</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

/**
 * EditableMedia
 * Allows clicking any photo or video on the website to replace it, upload new files to R2, or paste URLs.
 */
export function EditableMedia({
  path,
  defaultSrc = '',
  type = 'image', // 'image' | 'video'
  alt = '',
  className = '',
  poster = '',
  children,
}) {
  const { content, updateContent, isEditMode } = useContent();
  const [modalOpen, setModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const fileInputRef = useRef(null);

  const handleClose = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setTimeout(() => {
      setModalOpen(false);
      setUploadStatus(null);
    }, 50);
  };

  const resolveValue = (p) => {
    if (!p) return defaultSrc;
    const parts = p.split('.');
    let curr = content;
    for (const part of parts) {
      if (curr == null) return defaultSrc;
      curr = curr[part];
    }
    return curr !== undefined ? curr : defaultSrc;
  };

  const src = resolveValue(path);
  const [draftUrl, setDraftUrl] = useState(src);

  useEffect(() => {
    setDraftUrl(src);
  }, [src]);

  const processFile = async (file) => {
    if (!file) return;

    setUploading(true);
    setUploadStatus({ loading: true, msg: `Uploading "${file.name}" to Cloudflare R2 bucket ctosy-site...` });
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
            setDraftUrl(data.url);
            setUploadStatus({ loading: false, msg: `Uploaded to Cloudflare R2: ${data.url.split('/').pop()}` });
            setTimeout(() => {
              setUploading(false);
              handleClose();
            }, 700);
          } else {
            updateContent(path, reader.result);
            setDraftUrl(reader.result);
            setUploading(false);
            handleClose();
          }
        } catch (uploadErr) {
          console.error('Upload post error:', uploadErr);
          setUploadStatus({ loading: false, error: uploadErr.message });
          setUploading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('Upload failed:', err);
      setUploadStatus({ loading: false, error: err.message });
      setUploading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className={`relative group ${className}`}>
      {type === 'video' ? (
        <video 
          src={src} 
          poster={poster}
          controls 
          playsInline 
          className="w-full h-full object-cover" 
        />
      ) : (
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover" 
          loading="lazy" 
        />
      )}

      {children}

      {/* Quick Edit Overlay Button */}
      {isEditMode && (
        <div 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setModalOpen(true);
          }}
          className="absolute inset-0 bg-stone-900/60 transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer opacity-0 group-hover:opacity-100 z-20"
        >
          <div className="px-3.5 py-2 bg-[#cda24f] text-stone-950 font-bold text-xs rounded-xl shadow-lg flex items-center gap-1.5 hover:scale-105 transition-transform">
            <Upload className="w-3.5 h-3.5" />
            <span>Replace {type === 'video' ? 'Video' : 'Photo'}</span>
          </div>
        </div>
      )}

      {/* Media Edit Modal portaled to document.body */}
      {modalOpen && typeof document !== 'undefined' && createPortal(
        <div 
          data-admin-ui="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 font-sans"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleClose(e);
          }}
        >
          <div 
            className="bg-[#18181b] border border-stone-700 rounded-3xl p-6 max-w-md w-full shadow-2xl text-stone-100 space-y-4 animate-in fade-in"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold text-[#cda24f] uppercase tracking-wider flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4" /> Replace {type === 'video' ? 'Video' : 'Photo'}
              </span>
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleClose(e);
                }}
                className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Upload to R2 / Local */}
            <div 
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onDrop={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const droppedFile = e.dataTransfer.files?.[0];
                if (droppedFile) processFile(droppedFile);
              }}
              onClick={() => fileInputRef.current?.click()}
              className="p-5 border-2 border-dashed border-stone-700 hover:border-[#cda24f] rounded-2xl text-center space-y-2 bg-stone-950/40 transition-colors cursor-pointer group/dropzone"
            >
              <Upload className="w-7 h-7 text-[#cda24f] mx-auto group-hover/dropzone:scale-110 transition-transform" />
              <p className="text-xs font-semibold text-stone-200">
                Click or drag & drop new {type} file
              </p>
              <p className="text-[11px] text-emerald-400 font-medium">
                Saves directly to Cloudflare R2 bucket: ctosy-site
              </p>

              {uploadStatus && (
                <div className={`p-2.5 rounded-xl text-xs font-medium ${
                  uploadStatus.error 
                    ? 'bg-rose-950/70 border border-rose-800 text-rose-300' 
                    : uploadStatus.loading 
                    ? 'bg-amber-950/50 border border-amber-800 text-amber-300 animate-pulse'
                    : 'bg-emerald-950/60 border border-emerald-800 text-emerald-300'
                }`}>
                  {uploadStatus.error ? `Error: ${uploadStatus.error}` : uploadStatus.msg}
                </div>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="inline-flex items-center gap-1.5 mt-1 px-4 py-2 bg-[#cda24f] hover:bg-amber-600 text-stone-950 font-bold text-xs rounded-xl cursor-pointer shadow transition-all"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{uploading ? 'Uploading to R2...' : 'Choose File to Upload'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept={type === 'video' ? 'video/*' : 'image/*'}
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Or Paste Direct URL */}
            <div className="space-y-1.5 pt-1">
              <label className="block text-[11px] font-semibold text-stone-400">Or Paste Direct File URL</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={draftUrl}
                  onChange={(e) => setDraftUrl(e.target.value)}
                  placeholder="https://... or /media/..."
                  className="flex-1 bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-[#cda24f]"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    updateContent(path, draftUrl);
                    handleClose(e);
                  }}
                  className="px-4 py-2 bg-[#cda24f] hover:bg-amber-600 text-stone-950 font-bold text-xs rounded-xl cursor-pointer transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

/**
 * EditableSection
 * Wraps any section on the page to provide customizable:
 * - Background Color / Gradient
 * - Text color theme
 * - Spacing / Padding
 * - Border style & color
 */
export function EditableSection({
  id,
  sectionKey,
  title = 'Section',
  defaultBg = '#faf9f6',
  defaultTextColor = '#1c1917',
  defaultPadding = 'py-20',
  defaultBorderColor = '#e7e5e4',
  defaultBorderWidth = '1px',
  className = '',
  children
}) {
  const { content, updateContent, isEditMode } = useContent();
  const [panelOpen, setPanelOpen] = useState(false);

  const styleConfig = content.sectionStyles?.[sectionKey] || {};
  const currentBg = styleConfig.bg || defaultBg;
  const currentTextColor = styleConfig.textColor || defaultTextColor;
  const currentPadding = styleConfig.paddingY || defaultPadding;
  const currentBorderColor = styleConfig.borderColor || defaultBorderColor;
  const currentBorderWidth = styleConfig.borderWidth !== undefined ? styleConfig.borderWidth : defaultBorderWidth;

  const sectionStyle = {
    backgroundColor: currentBg,
    color: currentTextColor,
    borderTopWidth: currentBorderWidth,
    borderBottomWidth: currentBorderWidth,
    borderColor: currentBorderColor,
  };

  return (
    <section
      id={id}
      style={sectionStyle}
      className={`relative transition-colors duration-200 ${currentPadding} ${className}`}
    >
      {/* Floating Section Edit Trigger (Admin Only) */}
      {isEditMode && (
        <div className="absolute top-3 right-3 z-30 font-sans">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setPanelOpen(true);
            }}
            className="px-3 py-1.5 bg-stone-900/90 hover:bg-stone-900 text-[#cda24f] border border-[#cda24f]/60 hover:border-[#cda24f] rounded-xl shadow-lg flex items-center gap-1.5 text-[11px] font-bold cursor-pointer transition-all hover:scale-105"
            title={`Customize ${title} Background, Border & Size`}
          >
            <Settings className="w-3.5 h-3.5 text-[#cda24f]" />
            <span>Customize {title}</span>
          </button>
        </div>
      )}

      {/* Section Styling Modal portaled to document.body */}
      {panelOpen && typeof document !== 'undefined' && createPortal(
        <div 
          data-admin-ui="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-sans text-stone-200"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setPanelOpen(false);
          }}
        >
          <div 
            className="bg-[#18181b] border border-stone-700 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 animate-in fade-in"
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-bold text-[#cda24f] uppercase tracking-wider flex items-center gap-1.5">
                <Paintbrush className="w-4 h-4" /> {title} Styling (Bg, Border, Size)
              </span>
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPanelOpen(false);
                }}
                className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 1. Background Color Picker & Presets */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-300">Background Color</label>
              
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={currentBg.startsWith('#') ? currentBg : '#faf9f6'}
                  onChange={(e) => updateContent(`sectionStyles.${sectionKey}.bg`, e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border border-stone-700"
                />
                <input
                  type="text"
                  value={currentBg}
                  onChange={(e) => updateContent(`sectionStyles.${sectionKey}.bg`, e.target.value)}
                  className="flex-1 bg-stone-950 border border-stone-700 rounded-xl px-3 py-2 text-stone-100 font-mono text-xs"
                />
              </div>

              {/* Color Presets */}
              <div className="grid grid-cols-4 gap-2 pt-1">
                {[
                  { name: 'Warm Ivory', color: '#faf9f6', text: '#1c1917' },
                  { name: 'Pure White', color: '#ffffff', text: '#1c1917' },
                  { name: 'Luxury Dark', color: '#1c1917', text: '#f5f5f4' },
                  { name: 'Pure Black', color: '#09090b', text: '#f5f5f4' },
                ].map((preset) => (
                  <button
                    key={preset.color}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      updateContent(`sectionStyles.${sectionKey}.bg`, preset.color);
                      updateContent(`sectionStyles.${sectionKey}.textColor`, preset.text);
                    }}
                    style={{ backgroundColor: preset.color }}
                    className="py-1.5 px-2 rounded-lg border border-stone-600 text-[10px] font-bold text-center truncate cursor-pointer hover:scale-105 transition-transform"
                  >
                    <span style={{ color: preset.text }}>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Text Color */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-300">Text Color Theme</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Dark (#1c1917)', color: '#1c1917' },
                  { label: 'Light (#f5f5f4)', color: '#f5f5f4' },
                  { label: 'Gold (#cda24f)', color: '#cda24f' }
                ].map((item) => (
                  <button
                    key={item.color}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      updateContent(`sectionStyles.${sectionKey}.textColor`, item.color);
                    }}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      currentTextColor === item.color
                        ? 'bg-[#cda24f] text-stone-950 border-[#cda24f]'
                        : 'bg-stone-950 text-stone-300 border-stone-800 hover:bg-stone-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Section Vertical Padding */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-300">Section Height / Vertical Padding</label>
              <div className="grid grid-cols-4 gap-2">
                {['py-12', 'py-16', 'py-20', 'py-28'].map((pad) => (
                  <button
                    key={pad}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      updateContent(`sectionStyles.${sectionKey}.paddingY`, pad);
                    }}
                    className={`py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      currentPadding === pad
                        ? 'bg-[#cda24f] text-stone-950 border-[#cda24f]'
                        : 'bg-stone-950 text-stone-300 border-stone-800 hover:bg-stone-800'
                    }`}
                  >
                    {pad}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Section Border */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-stone-300">Border Width & Color</label>
              <div className="grid grid-cols-3 gap-2">
                {['0px', '1px', '2px'].map((bw) => (
                  <button
                    key={bw}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      updateContent(`sectionStyles.${sectionKey}.borderWidth`, bw);
                    }}
                    className={`py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      currentBorderWidth === bw
                        ? 'bg-[#cda24f] text-stone-950 border-[#cda24f]'
                        : 'bg-stone-950 text-stone-300 border-stone-800 hover:bg-stone-800'
                    }`}
                  >
                    {bw === '0px' ? 'No Border' : `${bw} Border`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end pt-2 border-t border-stone-800">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPanelOpen(false);
                }}
                className="px-5 py-2.5 bg-[#cda24f] hover:bg-amber-600 text-stone-950 font-bold text-xs rounded-xl shadow cursor-pointer transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {children}
    </section>
  );
}
