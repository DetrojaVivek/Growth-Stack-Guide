import React from 'react';
import { Terminal, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import CopyCommandButton from './CopyCommandButton';

export interface WorkflowStepItem {
  title: string;
  description: string;
  commandOrPrompt?: string;
  snippetLabel?: string;
  humanCheck?: string;
}

interface WorkflowStepBlockProps {
  title: string;
  subtitle?: string;
  beforeAfter?: { before: string; after: string };
  prerequisites?: string[];
  steps: WorkflowStepItem[];
}

export default function WorkflowStepBlock({
  title,
  subtitle,
  beforeAfter,
  prerequisites,
  steps,
}: WorkflowStepBlockProps) {
  return (
    <section
      aria-label={title}
      className="my-8 p-5 sm:p-7 rounded-3xl bg-white border border-[var(--border-color)] shadow-[var(--shadow-sm)] text-left space-y-6"
    >
      {/* Header */}
      <div className="space-y-1.5 border-b border-[var(--border-color)] pb-4">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#99F6E4]">
          <Terminal className="w-3 h-3" />
          <span>Repeatable Workflow</span>
        </span>
        <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-[var(--text-dark)] leading-tight pt-1">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Before vs After Strip */}
      {beforeAfter && (
        <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center text-xs">
          <div className="sm:col-span-5 p-3.5 rounded-2xl bg-[#FFF5F5] border border-[#FED7D7] space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#991B1B] block">
              Manual / Before
            </span>
            <p className="text-slate-700 leading-relaxed">{beforeAfter.before}</p>
          </div>
          <div className="hidden sm:flex sm:col-span-1 items-center justify-center text-[var(--purple-main)]">
            <ArrowRight className="w-4 h-4" />
          </div>
          <div className="sm:col-span-5 p-3.5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#065F46] block">
              Automated / After
            </span>
            <p className="text-slate-800 font-medium leading-relaxed">{beforeAfter.after}</p>
          </div>
        </div>
      )}

      {/* Prerequisites */}
      {prerequisites && prerequisites.length > 0 && (
        <div className="p-4 rounded-2xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-dark)] block">
            Prerequisites
          </span>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
            {prerequisites.map((req) => (
              <li key={req} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] flex-shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Ordered Steps */}
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F2] border border-[var(--border-color)] space-y-3"
          >
            <div className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-[var(--purple-main)] text-white font-heading font-extrabold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                {index + 1}
              </span>
              <div className="space-y-1 min-w-0 flex-1">
                <h4 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>

            {step.commandOrPrompt && (
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
                <div className="flex items-center justify-between px-3.5 py-1.5 bg-[#141829] border-b border-white/10">
                  <span className="text-[11px] font-mono text-slate-300 font-semibold">
                    {step.snippetLabel || 'Command / Prompt'}
                  </span>
                  <CopyCommandButton text={step.commandOrPrompt} label="Copy" />
                </div>
                <pre className="p-3.5 text-xs font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
                  <code>{step.commandOrPrompt}</code>
                </pre>
              </div>
            )}

            {step.humanCheck && (
              <div className="flex items-start gap-2 text-xs text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-3">
                <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong>Human Check:</strong> {step.humanCheck}
                </span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
