import {
  CANONICAL_ORIGIN,
  getCanonicalUrl,
  LANG_META,
  SUPPORTED_LANGS,
  SupportedLang,
} from '../config/site';
import { TranslationBundle } from './i18nTypes';
import { TRANSLATIONS_PART1 } from './translationsPart1';
import { TRANSLATIONS_PART2 } from './translationsPart2';

export type { TranslationBundle } from './i18nTypes';

export const TRANSLATIONS: Record<SupportedLang, TranslationBundle> = {
  ...TRANSLATIONS_PART1,
  ...TRANSLATIONS_PART2,
};

const LANG_STORAGE_KEY = 'roofsolarcue_lang_v1';

export function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  return Boolean(value && (SUPPORTED_LANGS as readonly string[]).includes(value));
}

export function detectInitialLanguage(): SupportedLang {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang')?.toLowerCase();
  if (isSupportedLang(urlLang)) {
    return urlLang;
  }

  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLang(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of navLangs) {
    if (!raw) continue;
    const base = raw.toLowerCase().split(/[-_]/)[0];
    if (isSupportedLang(base)) {
      return base;
    }
  }

  return 'en';
}

export function persistLanguagePreference(lang: SupportedLang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore
  }
}

export function syncUrlLanguageParam(lang: SupportedLang): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (lang === 'en') {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', lang);
  }
  window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
}

export function syncSeoAndDocumentMeta(lang: SupportedLang): void {
  if (typeof document === 'undefined') return;

  const t = TRANSLATIONS[lang];
  const meta = LANG_META[lang];
  const canonicalHref = getCanonicalUrl(lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;
  document.title = t.seoTitle;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMetaContent('meta[name="description"]', t.seoDescription);
  setMetaContent('meta[property="og:url"]', canonicalHref);
  setMetaContent('meta[property="og:title"]', t.seoTitle);
  setMetaContent('meta[property="og:description"]', t.seoDescription);
  setMetaContent('meta[name="twitter:title"]', t.seoTitle);
  setMetaContent('meta[name="twitter:description"]', t.seoDescription);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', canonicalHref);
  }

  // Ensure x-default and all 10 hreflang links strictly reference CANONICAL_ORIGIN
  const xDefaultEl = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
  if (xDefaultEl) {
    xDefaultEl.setAttribute('href', `${CANONICAL_ORIGIN}/`);
  }
  for (const code of SUPPORTED_LANGS) {
    const altEl = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
    if (altEl) {
      altEl.setAttribute('href', getCanonicalUrl(code));
    }
  }

  // Update dynamic JSON-LD (WebApplication + HowTo + FAQPage)
  const jsonLdEl = document.getElementById('roofsolarcue-jsonld');
  if (jsonLdEl) {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: t.seoTitle,
          url: canonicalHref,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          inLanguage: lang,
          description: t.seoDescription,
          isAccessibleForFree: true,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'HowTo',
          name: t.heroTitle,
          description: t.heroSubtitle,
          inLanguage: lang,
          step: [
            {
              '@type': 'HowToStep',
              position: 1,
              name: `${t.labelMonthlyConsumption} & ${t.labelSolarPower}`,
              text: `${t.labelMonthlyConsumption}, ${t.labelSolarPower}, ${t.labelBatteryCapacity}`,
            },
            {
              '@type': 'HowToStep',
              position: 2,
              name: `${t.labelRoofTilt}, ${t.labelRoofOrientation} & ${t.labelShadingLevel}`,
              text: `${t.labelRoofTilt}, ${t.labelRoofOrientation}, ${t.labelShadingLevel}`,
            },
            {
              '@type': 'HowToStep',
              position: 3,
              name: t.shareSectionTitle,
              text: `${t.shareWhatsAppBtn} / ${t.shareCopyLinkBtn}`,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: t.faqItems.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    };
    jsonLdEl.textContent = JSON.stringify(jsonLd);
  }
}
