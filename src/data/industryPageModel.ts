import type { LucideIcon } from 'lucide-react';
import type { IndustryKey } from '../industryTypes';
import type { ProductKey } from '../productTypes';

export type IndustryChallenge = {
  title: string;
  body: string;
  impact?: string;
  solution: {
    title: string;
    body: string;
  };
};

export type IndustryPersona = {
  role: string;
  goal: string;
};

export type IndustryWorkflowStep = {
  title: string;
  description: string;
};

export type IndustryProductFit = {
  productKey: ProductKey;
  title: string;
  summary: string;
  bullets: string[];
};

export type IndustryScenario = {
  title: string;
  /** What this use case means in practice (shown beside the image) */
  body: string;
  /** Photo that matches this scenario (not a generic industry gallery) */
  image?: string;
};

export type IndustryFaq = {
  question: string;
  answer: string;
};

export type IndustryStat = {
  value: string;
  label: string;
};

export type IndustryVisuals = {
  /** Shown beside the product chart (3 tiles) */
  productGallery: [string, string, string];
  /** Operations & finance panel */
  ops: string;
};

export type IndustryPageData = {
  key: IndustryKey;
  name: string;
  icon: LucideIcon;
  image: string;
  visuals: IndustryVisuals;
  productSectionTitle: string;
  productSectionLede: string;
  ctaStackHint: string;
  heroEyebrow: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroLede: string;
  heroStats: IndustryStat[];
  audienceHeadline: string;
  audienceBody: string;
  personas: IndustryPersona[];
  challenges: IndustryChallenge[];
  workflowTitle: string;
  workflowLede: string;
  workflowSteps: IndustryWorkflowStep[];
  productFits: IndustryProductFit[];
  opsTitle: string;
  opsBody: string;
  opsBullets: string[];
  scenarios: IndustryScenario[];
  faqs: IndustryFaq[];
};
