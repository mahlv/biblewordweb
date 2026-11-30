import { en, type Dict } from './en';
import { pt } from './pt';
import { BASE_PATH } from '../config';

export const defaultLang = 'en';
export const dictionaries = { en, pt } satisfies Record<string, Dict>;
export type Lang = keyof typeof dictionaries;
export const langs = Object.keys(dictionaries) as Lang[];
export const otherLangs = langs.filter((l) => l !== defaultLang);

export const getDict = (lang: Lang): Dict => dictionaries[lang];

export type PageKey = '' | 'privacy' | 'terms' | 'support';

/** Site-relative URL (honours BASE_PATH) for a page in a language. Always ends with a slash. */
export function pagePath(lang: Lang, page: PageKey = ''): string {
  const base = BASE_PATH.endsWith('/') ? BASE_PATH : BASE_PATH + '/';
  const parts = [lang === defaultLang ? '' : lang, page].filter(Boolean).join('/');
  return base + (parts ? parts + '/' : '');
}

export function absoluteUrl(path: string, site: string | URL): string {
  return new URL(path, site).toString();
}
