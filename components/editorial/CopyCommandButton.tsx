'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyCommandButtonProps {
  text: string;
  label?: string;
  className?: string;
}

export default function CopyCommandButton({
  text,
  label = 'Copy',
  className = '',
}: CopyCommandButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-yellow)] ${
        copied
          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
          : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/10'
      } ${className}`}
    >
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}
