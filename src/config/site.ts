export const CANONICAL_ORIGIN = 'https://bastelar.com/g/roofsolarcue';
export const OPERATOR_DOMAIN = 'bastelar.com';
export const CONTACT_EMAIL = 'contacto@bastelar.com';

export type SupportedLang =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type LegalPageKey = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export const LEGAL_PAGE_KEYS: readonly LegalPageKey[] = [
  'about',
  'privacy',
  'cookies',
  'legal',
  'contact',
] as const;

export const SUPPORTED_LANGS: readonly SupportedLang[] = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export const LANG_META: Record<
  SupportedLang,
  { label: string; nativeName: string; dir: 'ltr' | 'rtl' }
> = {
  en: { label: 'EN', nativeName: 'English', dir: 'ltr' },
  es: { label: 'ES', nativeName: 'Español', dir: 'ltr' },
  fr: { label: 'FR', nativeName: 'Français', dir: 'ltr' },
  de: { label: 'DE', nativeName: 'Deutsch', dir: 'ltr' },
  pt: { label: 'PT', nativeName: 'Português', dir: 'ltr' },
  ar: { label: 'AR', nativeName: 'العربية', dir: 'rtl' },
  hi: { label: 'HI', nativeName: 'हिन्दी', dir: 'ltr' },
  ru: { label: 'RU', nativeName: 'Русский', dir: 'ltr' },
  zh: { label: 'ZH', nativeName: '中文', dir: 'ltr' },
  ja: { label: 'JA', nativeName: '日本語', dir: 'ltr' },
};

export function getCanonicalUrl(lang: SupportedLang, page?: LegalPageKey | null): string {
  const url = new URL(`${CANONICAL_ORIGIN}/`);
  if (lang !== 'en') {
    url.searchParams.set('lang', lang);
  }
  if (page) {
    url.searchParams.set('page', page);
  }
  return url.toString();
}
