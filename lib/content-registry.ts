import React from 'react';
import dynamic from 'next/dynamic';
import type { BlogPostMeta, TopicPillarSlug } from '@/lib/types';
import {
  CORNERSTONE_ARTICLES_META,
  onboardingMeta,
  weeklyPlanningMeta,
  crmMeta,
  vsCrmMeta,
  solopreneurOsMeta,
  meetingNotesMeta,
  overdueInvoiceMeta,
  clientRecoveryMeta,
  freelanceFinancesNotionMeta,
  aiWritingToolsMeta,
  freeNotionCrmMeta,
  freelanceClientOnboardingChecklistMeta,
  claudeMemGuideMeta,
  openMontageReviewMeta,
  hyperframesReviewMeta,
  browserUseExplainedMeta,
  superpowersClaudeCodeMeta,
  claudeCodeGithubActionMeta,
  freeAiReelsAntigravityMeta,
  freeLlmApiMeta,
  chatgptPhotoCodesMeta,
  claudeGoogleDriveMeta,
  motionSitesSkillMeta,
  openTvReviewMeta,
  kling45CapCutAnimeMeta,
  nvidiaNocaMeta,
} from '@/data/cornerstone-meta';

// Code-split dynamic imports: each article's heavy JSX is isolated and only loaded on its specific page
const ClientOnboardingArticle = dynamic(() => import('@/content/blog/client-onboarding-system'), { ssr: true });
const AiWeeklyPlanningArticle = dynamic(() => import('@/content/blog/ai-weekly-planning-system'), { ssr: true });
const NotionFreelancerCrmArticle = dynamic(() => import('@/content/blog/notion-freelancer-crm'), { ssr: true });
const NotionVsCrmArticle = dynamic(() => import('@/content/blog/notion-vs-dedicated-crm'), { ssr: true });
const SolopreneurOsArticle = dynamic(() => import('@/content/blog/solopreneur-operations-os'), { ssr: true });
const MeetingNotesArticle = dynamic(() => import('@/content/blog/notion-ai-meeting-notes-action-items'), { ssr: true });
const OverdueInvoiceArticle = dynamic(() => import('@/content/blog/freelance-overdue-invoice-email-scripts'), { ssr: true });
const ClientRecoveryArticle = dynamic(() => import('@/content/blog/freelance-client-recovery-system-30-days'), { ssr: true });
const FreelanceFinancesNotionArticle = dynamic(() => import('@/content/blog/track-freelance-income-expenses-notion'), { ssr: true });
const AiWritingToolsArticle = dynamic(() => import('@/content/blog/best-ai-writing-tools-freelancers-2026'), { ssr: true });
const FreeNotionCrmArticle = dynamic(() => import('@/content/blog/free-notion-crm-for-freelancers'), { ssr: true });
const FreelanceClientOnboardingChecklistArticle = dynamic(() => import('@/content/blog/freelance-client-onboarding-checklist'), { ssr: true });
const ClaudeMemGuideArticle = dynamic(() => import('@/content/blog/claude-mem-github-persistent-memory-guide'), { ssr: true });
const OpenMontageReviewArticle = dynamic(() => import('@/content/blog/openmontage-review'), { ssr: true });
const HyperFramesReviewArticle = dynamic(() => import('@/content/blog/hyperframes-review'), { ssr: true });
const BrowserUseExplainedArticle = dynamic(() => import('@/content/blog/browser-use-explained'), { ssr: true });
const SuperpowersClaudeCodeArticle = dynamic(() => import('@/content/blog/superpowers-claude-code'), { ssr: true });
const ClaudeCodeGitHubActionArticle = dynamic(() => import('@/content/blog/claude-code-github-action'), { ssr: true });
const FreeAiReelsAntigravityArticle = dynamic(() => import('@/content/blog/free-ai-reels-google-antigravity-setup'), { ssr: true });
const FreeLlmApiGuideArticle = dynamic(() => import('@/content/blog/freellmapi-setup-guide-truth'), { ssr: true });
const ChatGptPhotoCodesArticle = dynamic(() => import('@/content/blog/chatgpt-photo-editing-slash-codes'), { ssr: true });
const OrganizeGoogleDriveClaudeArticle = dynamic(() => import('@/content/blog/organize-google-drive-with-claude'), { ssr: true });
const MotionSitesClaudeSkillReviewArticle = dynamic(() => import('@/content/blog/motionsites-claude-skill-review-setup'), { ssr: true });
const OpenTvOpenDesignReviewArticle = dynamic(() => import('@/content/blog/opentv-opendesign-review-free-vs-paid'), { ssr: true });
const Kling45PreviewCapCutAnimeGuide = dynamic(() => import('@/content/blog/kling-4-5-preview-capcut-ai-anime-guide'), { ssr: true });
const NvidiaNocaExplainedArticle = dynamic(() => import('@/content/blog/nvidia-noca-explained-5-locks-agent-safety'), { ssr: true });

export interface RegisteredArticle {
  Component: React.ComponentType;
  meta: BlogPostMeta;
}

export const BLOG_REGISTRY: Record<string, RegisteredArticle> = {
  'nvidia-noca-explained-5-locks-agent-safety': { Component: NvidiaNocaExplainedArticle, meta: nvidiaNocaMeta },
  'kling-4-5-preview-capcut-ai-anime-guide': { Component: Kling45PreviewCapCutAnimeGuide, meta: kling45CapCutAnimeMeta },
  'opentv-opendesign-review-free-vs-paid': { Component: OpenTvOpenDesignReviewArticle, meta: openTvReviewMeta },
  'motionsites-claude-skill-review-setup': { Component: MotionSitesClaudeSkillReviewArticle, meta: motionSitesSkillMeta },
  'organize-google-drive-with-claude': { Component: OrganizeGoogleDriveClaudeArticle, meta: claudeGoogleDriveMeta },
  'chatgpt-photo-editing-slash-codes': { Component: ChatGptPhotoCodesArticle, meta: chatgptPhotoCodesMeta },
  'freellmapi-setup-guide-truth': { Component: FreeLlmApiGuideArticle, meta: freeLlmApiMeta },
  'free-ai-reels-google-antigravity-setup': { Component: FreeAiReelsAntigravityArticle, meta: freeAiReelsAntigravityMeta },
  'claude-code-github-action': { Component: ClaudeCodeGitHubActionArticle, meta: claudeCodeGithubActionMeta },
  'superpowers-claude-code': { Component: SuperpowersClaudeCodeArticle, meta: superpowersClaudeCodeMeta },
  'browser-use-explained': { Component: BrowserUseExplainedArticle, meta: browserUseExplainedMeta },
  'hyperframes-review': { Component: HyperFramesReviewArticle, meta: hyperframesReviewMeta },
  'openmontage-review': { Component: OpenMontageReviewArticle, meta: openMontageReviewMeta },
  'claude-mem-github-persistent-memory-guide': { Component: ClaudeMemGuideArticle, meta: claudeMemGuideMeta },
  'client-onboarding-system': { Component: ClientOnboardingArticle, meta: onboardingMeta },
  'ai-weekly-planning-system': { Component: AiWeeklyPlanningArticle, meta: weeklyPlanningMeta },
  'notion-freelancer-crm': { Component: NotionFreelancerCrmArticle, meta: crmMeta },
  'notion-vs-dedicated-crm': { Component: NotionVsCrmArticle, meta: vsCrmMeta },
  'solopreneur-operations-os': { Component: SolopreneurOsArticle, meta: solopreneurOsMeta },
  'notion-ai-meeting-notes-action-items': { Component: MeetingNotesArticle, meta: meetingNotesMeta },
  'freelance-overdue-invoice-email-scripts': { Component: OverdueInvoiceArticle, meta: overdueInvoiceMeta },
  'freelance-client-recovery-system-30-days': { Component: ClientRecoveryArticle, meta: clientRecoveryMeta },
  'track-freelance-income-expenses-notion': { Component: FreelanceFinancesNotionArticle, meta: freelanceFinancesNotionMeta },
  'best-ai-writing-tools-freelancers-2026': { Component: AiWritingToolsArticle, meta: aiWritingToolsMeta },
  'free-notion-crm-for-freelancers': { Component: FreeNotionCrmArticle, meta: freeNotionCrmMeta },
  'freelance-client-onboarding-checklist': { Component: FreelanceClientOnboardingChecklistArticle, meta: freelanceClientOnboardingChecklistMeta },
};

export function getAllArticles(): BlogPostMeta[] {
  // Return distinct cornerstone articles from decoupled metadata
  return CORNERSTONE_ARTICLES_META;
}

export function getAllRegisteredSlugs(): string[] {
  return Object.keys(BLOG_REGISTRY);
}

export function getArticleBySlug(slug: string): RegisteredArticle | undefined {
  return BLOG_REGISTRY[slug];
}

export function getArticlesByCategory(category: TopicPillarSlug): BlogPostMeta[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getRelatedArticles(currentSlug: string, category: TopicPillarSlug, limit = 3): BlogPostMeta[] {
  const all = getAllArticles();
  const sameCategory = all.filter((a) => a.slug !== currentSlug && a.category === category);
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = all.filter((a) => a.slug !== currentSlug && a.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}
