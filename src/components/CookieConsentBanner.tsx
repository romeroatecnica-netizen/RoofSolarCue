import React, { useEffect, useState } from 'react';
import { ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { HAS_NON_ESSENTIAL_COOKIES } from '../config/seo';
import { LegalPageKey, SupportedLang } from '../config/site';
import { LEGAL_TRANSLATIONS } from '../lib/legalTranslations';

export interface ConsentState {
  essential: true;
  analytics: boolean;
  decidedAt: string;
}

const CONSENT_KEY = 'roofsolarcue_privacy_consent_v1';

interface WindowWithCmp extends Window {
  googlefc?: unknown;
  __tcfapi?: unknown;
}

export function hasExternalCmp(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as WindowWithCmp;
  return Boolean(win.googlefc || win.__tcfapi);
}

const KNOWN_TRACKING_COOKIE_RE = /(?:^|;\s*)(?:_ga|_gid|_gat|_pk_id|_fbp|__utm[a-z])=/i;
const KNOWN_TRACKING_SCRIPT_RE =
  /(?:googletagmanager\.com\/gtag|google-analytics\.com|matomo\.js|plausible\.io\/js)/i;

export function hasActiveNonTechnicalTracking(): boolean {
  if (HAS_NON_ESSENTIAL_COOKIES) return true;
  if (typeof document === 'undefined') return false;
  if (document.cookie && KNOWN_TRACKING_COOKIE_RE.test(document.cookie)) {
    return true;
  }
  const scripts = document.querySelectorAll('script[src]');
  for (let i = 0; i < scripts.length; i++) {
    const src = scripts[i].getAttribute('src') || '';
    if (KNOWN_TRACKING_SCRIPT_RE.test(src)) {
      return true;
    }
  }
  return false;
}

export function loadCookieConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof parsed.analytics !== 'boolean') return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      decidedAt: String(parsed.decidedAt || new Date().toISOString()),
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean): ConsentState {
  const state: ConsentState = {
    essential: true,
    analytics,
    decidedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }
  return state;
}

interface CookieConsentBannerProps {
  lang: SupportedLang;
  isOpen: boolean;
  initialAnalytics: boolean;
  onAutoOpen: () => void;
  onClose: (analytics: boolean) => void;
  onNavigatePage: (page: LegalPageKey) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  lang,
  isOpen,
  initialAnalytics,
  onAutoOpen,
  onClose,
  onNavigatePage,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsAllowed, setAnalyticsAllowed] = useState(initialAnalytics);
  const copy = LEGAL_TRANSLATIONS[lang].banner;

  // Conditional evaluation after a brief delay (1300 ms):
  // - Yield if an external CMP (googlefc / __tcfapi) is detected.
  // - Stay hidden when no analytics or non-technical cookies/scripts are active.
  // - Only open automatically when non-technical tracking is active and no choice is saved yet.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (hasExternalCmp()) return;
      if (!hasActiveNonTechnicalTracking()) return;
      if (loadCookieConsent() !== null) return;
      onAutoOpen();
    }, 1300);
    return () => window.clearTimeout(timer);
  }, [onAutoOpen]);

  useEffect(() => {
    setAnalyticsAllowed(initialAnalytics);
  }, [initialAnalytics]);

  if (!isOpen || hasExternalCmp()) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      className="no-print fixed bottom-0 inset-x-0 z-50 bg-white border-t border-[#CBD5E1] shadow-lg"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1E40AF] shrink-0" aria-hidden="true" />
              <h2 id="cookie-banner-title" className="text-sm font-bold text-[#0F172A]">
                {copy.title}
              </h2>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {copy.description}{' '}
              <button
                type="button"
                onClick={() => onNavigatePage('cookies')}
                className="font-semibold text-[#1E40AF] hover:underline cursor-pointer"
              >
                {copy.policyLinkLabel}
              </button>
            </p>
            <p className="text-[11px] text-[#64748B]">{copy.privacyNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{copy.customize}</span>
            </button>

            <button
              type="button"
              onClick={() => onClose(false)}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copy.rejectNonEssential}
            </button>

            <button
              type="button"
              onClick={() => onClose(true)}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copy.acceptAll}
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="mt-4 pt-4 border-t border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#0F172A]">{copy.essentialLabel}</span>
                <input type="checkbox" checked disabled className="accent-[#059669]" />
              </div>
              <p className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                {copy.essentialDesc}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="consent-analytics-toggle"
                  className="text-xs font-bold text-[#0F172A] cursor-pointer"
                >
                  {copy.optionalLabel}
                </label>
                <input
                  id="consent-analytics-toggle"
                  type="checkbox"
                  checked={analyticsAllowed}
                  onChange={(e) => setAnalyticsAllowed(e.target.checked)}
                  className="accent-[#1E40AF] w-4 h-4 cursor-pointer"
                />
              </div>
              <p className="text-[11px] text-[#475569] mt-1 leading-relaxed">
                {copy.optionalDesc}
              </p>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => onClose(analyticsAllowed)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] transition-colors cursor-pointer"
              >
                {copy.savePreferences}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
