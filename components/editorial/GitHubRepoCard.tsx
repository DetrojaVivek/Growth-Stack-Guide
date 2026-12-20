import React from 'react';
import {
  GitBranch,
  Scale,
  Cpu,
  ExternalLink,
  ShieldAlert,
  Wrench,
  Calendar,
} from 'lucide-react';
import CopyCommandButton from './CopyCommandButton';

interface GitHubRepoCardProps {
  repoName: string;
  ownerRepo: string;
  githubUrl: string;
  summary: string;
  license: string;
  stack: string;
  setupDifficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  runMode: 'Local' | 'Cloud' | 'Local & Cloud';
  lastVerified: string;
  quickstartCommand?: string;
  securityNote?: string;
}

const difficultyStyles: Record<GitHubRepoCardProps['setupDifficulty'], string> = {
  Beginner: 'bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]',
  Intermediate: 'bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]',
  Advanced: 'bg-[#FFF5F5] text-[#991B1B] border-[#FECACA]',
};

export default function GitHubRepoCard({
  repoName,
  ownerRepo,
  githubUrl,
  summary,
  license,
  stack,
  setupDifficulty,
  runMode,
  lastVerified,
  quickstartCommand,
  securityNote = 'Review the repository README, license terms, and recent commit activity before running third-party code locally or exposing API keys.',
}: GitHubRepoCardProps) {
  return (
    <section
      aria-label={`${repoName} GitHub Repository Overview`}
      className="my-8 p-5 sm:p-7 rounded-3xl bg-white border border-[var(--border-color)] shadow-[var(--shadow-sm)] text-left space-y-5"
    >
      {/* Top Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] border border-[#C7D2FE]">
              <GitBranch className="w-3 h-3" />
              <span>Open-Source Repository</span>
            </span>
            <span
              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${difficultyStyles[setupDifficulty]}`}
            >
              Setup: {setupDifficulty}
            </span>
          </div>
          <h3 className="font-heading font-extrabold text-lg sm:text-2xl text-[var(--text-dark)] leading-tight">
            {repoName}
          </h3>
          <code className="inline-block text-xs font-mono text-[var(--purple-main)] bg-[var(--purple-light)] px-2 py-0.5 rounded-md">
            {ownerRepo}
          </code>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed pt-1">
            {summary}
          </p>
        </div>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--text-dark)] hover:bg-[#1E2547] text-white text-xs font-bold shadow-xs transition-colors flex-shrink-0 self-start"
        >
          <GitBranch className="w-3.5 h-3.5" />
          <span>View Repository</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Specs Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
            <Scale className="w-3 h-3" />
            <span>License</span>
          </span>
          <span className="font-bold text-[var(--text-dark)] block">{license}</span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
            <Cpu className="w-3 h-3" />
            <span>Stack</span>
          </span>
          <span className="font-bold text-[var(--text-dark)] block truncate">{stack}</span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
            <Wrench className="w-3 h-3" />
            <span>Run Mode</span>
          </span>
          <span className="font-bold text-[var(--text-dark)] block">{runMode}</span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-0.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>Verified</span>
          </span>
          <span className="font-bold text-[var(--text-dark)] block">{lastVerified}</span>
        </div>
      </div>

      {/* Quickstart Command */}
      {quickstartCommand && (
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Quickstart Command
            </span>
            <CopyCommandButton text={quickstartCommand} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{quickstartCommand}</code>
          </pre>
        </div>
      )}

      {/* Security / Privacy Reminder */}
      <div className="p-3.5 rounded-xl bg-[#FFFBF0] border border-[#FDE68A] flex items-start gap-2.5 text-xs text-slate-700">
        <ShieldAlert className="w-4 h-4 text-[#D97706] flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-[#92400E]">Security &amp; License Note:</strong> {securityNote}
        </p>
      </div>
    </section>
  );
}
