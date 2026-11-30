import type { Lang } from './index';
import * as privacyEn from '../legal/en/privacy.md';
import * as termsEn from '../legal/en/terms.md';
import * as privacyPt from '../legal/pt/privacy.md';
import * as termsPt from '../legal/pt/terms.md';

export const legalDocs = {
  en: { privacy: privacyEn, terms: termsEn },
  pt: { privacy: privacyPt, terms: termsPt },
} satisfies Record<Lang, Record<'privacy' | 'terms', unknown>>;
