import React from 'react';
import { ShieldCheck, CheckCircle2, FileText, FlaskConical } from 'lucide-react';
import type { HandsOnStatus } from '@/lib/types';

interface VerificationBadgeProps {
  status: HandsOnStatus;
  verifiedDate?: string;
  detailed?: boolean;
}

const STATUS_META: Record<
  HandsOnStatus,
  {
    bg: string;
    border: string;
    text: string;
    summary: string;
    Icon: React.ElementType;
  }
> = {
  'Tested Locally': {
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#A7F3D0]',
    text: 'text-[#065F46]',
    summary:
      'Installed and executed locally to confirm setup steps, core behavior, and real limitations.',
    Icon: CheckCircle2,
  },
  'Production Workflow': {
    bg: 'bg-[#EFF6FF]',
    border: 'border-[#BFDBFE]',
    text: 'text-[#1D4ED8]',
    summary:
      'Used inside an active recurring workflow with documented checks, trade-offs, and maintenance notes.',
    Icon: ShieldCheck,
  },
  'Reviewed Docs & Demo': {
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    text: 'text-[#92400E]',
    summary:
      'Analyzed from official documentation, changelogs, and public demos. Not yet stress-tested in a full local workflow.',
    Icon: FileText,
  },
  'Early Demo Analysis': {
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD6FE]',
    text: 'text-[#5B21B6]',
    summary:
      'Research preview or early demonstration. Features and public availability may change before general release.',
    Icon: FlaskConical,
  },
};

export default function VerificationBadge({
  status,
  verifiedDate,
  detailed = false,
}: VerificationBadgeProps) {
  const meta = STATUS_META[status];
  const Icon = meta.Icon;

  if (!detailed) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${meta.bg} ${meta.border} ${meta.text}`}
      >
        <Icon className="w-3.5 h-3.5 flex-shrink-0" />
        <span>{status}</span>
      </span>
    );
  }

  return (
    <div
      className={`p-3.5 sm:p-4 rounded-xl border ${meta.bg} ${meta.border} flex items-start gap-2.5 text-left`}
    >
      <Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${meta.text}`} />
      <div className="space-y-0.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`text-xs font-extrabold uppercase tracking-wider ${meta.text}`}>
            {status}
          </span>
          {verifiedDate && (
            <span className="text-[11px] font-semibold text-slate-600">
              • Verified {verifiedDate}
            </span>
          )}
        </div>
        <p className="text-[11px] sm:text-xs text-slate-700 leading-relaxed">
          {meta.summary}
        </p>
      </div>
    </div>
  );
}
