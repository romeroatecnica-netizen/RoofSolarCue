export const CANONICAL_ORIGIN = 'https://roofsolarcue.bastelar.com';
export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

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

export function getCanonicalUrl(lang: SupportedLang): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

/**
 * Forces every Amazon affiliate link onto https://www.amazon.es with tag=bastelar-21,
 * regardless of the active UI language or input URL format.
 */
export function buildAmazonEsAffiliateUrl(
  queryOrUrl: string,
  mode: 'search' | 'url' = 'search'
): string {
  if (mode === 'url') {
    try {
      const parsed = new URL(queryOrUrl);
      parsed.protocol = 'https:';
      parsed.hostname = 'www.amazon.es';
      parsed.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
      return parsed.toString();
    } catch {
      // Fallback to search URL on amazon.es if malformed
    }
  }

  const url = new URL('https://www.amazon.es/s');
  url.searchParams.set('k', queryOrUrl.trim());
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}
