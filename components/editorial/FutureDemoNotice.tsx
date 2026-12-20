import React from 'react';
import { FlaskConical, CheckCircle2, Clock, ExternalLink } from 'lucide-react';

interface FutureDemoNoticeProps {
  projectTitle: string;
  stageLabel: string;
  sourceLabel: string;
  sourceUrl: string;
  worksToday: string[];
  stillExperimental: string[];
  timelineNote?: string;
}

export default function FutureDemoNotice({
  projectTitle,
  stageLabel,
  sourceLabel,
  sourceUrl,
  worksToday,
  stillExperimental,
  timelineNote,
}: FutureDemoNoticeProps) {
  return (
    <aside
      aria-label={`${projectTitle} Demo Status`}
      className="my-8 p-5 sm:p-7 rounded-3xl bg-[#F5F3FF] border border-[#DDD6FE] text-left space-y-5 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#DDD6FE] pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-[#5B21B6] border border-[#DDD6FE]">
              <FlaskConical className="w-3 h-3" />
              <span>Early Demo Analysis</span>
            </span>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EDE9FE] text-[#4C1D95]">
              {stageLabel}
            </span>
          </div>
          <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[var(--text-dark)]">
            {projectTitle}: Reality Check
          </h3>
        </div>

        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FAF8F2] border border-[#C4B5FD] text-[#5B21B6] text-xs font-bold flex-shrink-0 self-start transition-colors"
        >
          <span>{sourceLabel}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-2xl bg-white border border-[#BBF7D0] space-y-2">
          <span className="font-extrabold uppercase tracking-wider text-[#065F46] block">
            Available / Demonstrated Today
          </span>
          <ul className="space-y-1.5 text-slate-700">
            {worksToday.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#FDE68A] space-y-2">
          <span className="font-extrabold uppercase tracking-wider text-[#92400E] block">
            Still Experimental / Unproven
          </span>
          <ul className="space-y-1.5 text-slate-700">
            {stillExperimental.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-[#D97706] flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {timelineNote && (
        <p className="text-xs text-slate-700 leading-relaxed pt-1">
          <strong className="text-[#4C1D95]">Practical Takeaway:</strong> {timelineNote}
        </p>
      )}
    </aside>
  );
}
