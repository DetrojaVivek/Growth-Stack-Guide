import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Calendar,
  Globe,
  Sparkles,
} from 'lucide-react';
import type { PricingStatus, HandsOnStatus } from '@/lib/types';
import VerificationBadge from './VerificationBadge';

interface ToolVerdictBoxProps {
  name: string;
  verdict: string;
  pricingStatus: PricingStatus;
  pricingDetail: string;
  launchOrUpdateDate: string;
  verifiedDate: string;
  handsOnStatus: HandsOnStatus;
  bestFor: string;
  strengths: string[];
  limitations: string[];
  freeAlternative?: { name: string; url?: string; note?: string };
  officialUrl: string;
  availabilityNote?: string;
}

export default function ToolVerdictBox({
  name,
  verdict,
  pricingStatus,
  pricingDetail,
  launchOrUpdateDate,
  verifiedDate,
  handsOnStatus,
  bestFor,
  strengths,
  limitations,
  freeAlternative,
  officialUrl,
  availabilityNote = 'Check official site for regional availability and current tier limits.',
}: ToolVerdictBoxProps) {
  return (
    <section
      aria-label={`${name} Quick Verdict`}
      className="my-8 p-5 sm:p-7 rounded-3xl bg-white border border-[var(--border-color)] shadow-[var(--shadow-sm)] text-left space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)]">
              <Sparkles className="w-3 h-3" />
              <span>Quick Verdict</span>
            </span>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
              {pricingStatus}
            </span>
            <VerificationBadge status={handsOnStatus} />
          </div>
          <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-[var(--text-dark)] leading-tight">
            {name}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            {verdict}
          </p>
        </div>

        <a
          href={officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] text-xs font-bold shadow-xs transition-colors flex-shrink-0 self-start"
        >
          <span>Official Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Meta Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
            Pricing &amp; Free Tier
          </span>
          <span className="font-semibold text-[var(--text-dark)] block leading-snug">
            {pricingDetail}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Launch / Update</span>
          </span>
          <span className="font-semibold text-[var(--text-dark)] block">
            {launchOrUpdateDate}
          </span>
          <span className="text-[11px] text-[var(--text-muted)] block">
            Verified {verifiedDate}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
            Best For
          </span>
          <span className="font-semibold text-[var(--text-dark)] block leading-snug">
            {bestFor}
          </span>
        </div>
      </div>

      {/* Strengths & Limitations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#065F46] block">
            What Stands Out
          </span>
          <ul className="space-y-1.5 text-xs text-slate-800">
            {strengths.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFBF0] border border-[#FDE68A] space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#92400E] block">
            Honest Limitations
          </span>
          <ul className="space-y-1.5 text-xs text-slate-800">
            {limitations.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Free / OSS Alternative & Global Availability */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[var(--border-color)] text-xs">
        {freeAlternative ? (
          <p className="text-slate-700 leading-relaxed">
            <strong className="text-[var(--text-dark)]">Free / Open-Source Alternative:</strong>{' '}
            {freeAlternative.url ? (
              <a
                href={freeAlternative.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--purple-main)] hover:underline"
              >
                {freeAlternative.name}
              </a>
            ) : (
              <span className="font-bold text-[var(--text-dark)]">{freeAlternative.name}</span>
            )}
            {freeAlternative.note ? ` — ${freeAlternative.note}` : ''}
          </p>
        ) : (
          <span />
        )}
        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] flex-shrink-0">
          <Globe className="w-3.5 h-3.5" />
          <span>{availabilityNote}</span>
        </span>
      </div>
    </section>
  );
}
