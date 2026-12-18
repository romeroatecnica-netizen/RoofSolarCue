import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Globe,
  MessageCircle,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  CookieConsentBanner,
  loadCookieConsent,
  saveCookieConsent,
} from './components/CookieConsentBanner';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { EquipmentSpecsAndGuide } from './components/EquipmentSpecsAndGuide';
import { LegalPageView } from './components/LegalPageView';
import { PaybackChartSvg } from './components/PaybackChartSvg';
import { RelatedToolsSection } from './components/RelatedToolsSection';
import { RoofSolarCueSvg } from './components/RoofSolarCueSvg';
import { SavedScenariosPanel } from './components/SavedScenariosPanel';
import { SimulatorControls } from './components/SimulatorControls';
import {
  CANONICAL_URL,
  CONTACT_EMAIL,
  HAS_NON_ESSENTIAL_COOKIES,
  PARENT_SITE_URL,
  PRIVACY_POLICY_URL,
} from './config/seo';
import {
  LANG_META,
  LegalPageKey,
  SUPPORTED_LANGS,
  SupportedLang,
} from './config/site';
import { EQUIPMENT_TRANSLATIONS } from './lib/equipmentTranslations';
import {
  detectInitialLanguage,
  detectInitialPage,
  persistLanguagePreference,
  syncBrowserUrlParams,
  syncSeoAndDocumentMeta,
  TRANSLATIONS,
} from './lib/i18n';
import { LEGAL_TRANSLATIONS } from './lib/legalTranslations';
import {
  buildShareablePageUrl,
  buildWhatsAppShareUrl,
  decodeScenarioFromHash,
  encodeScenarioToHash,
} from './lib/shareUrl';
import {
  DEFAULT_INPUTS,
  formatCurrency,
  runSolarSimulation,
  SolarInputs,
} from './lib/solarEngine';
import {
  loadSavedScenarios,
  loadWorkspaceNotes,
  persistSavedScenarios,
  persistWorkspaceNotes,
  SavedScenario,
} from './lib/storage';

const MILESTONE_YEARS = [1, 3, 5, 10, 15, 20, 25];

export default function App() {
  const [lang, setLang] = useState<SupportedLang>(() => detectInitialLanguage());
  const [activePage, setActivePage] = useState<LegalPageKey | null>(() => detectInitialPage());
  const [loadedFromShare, setLoadedFromShare] = useState<boolean>(false);
  const [sharedLabel, setSharedLabel] = useState<string | undefined>(undefined);
  const [cookieConsent, setCookieConsent] = useState(() => loadCookieConsent());
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(false);

  const [inputs, setInputs] = useState<SolarInputs>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const decoded = decodeScenarioFromHash(window.location.hash);
      if (decoded) {
        return decoded.inputs;
      }
    }
    return DEFAULT_INPUTS;
  });

  const [scenarios, setScenarios] = useState<SavedScenario[]>(() => loadSavedScenarios());
  const [notes, setNotes] = useState<string>(() => loadWorkspaceNotes());
  const [compareScenarioId, setCompareScenarioId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Detect if initial URL contained a #c= hash
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const decoded = decodeScenarioFromHash(window.location.hash);
      if (decoded) {
        setLoadedFromShare(true);
        setSharedLabel(decoded.label);
      }
    }
  }, []);

  // Listen for hash changes or browser popstate
  useEffect(() => {
    const handleHashChange = () => {
      const decoded = decodeScenarioFromHash(window.location.hash);
      if (decoded) {
        setInputs(decoded.inputs);
        setLoadedFromShare(true);
        setSharedLabel(decoded.label);
      }
    };
    const handlePopState = (event: PopStateEvent) => {
      const statePage = (event.state as { page?: LegalPageKey | null } | null)?.page;
      setActivePage(statePage !== undefined ? statePage : detectInitialPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Synchronize SEO metadata, dir="rtl" for Arabic, canonical, hreflang, and JSON-LD
  useEffect(() => {
    syncSeoAndDocumentMeta(lang, activePage);
    persistLanguagePreference(lang);
  }, [lang, activePage]);

  // Keep URL #c= hash smoothly updated when on simulator view
  useEffect(() => {
    if (typeof window === 'undefined' || activePage !== null) return;
    const hash = encodeScenarioToHash(inputs);
    const url = new URL(window.location.href);
    if (url.hash !== hash) {
      window.history.replaceState(null, '', `${url.pathname}${url.search}${hash}`);
    }
  }, [inputs, activePage]);

  const t = TRANSLATIONS[lang];
  const legalT = LEGAL_TRANSLATIONS[lang];
  const simulation = useMemo(() => runSolarSimulation(inputs), [inputs]);

  const handleLanguageChange = (nextLang: SupportedLang) => {
    setLang(nextLang);
    syncBrowserUrlParams(nextLang, activePage);
  };

  const navigateToPage = (page: LegalPageKey | null, sectionId?: string) => {
    setActivePage(page);
    syncBrowserUrlParams(lang, page, true);
    if (page !== null) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  const handleAutoOpenCookieBanner = useCallback(() => {
    setCookieBannerOpen(true);
  }, []);

  const handleSaveCookieConsent = (analytics: boolean) => {
    const saved = saveCookieConsent(analytics);
    setCookieConsent(saved);
    setCookieBannerOpen(false);
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    setLoadedFromShare(false);
    setSharedLabel(undefined);
  };

  const shareUrl = useMemo(
    () => buildShareablePageUrl(inputs, lang),
    [inputs, lang]
  );

  const whatsAppUrl = useMemo(
    () =>
      buildWhatsAppShareUrl(
        simulation,
        shareUrl,
        t.shareWhatsAppTemplateTitle,
        t.unitYears
      ),
    [simulation, shareUrl, t.shareWhatsAppTemplateTitle, t.unitYears]
  );

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // Fallback copy via temporary input
      const temp = document.createElement('input');
      temp.value = shareUrl;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  const handleNotesChange = (nextNotes: string) => {
    setNotes(nextNotes);
    persistWorkspaceNotes(nextNotes);
  };

  const handleSaveScenario = (name: string, scenarioNotes: string) => {
    const newItem: SavedScenario = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      notes: scenarioNotes,
      createdAt: new Date().toISOString(),
      inputs,
    };
    const next = [newItem, ...scenarios];
    setScenarios(next);
    persistSavedScenarios(next);
  };

  const handleDeleteScenario = (id: string) => {
    const next = scenarios.filter((s) => s.id !== id);
    setScenarios(next);
    persistSavedScenarios(next);
    if (compareScenarioId === id) {
      setCompareScenarioId(null);
    }
  };

  const handleImportBundle = (data: {
    activeInputs?: SolarInputs;
    notes?: string;
    scenarios: SavedScenario[];
  }) => {
    if (data.activeInputs) setInputs(data.activeInputs);
    if (typeof data.notes === 'string') {
      setNotes(data.notes);
      persistWorkspaceNotes(data.notes);
    }
    if (data.scenarios.length > 0) {
      const merged = [...data.scenarios, ...scenarios].slice(0, 50);
      setScenarios(merged);
      persistSavedScenarios(merged);
    }
  };

  const { withBattery, withoutBattery } = simulation;
  const fmtInt = (n: number) => Math.round(n).toLocaleString('en-US');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Top Bar: Parent Catalog Link + Wordmark — Nav Links — Primary Action */}
      <header className="no-print bg-white border-b border-[#E2E8F0] sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0">
            <a
              href={PARENT_SITE_URL}
              title={legalT.nav.backToCatalog}
              aria-label={legalT.nav.backToCatalog}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden xl:inline">{legalT.nav.backToCatalog}</span>
              <span className="xl:hidden">{legalT.nav.catalogShort}</span>
            </a>
            <span className="h-4 w-px bg-[#E2E8F0] shrink-0" aria-hidden="true" />
            <a
              href={CANONICAL_URL}
              onClick={(e) => {
                e.preventDefault();
                navigateToPage(null, 'simulator');
              }}
              className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
            >
              RoofSolarCue
            </a>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#475569]"
          >
            <a
              href="#simulator"
              onClick={(e) => {
                if (activePage !== null) {
                  e.preventDefault();
                  navigateToPage(null, 'simulator');
                }
              }}
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {t.navSimulator}
            </a>
            <a
              href="#comparison"
              onClick={(e) => {
                if (activePage !== null) {
                  e.preventDefault();
                  navigateToPage(null, 'comparison');
                }
              }}
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {t.navComparison}
            </a>
            <a
              href="#equipment-guide"
              onClick={(e) => {
                if (activePage !== null) {
                  e.preventDefault();
                  navigateToPage(null, 'equipment-guide');
                }
              }}
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {EQUIPMENT_TRANSLATIONS[lang].navEquipment}
            </a>
            <a
              href="#saved"
              onClick={(e) => {
                if (activePage !== null) {
                  e.preventDefault();
                  navigateToPage(null, 'saved');
                }
              }}
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {t.navSaved}
            </a>
            <a
              href="#guide"
              onClick={(e) => {
                if (activePage !== null) {
                  e.preventDefault();
                  navigateToPage(null, 'guide');
                }
              }}
              className="hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
            >
              {t.navGuide}
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.navPrintCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Print-Only Engineering Report Header */}
      <div className="print-only max-w-[1200px] mx-auto px-4 pt-2 pb-4 border-b border-[#CBD5E1] mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-xl font-bold text-[#0F172A]">{t.printReportHeader}</h1>
          <span className="text-xs font-mono-tabular text-[#475569]">
            {t.printGeneratedOn} {new Date().toISOString().slice(0, 10)}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-3 mt-3 text-xs font-mono-tabular">
          <div>
            <span className="text-[#475569]">{t.labelMonthlyConsumption}: </span>
            <strong>{inputs.monthlyConsumptionKwh} {t.unitKwhMonth}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.labelSolarPower}: </span>
            <strong>{inputs.solarPowerKwp.toFixed(1)} {t.unitKwp}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.labelBatteryCapacity}: </span>
            <strong>{inputs.batteryCapacityKwh.toFixed(1)} {t.unitKwh}</strong>
          </div>
          <div>
            <span className="text-[#475569]">{t.labelRoofTilt}: </span>
            <strong>{inputs.roofTiltDeg}° · {t.orientations[inputs.roofOrientation]} · {t.shadings[inputs.shadingLevel]}</strong>
          </div>
        </div>
      </div>

      <main className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1">
        {activePage !== null ? (
          <LegalPageView
            page={activePage}
            lang={lang}
            canManageCookies={HAS_NON_ESSENTIAL_COOKIES}
            onBackToSimulator={() => navigateToPage(null)}
            onOpenCookieSettings={() => setCookieBannerOpen(true)}
            onNavigatePage={(p) => navigateToPage(p)}
          />
        ) : (
          <>
        {/* Hero Header + 10-Language Selector */}
        <section id="simulator" className="no-print mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <p className="text-xs font-semibold tracking-wide text-[#1E40AF]">
              {t.heroEyebrow}
            </p>

            {/* Instant 10-language switcher */}
            <div className="inline-flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1">
              <Globe className="w-3.5 h-3.5 text-[#1E40AF] shrink-0" aria-hidden="true" />
              <label htmlFor="lang-select" className="sr-only">
                Language
              </label>
              <select
                id="lang-select"
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as SupportedLang)}
                className="bg-transparent text-xs font-semibold text-[#0F172A] focus:outline-none cursor-pointer"
              >
                {SUPPORTED_LANGS.map((code) => (
                  <option key={code} value={code}>
                    {LANG_META[code].nativeName} ({LANG_META[code].label})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight max-w-4xl [text-wrap:balance]">
            {t.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#475569] mt-2 max-w-3xl leading-relaxed">
            {t.heroSubtitle}
          </p>

          {loadedFromShare && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs sm:text-sm text-[#1E3A8A]">
              <span className="font-medium">
                {t.sharedBannerTitle}
                {sharedLabel ? ` — ${sharedLabel}` : ''}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.sharedBannerReset}</span>
              </button>
            </div>
          )}
        </section>

        {/* Primary 2-Column Simulator Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Parameter Controls */}
          <div className="lg:col-span-4">
            <SimulatorControls
              inputs={inputs}
              onChange={setInputs}
              onReset={handleReset}
              t={t}
            />
          </div>

          {/* Right Column: KPIs + RoofSolarCueSvg + WhatsApp / URL Share */}
          <div className="lg:col-span-8 space-y-5">
            {/* 4-Column Tabular KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 print-break-avoid">
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 print-surface">
                <div className="text-xs font-medium text-[#475569] truncate">
                  {t.kpiAnnualSavings}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#059669] font-mono-tabular mt-1">
                  {formatCurrency(withBattery.annualTotalSavings, inputs.currency, 0)}
                </div>
                <div className="text-[11px] text-[#64748B] font-mono-tabular mt-1 truncate">
                  {t.kpiNoBatteryCompare} {formatCurrency(withoutBattery.annualTotalSavings, inputs.currency, 0)}
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 print-surface">
                <div className="text-xs font-medium text-[#475569] truncate">
                  {t.kpiPaybackYears}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#1E40AF] font-mono-tabular mt-1">
                  {withBattery.realisticPaybackYears !== null
                    ? `${withBattery.realisticPaybackYears.toFixed(1)} ${t.unitYears}`
                    : '—'}
                </div>
                <div className="text-[11px] text-[#64748B] font-mono-tabular mt-1 truncate">
                  {t.kpiSimplePaybackNote}{' '}
                  {withBattery.simplePaybackYears !== null
                    ? `${withBattery.simplePaybackYears.toFixed(1)} ${t.unitYears}`
                    : '—'}
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 print-surface">
                <div className="text-xs font-medium text-[#475569] truncate">
                  {t.kpiSelfSufficiency}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#059669] font-mono-tabular mt-1">
                  {withBattery.selfSufficiencyPct.toFixed(1)}%
                </div>
                <div className="text-[11px] text-[#64748B] font-mono-tabular mt-1 truncate">
                  {t.kpiSelfConsRate} {withBattery.selfConsumptionPct.toFixed(1)}%
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-xl p-3.5 print-surface">
                <div className="text-xs font-medium text-[#475569] truncate">
                  {t.kpiNetProfit25}
                </div>
                <div className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-mono-tabular mt-1">
                  {formatCurrency(withBattery.netProfit25Years, inputs.currency, 0)}
                </div>
                <div className="text-[11px] text-[#059669] font-mono-tabular font-semibold mt-1 truncate">
                  {t.kpiRoiPct} {withBattery.roi25YearsPct.toFixed(0)}%
                </div>
              </div>
            </div>

            {/* Static & Reactive SVG Roof + Energy Flow Schematic */}
            <RoofSolarCueSvg simulation={simulation} t={t} />

            {/* Stateless WhatsApp & #c= URL Share Bar */}
            <div className="no-print bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#0F172A]">
                  {t.shareSectionTitle}
                </h2>
                <p className="text-xs text-[#64748B] font-mono-tabular truncate max-w-md mt-0.5">
                  {shareUrl}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#059669] hover:bg-[#047857] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.shareWhatsAppBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#0F172A] bg-[#FEF3C7] border border-[#F59E0B] hover:bg-[#FDE68A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                      <span>{t.shareCopiedFeedback}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                      <span>{t.shareCopyLinkBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table: With Battery vs. Without Battery + 25-Year Cashflow Curve */}
        <section id="comparison" aria-labelledby="comparison-heading" className="mt-8 space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-6 print-surface print-break-avoid">
            <h2 id="comparison-heading" className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
              {t.comparisonTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-0.5">{t.comparisonSubtitle}</p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#475569] text-left">
                    <th className="py-2.5 pe-4 font-semibold">{t.colMetric}</th>
                    <th className="py-2.5 px-3 font-semibold text-end text-[#059669]">
                      {t.colWithBattery} ({inputs.batteryCapacityKwh.toFixed(1)} {t.unitKwh})
                    </th>
                    <th className="py-2.5 px-3 font-semibold text-end text-[#1E40AF]">
                      {t.colWithoutBattery} (0 {t.unitKwh})
                    </th>
                    <th className="py-2.5 ps-3 font-semibold text-end text-[#D97706]">
                      {t.colBatteryDelta}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] font-mono-tabular">
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowAnnualGen}</td>
                    <td className="py-2.5 px-3 text-end font-semibold">{fmtInt(withBattery.annualGenerationKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withoutBattery.annualGenerationKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 ps-3 text-end text-[#64748B]">0 {t.unitKwhYr}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowDirectSelf}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withBattery.directSelfKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withoutBattery.directSelfKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 ps-3 text-end text-[#64748B]">0 {t.unitKwhYr}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowBatteryShift}</td>
                    <td className="py-2.5 px-3 text-end font-semibold text-[#D97706]">+{fmtInt(withBattery.batteryShiftedKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 px-3 text-end">0 {t.unitKwhYr}</td>
                    <td className="py-2.5 ps-3 text-end font-semibold text-[#D97706]">+{fmtInt(withBattery.batteryShiftedKwh)} {t.unitKwhYr}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowGridExport}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withBattery.exportedSurplusKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withoutBattery.exportedSurplusKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 ps-3 text-end text-[#475569]">
                      {fmtInt(withBattery.exportedSurplusKwh - withoutBattery.exportedSurplusKwh)} {t.unitKwhYr}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowGridImport}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withBattery.gridImportedKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 px-3 text-end">{fmtInt(withoutBattery.gridImportedKwh)} {t.unitKwhYr}</td>
                    <td className="py-2.5 ps-3 text-end font-semibold text-[#059669]">
                      {fmtInt(withBattery.gridImportedKwh - withoutBattery.gridImportedKwh)} {t.unitKwhYr}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowSelfSufficiency}</td>
                    <td className="py-2.5 px-3 text-end font-bold text-[#059669]">{withBattery.selfSufficiencyPct.toFixed(1)}%</td>
                    <td className="py-2.5 px-3 text-end font-semibold">{withoutBattery.selfSufficiencyPct.toFixed(1)}%</td>
                    <td className="py-2.5 ps-3 text-end font-semibold text-[#059669]">
                      +{(withBattery.selfSufficiencyPct - withoutBattery.selfSufficiencyPct).toFixed(1)}%
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowAvoidedBill}</td>
                    <td className="py-2.5 px-3 text-end">{formatCurrency(withBattery.annualAvoidedBill, inputs.currency, 0)}</td>
                    <td className="py-2.5 px-3 text-end">{formatCurrency(withoutBattery.annualAvoidedBill, inputs.currency, 0)}</td>
                    <td className="py-2.5 ps-3 text-end text-[#059669]">
                      +{formatCurrency(withBattery.annualAvoidedBill - withoutBattery.annualAvoidedBill, inputs.currency, 0)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowExportIncome}</td>
                    <td className="py-2.5 px-3 text-end">{formatCurrency(withBattery.annualExportRevenue, inputs.currency, 0)}</td>
                    <td className="py-2.5 px-3 text-end">{formatCurrency(withoutBattery.annualExportRevenue, inputs.currency, 0)}</td>
                    <td className="py-2.5 ps-3 text-end text-[#64748B]">
                      {formatCurrency(withBattery.annualExportRevenue - withoutBattery.annualExportRevenue, inputs.currency, 0)}
                    </td>
                  </tr>
                  <tr className="bg-[#F8FAFC] font-bold">
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowTotalAnnualSavings}</td>
                    <td className="py-2.5 px-3 text-end text-[#059669]">
                      {formatCurrency(withBattery.annualTotalSavings, inputs.currency, 0)}
                    </td>
                    <td className="py-2.5 px-3 text-end text-[#1E40AF]">
                      {formatCurrency(withoutBattery.annualTotalSavings, inputs.currency, 0)}
                    </td>
                    <td className="py-2.5 ps-3 text-end text-[#D97706]">
                      +{formatCurrency(simulation.batteryIncrementalAnnualSavings, inputs.currency, 0)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowInvestment}</td>
                    <td className="py-2.5 px-3 text-end">{formatCurrency(withBattery.investmentAmount, inputs.currency, 0)}</td>
                    <td className="py-2.5 px-3 text-end">{formatCurrency(withoutBattery.investmentAmount, inputs.currency, 0)}</td>
                    <td className="py-2.5 ps-3 text-end">
                      +{formatCurrency(withBattery.investmentAmount - withoutBattery.investmentAmount, inputs.currency, 0)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pe-4 font-sans font-semibold text-[#0F172A]">{t.rowPaybackRealistic}</td>
                    <td className="py-2.5 px-3 text-end font-bold text-[#1E40AF]">
                      {withBattery.realisticPaybackYears !== null
                        ? `${withBattery.realisticPaybackYears.toFixed(1)} ${t.unitYears}`
                        : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-end font-bold text-[#1E40AF]">
                      {withoutBattery.realisticPaybackYears !== null
                        ? `${withoutBattery.realisticPaybackYears.toFixed(1)} ${t.unitYears}`
                        : '—'}
                    </td>
                    <td className="py-2.5 ps-3 text-end text-[#475569]">
                      {simulation.batteryIncrementalPaybackYears !== null
                        ? `${simulation.batteryIncrementalPaybackYears.toFixed(1)} ${t.unitYears}`
                        : '—'}
                    </td>
                  </tr>
                  <tr className="bg-[#F8FAFC] font-bold">
                    <td className="py-2.5 pe-4 font-sans text-[#0F172A]">{t.rowNetProfit25}</td>
                    <td className="py-2.5 px-3 text-end text-[#059669]">
                      {formatCurrency(withBattery.netProfit25Years, inputs.currency, 0)}
                    </td>
                    <td className="py-2.5 px-3 text-end text-[#1E40AF]">
                      {formatCurrency(withoutBattery.netProfit25Years, inputs.currency, 0)}
                    </td>
                    <td className="py-2.5 ps-3 text-end text-[#0F172A]">
                      {formatCurrency(withBattery.netProfit25Years - withoutBattery.netProfit25Years, inputs.currency, 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8">
              <PaybackChartSvg simulation={simulation} t={t} />
            </div>

            <div className="lg:col-span-4 bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 print-surface print-break-avoid">
              <h3 className="text-base font-bold text-[#0F172A] tracking-tight mb-3">
                {t.milestoneTableTitle}
              </h3>
              <table className="w-full text-xs border-collapse font-mono-tabular">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#475569] font-sans">
                    <th className="py-2 text-start font-semibold">{t.colYear}</th>
                    <th className="py-2 text-end font-semibold">{t.colWithBatAnnual}</th>
                    <th className="py-2 text-end font-semibold text-[#059669]">{t.colWithBatCumNet}</th>
                    <th className="py-2 text-end font-semibold text-[#1E40AF]">{t.colWithoutBatCumNet}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {MILESTONE_YEARS.map((yr) => {
                    const row = simulation.yearly[yr];
                    return (
                      <tr key={yr}>
                        <td className="py-2 font-semibold text-[#0F172A]">
                          {t.chartYearPrefix} {yr}
                        </td>
                        <td className="py-2 text-end text-[#475569]">
                          {formatCurrency(row.withBatteryAnnualSavings, inputs.currency, 0)}
                        </td>
                        <td
                          className={`py-2 text-end font-semibold ${
                            row.withBatteryCumulativeNet >= 0 ? 'text-[#059669]' : 'text-[#D97706]'
                          }`}
                        >
                          {formatCurrency(row.withBatteryCumulativeNet, inputs.currency, 0)}
                        </td>
                        <td
                          className={`py-2 text-end font-semibold ${
                            row.withoutBatteryCumulativeNet >= 0 ? 'text-[#1E40AF]' : 'text-[#64748B]'
                          }`}
                        >
                          {formatCurrency(row.withoutBatteryCumulativeNet, inputs.currency, 0)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Dynamic Equipment Specifications & Tailored Mounting/Installation Guide */}
        <EquipmentSpecsAndGuide inputs={inputs} lang={lang} t={t} />

        {/* Local Storage Scenarios, Notes & JSON Backup */}
        <SavedScenariosPanel
          activeInputs={inputs}
          notes={notes}
          onNotesChange={handleNotesChange}
          scenarios={scenarios}
          onSaveScenario={handleSaveScenario}
          onLoadScenario={(loaded) => setInputs(loaded)}
          onDeleteScenario={handleDeleteScenario}
          onImportBundle={handleImportBundle}
          compareScenarioId={compareScenarioId}
          onToggleCompare={setCompareScenarioId}
          t={t}
        />

        {/* Editorial SEO Guide, Interactive FAQ & Transparent Disclaimer */}
        <EditorialSeoSection t={t} lang={lang} />

        {/* Related Tools & Parent Catalog Link */}
        <RelatedToolsSection lang={lang} />
          </>
        )}
      </main>

      <footer className="no-print bg-white border-t border-[#E2E8F0] py-7">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4 text-xs text-[#475569]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-semibold text-[#0F172A]">{t.footerCopyright}</p>

            {/* Single-click Legal & Trust Links visible in initial DOM on every view */}
            <nav aria-label="Legal & Trust Links" className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={PARENT_SITE_URL}
                className="font-medium text-[#0F172A] hover:text-[#1E40AF] transition-colors"
              >
                bastelar.com
              </a>
              <button
                type="button"
                onClick={() => navigateToPage(null)}
                className={`hover:text-[#1E40AF] transition-colors cursor-pointer ${
                  activePage === null ? 'font-semibold text-[#1E40AF]' : ''
                }`}
              >
                {t.navSimulator}
              </button>
              <a
                href={PRIVACY_POLICY_URL}
                className="hover:text-[#1E40AF] transition-colors"
              >
                {legalT.nav.privacy}
              </a>
              {(['about', 'cookies', 'legal', 'contact'] as LegalPageKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => navigateToPage(key)}
                  className={`hover:text-[#1E40AF] transition-colors cursor-pointer ${
                    activePage === key ? 'font-semibold text-[#1E40AF] underline' : ''
                  }`}
                >
                  {legalT.nav[key]}
                </button>
              ))}
              {HAS_NON_ESSENTIAL_COOKIES && (
                <button
                  type="button"
                  onClick={() => setCookieBannerOpen(true)}
                  className="hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  {legalT.nav.cookieSettings}
                </button>
              )}
            </nav>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-[#64748B] flex flex-wrap items-center gap-1.5">
              <a href={CANONICAL_URL} className="hover:text-[#1E40AF] hover:underline">
                bastelar.com/g/roofsolarcue/
              </a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#1E40AF] hover:underline">
                {CONTACT_EMAIL}
              </a>
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {SUPPORTED_LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLanguageChange(code)}
                  className={`hover:text-[#1E40AF] transition-colors cursor-pointer ${
                    lang === code ? 'font-bold text-[#1E40AF] underline' : ''
                  }`}
                >
                  {LANG_META[code].nativeName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CookieConsentBanner
        lang={lang}
        isOpen={cookieBannerOpen}
        initialAnalytics={cookieConsent?.analytics ?? false}
        onAutoOpen={handleAutoOpenCookieBanner}
        onClose={handleSaveCookieConsent}
        onNavigatePage={(p) => navigateToPage(p)}
      />
    </div>
  );
}
