import React from 'react';
import { X, ZoomIn, Download } from 'lucide-react';

export default function ImageModal({ imageSrc, onClose }) {
  if (!imageSrc) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click outside backdrop to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Close Button Top Right */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/20 transition-all shadow-2xl"
        aria-label="Close Preview"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Image Container */}
      <div className="relative max-w-5xl max-h-[90vh] w-auto h-auto z-10 flex items-center justify-center">
        <img
          src={imageSrc}
          alt="Full Resolution Preview"
          className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-[#e5c07b]/30"
        />
      </div>

    </div>
  );
}

