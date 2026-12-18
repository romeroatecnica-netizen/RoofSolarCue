import { CANONICAL_URL, getCanonicalUrl, PARENT_SITE_URL } from '../config/seo';
import {
  LANG_META,
  LEGAL_PAGE_KEYS,
  LegalPageKey,
  SUPPORTED_LANGS,
  SupportedLang,
} from '../config/site';
import { TranslationBundle } from './i18nTypes';
import { LEGAL_TRANSLATIONS } from './legalTranslations';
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

export function isLegalPageKey(value: string | null | undefined): value is LegalPageKey {
  return Boolean(value && (LEGAL_PAGE_KEYS as readonly string[]).includes(value));
}

export function detectInitialPage(): LegalPageKey | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const rawPage = params.get('page')?.toLowerCase();
  return isLegalPageKey(rawPage) ? rawPage : null;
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

/**
 * Keeps the browser URL clean without injecting ?lang= or ?page= query parameters.
 * Preserves the #c= scenario fragment on the main simulator view and clears it on legal views.
 */
export function syncBrowserUrlParams(
  _lang: SupportedLang,
  page: LegalPageKey | null,
  push = false
): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.delete('lang');
  url.searchParams.delete('page');
  if (page !== null) {
    url.hash = '';
  }
  const nextUrl = `${url.pathname}${url.search}${url.hash}`;
  if (push) {
    window.history.pushState({ page }, '', nextUrl);
  } else {
    window.history.replaceState({ page }, '', nextUrl);
  }
}

export function syncSeoAndDocumentMeta(
  lang: SupportedLang,
  page: LegalPageKey | null = null
): void {
  if (typeof document === 'undefined') return;

  const t = TRANSLATIONS[lang];
  const legalT = LEGAL_TRANSLATIONS[lang];
  const meta = LANG_META[lang];
  const canonicalHref = getCanonicalUrl();

  let pageTitle = t.seoTitle;
  let pageDesc = t.seoDescription;

  if (page === 'about') {
    pageTitle = `${legalT.aboutPage.title} | RoofSolarCue`;
    pageDesc = legalT.aboutPage.subtitle;
  } else if (page === 'privacy') {
    pageTitle = `${legalT.privacyPage.title} | RoofSolarCue`;
    pageDesc = legalT.privacyPage.subtitle;
  } else if (page === 'cookies') {
    pageTitle = `${legalT.cookiesPage.title} | RoofSolarCue`;
    pageDesc = legalT.cookiesPage.subtitle;
  } else if (page === 'legal') {
    pageTitle = `${legalT.legalPage.title} | RoofSolarCue`;
    pageDesc = legalT.legalPage.subtitle;
  } else if (page === 'contact') {
    pageTitle = `${legalT.contactPage.title} | RoofSolarCue`;
    pageDesc = legalT.contactPage.subtitle;
  }

  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;
  document.title = pageTitle;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMetaContent('meta[name="description"]', pageDesc);
  setMetaContent('meta[property="og:url"]', canonicalHref);
  setMetaContent('meta[property="og:title"]', pageTitle);
  setMetaContent('meta[property="og:description"]', pageDesc);
  setMetaContent('meta[name="twitter:title"]', pageTitle);
  setMetaContent('meta[name="twitter:description"]', pageDesc);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', canonicalHref);
  }

  // Keep x-default and all hreflang links fixed on the exact canonical URL without query parameters
  const xDefaultEl = document.querySelector('link[rel="alternate"][hreflang="x-default"]');
  if (xDefaultEl) {
    xDefaultEl.setAttribute('href', CANONICAL_URL);
  }
  for (const code of SUPPORTED_LANGS) {
    const altEl = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
    if (altEl) {
      altEl.setAttribute('href', CANONICAL_URL);
    }
  }

  // Update dynamic JSON-LD (WebApplication + HowTo + FAQPage) pointing strictly to CANONICAL_URL
  const jsonLdEl = document.getElementById('roofsolarcue-jsonld');
  if (jsonLdEl) {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          '@id': `${CANONICAL_URL}#app`,
          name: t.seoTitle,
          url: CANONICAL_URL,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': CANONICAL_URL,
          },
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          inLanguage: lang,
          description: t.seoDescription,
          isAccessibleForFree: true,
          publisher: {
            '@type': 'Organization',
            name: 'Bastelar Digital',
            url: PARENT_SITE_URL,
          },
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
          },
        },
        {
          '@type': 'HowTo',
          '@id': `${CANONICAL_URL}#howto`,
          name: t.heroTitle,
          description: t.heroSubtitle,
          url: CANONICAL_URL,
          mainEntityOfPage: CANONICAL_URL,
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
          '@id': `${CANONICAL_URL}#faq`,
          url: CANONICAL_URL,
          mainEntityOfPage: CANONICAL_URL,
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
