/**
 * Single place for every owner-editable constant.
 * Replace the bracketed placeholders below before publishing.
 * The legal pages (src/content/legal/**) use these values at build time.
 */

// ---- Placeholders the owner must fill (see README) ----
export const COMPANY_NAME = 'Dropnet';
export const CONTACT_EMAIL = 'contato@dropnet.com.br';
/** Per-language values, because the wording differs (e.g. "Brazil" / "Brasil"). */
export const GOVERNING_LAW: Record<string, string> = { en: 'Brazil', pt: 'Brasil' };
/** Date the legal texts take effect, written as it should read in each language. */
export const EFFECTIVE_DATE: Record<string, string> = { en: 'November 30, 2026', pt: '30 de novembro de 2026' };

// ---- Store links ----
export const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=br.com.dropnet.bibleword';
/** Leave empty until the iOS app is live: the App Store badge is hidden when empty. */
export const APP_STORE_URL = '';

// ---- Site ----
/** Public origin of the deployed site (no trailing slash). TODO: set the real domain. */
export const SITE_URL = process.env.SITE_URL ?? 'https://bible-word.com';
/** Sub-path when hosting on GitHub Pages project sites, e.g. "/bible-word". Use "/" for a custom domain. */
export const BASE_PATH = process.env.BASE_PATH ?? '/';

export const APP_NAME = 'Bible Word';
export const APP_STORE_TITLE = 'Bible Word: AI Study & Notes';
export const ANDROID_PACKAGE = 'br.com.dropnet.bibleword';

/** Values injected into the legal Markdown (the literal bracket tokens in the texts are replaced). */
export const legalTokens = (lang: string): Record<string, string> => ({
  '[COMPANY NAME]': COMPANY_NAME,
  '[CONTACT EMAIL]': CONTACT_EMAIL,
  '[COUNTRY / GOVERNING LAW]': GOVERNING_LAW[lang],
  '[EFFECTIVE DATE]': EFFECTIVE_DATE[lang],
});
