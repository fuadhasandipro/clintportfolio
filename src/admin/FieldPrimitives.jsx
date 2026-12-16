import React from 'react';
import { ChevronUp, ChevronDown, Trash2, Plus } from 'lucide-react';

export function PanelCard({ title, description, actions, children }) {
  return (
    <div className="bg-white border border-[#c3c4c7] rounded">
      {(title || actions) && (
        <div className="px-4 py-3 border-b border-[#dcdcde] flex items-center justify-between gap-3">
          <div>
            {title && <h2 className="text-sm font-semibold text-[#1d2327]">{title}</h2>}
            {description && <p className="text-xs text-[#646970] mt-0.5">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </div>
      )}
      <div className="p-4 space-y-4">{children}</div>
    </div>
  );
}

export function TextField({ label, value = '', onChange, placeholder = '', helpText = '', type = 'text' }) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-semibold text-[#1d2327]">{label}</label>}
      <input
        type={type}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-1.5 text-sm bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1]"
      />
      {helpText && <p className="text-[11px] text-[#646970]">{helpText}</p>}
    </div>
  );
}

export function TextAreaField({ label, value = '', onChange, rows = 3, placeholder = '', helpText = '' }) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-semibold text-[#1d2327]">{label}</label>}
      <textarea
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 text-sm bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1] leading-relaxed"
      />
      {helpText && <p className="text-[11px] text-[#646970]">{helpText}</p>}
    </div>
  );
}

export function ColorField({ label, value = '#000000', onChange }) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-semibold text-[#1d2327]">{label}</label>}
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="w-9 h-8 p-0.5 bg-white border border-[#8c8f94] rounded cursor-pointer shrink-0"
        />
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-2.5 py-1.5 text-xs font-mono bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1]"
        />
      </div>
    </div>
  );
}

export function ItemToolbar({ index, total, title, onMoveUp, onMoveDown, onRemove }) {
  return (
    <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#dcdcde]">
      <span className="text-xs font-semibold text-[#1d2327]">{title}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={index === 0}
          onClick={onMoveUp}
          title="Move up"
          className="p-1 text-[#50575e] hover:text-[#1d2327] hover:bg-[#f0f0f1] rounded disabled:opacity-30 cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        <button
          type="button"
          disabled={index === total - 1}
          onClick={onMoveDown}
          title="Move down"
          className="p-1 text-[#50575e] hover:text-[#1d2327] hover:bg-[#f0f0f1] rounded disabled:opacity-30 cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onRemove}
          title="Delete item"
          className="p-1 text-[#b32d2e] hover:bg-[#fcf0f1] rounded cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function StringListEditor({ label, items = [], onChange, addLabel = 'Add Option' }) {
  const update = (idx, val) => {
    const next = [...items];
    next[idx] = val;
    onChange(next);
  };
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));
  const add = () => onChange([...items, '']);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-[#1d2327]">{label}</label>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#2271b1] hover:bg-[#f0f6fc] border border-[#2271b1] rounded cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{addLabel}</span>
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => update(idx, e.target.value)}
              className="flex-1 px-3 py-1.5 text-sm bg-white border border-[#8c8f94] rounded focus:outline-none focus:border-[#2271b1]"
            />
            <button
              type="button"
              onClick={() => remove(idx)}
              className="p-1.5 text-[#b32d2e] hover:bg-[#fcf0f1] border border-[#dcdcde] rounded cursor-pointer"
              title="Remove"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
