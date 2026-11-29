import React from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  Cpu,
  ExternalLink,
  Layers,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { buildAmazonEsAffiliateUrl, SupportedLang } from '../config/site';
import { computeEquipmentSizing } from '../lib/equipmentSizing';
import { EQUIPMENT_TRANSLATIONS } from '../lib/equipmentTranslations';
import { TranslationBundle } from '../lib/i18nTypes';
import { SolarInputs } from '../lib/solarEngine';

interface EquipmentSpecsAndGuideProps {
  inputs: SolarInputs;
  lang: SupportedLang;
  t: TranslationBundle;
}

export const EquipmentSpecsAndGuide: React.FC<EquipmentSpecsAndGuideProps> = ({
  inputs,
  lang,
  t,
}) => {
  const sizing = computeEquipmentSizing(inputs);
  const copy = EQUIPMENT_TRANSLATIONS[lang];
  const mountingInfo = copy.mountings[sizing.mountingStructure];

  const amazonToolsHref = buildAmazonEsAffiliateUrl(
    'pinza amperimétrica medidor consumo solar inversor protecciones',
    'search'
  );

  return (
    <section
      id="equipment-guide"
      aria-labelledby="equipment-guide-heading"
      className="mt-10 space-y-6"
    >
      {/* Part 1: Tailored Hardware Specifications / Bill of Materials */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 print-surface print-break-avoid">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div>
            <h2
              id="equipment-guide-heading"
              className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight"
            >
              {copy.sectionTitle}
            </h2>
            <p className="text-sm text-[#475569] mt-1 max-w-3xl">
              {copy.sectionSubtitle}
            </p>
          </div>

          <a
            href={amazonToolsHref}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#1E40AF] bg-[#EFF6FF] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.amazonKitCta}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* 4 Core Hardware Spec Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {/* 1. PV Modules */}
          <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#F8FAFC] print-surface">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Layers className="w-4 h-4 text-[#1E40AF] shrink-0" aria-hidden="true" />
                <span>{copy.specPanelsTitle}</span>
              </span>
              <span className="font-mono-tabular text-sm font-extrabold text-[#1E40AF]">
                {sizing.panelCount} × {sizing.panelWattageWp} Wp
              </span>
            </div>
            <p className="text-xs text-[#475569]">{copy.specPanelsDetail}</p>
            <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#334155]">
              <span>
                {sizing.actualInstalledKwp.toFixed(2)} {t.unitKwp}
              </span>
              <span>
                {copy.specRoofAreaLabel}: <strong>~{sizing.roofAreaM2} m²</strong>
              </span>
              <span>
                {copy.specWeightLabel}: <strong>~{sizing.totalRoofWeightKg} kg</strong>
              </span>
            </div>
          </div>

          {/* 2. Inverter & MPPT */}
          <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#F8FAFC] print-surface">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Cpu className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                <span>{copy.specInverterTitle}</span>
              </span>
              <span className="font-mono-tabular text-sm font-extrabold text-[#059669]">
                {sizing.inverterKw.toFixed(1)} kW
              </span>
            </div>
            <p className="text-xs font-medium text-[#0F172A]">
              {copy.topologies[sizing.inverterTopology]}
            </p>
            <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#334155]">
              <span>
                {sizing.isThreePhaseRecommended
                  ? copy.specPhaseThree
                  : copy.specPhaseSingle}
              </span>
              <span>
                MPPT: <strong>{sizing.mpptRecommendation}</strong>
              </span>
              <span>
                AC: <strong>{sizing.acBreakerAmps} A</strong>
              </span>
            </div>
          </div>

          {/* 3. Battery Storage */}
          <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#F8FAFC] print-surface">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <BatteryCharging className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>{copy.specBatteryTitle}</span>
              </span>
              <span className="font-mono-tabular text-sm font-extrabold text-[#D97706]">
                {inputs.batteryCapacityKwh.toFixed(1)} {t.unitKwh}
              </span>
            </div>
            {sizing.hasBattery ? (
              <>
                <p className="text-xs text-[#475569]">
                  LiFePO4 48V / HV · 90% DoD · BMS CAN/RS485
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#334155]">
                  <span>
                    {copy.specBatteryModulesLabel}:{' '}
                    <strong>{sizing.batteryModuleCount5Kwh} × 5 kWh</strong>
                  </span>
                  <span>
                    {copy.specBatteryPowerLabel}:{' '}
                    <strong>{sizing.batteryMaxPowerKw.toFixed(1)} kW</strong>
                  </span>
                </div>
              </>
            ) : (
              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                {copy.specBatteryNone}
              </p>
            )}
          </div>

          {/* 4. Roof Mounting Structure */}
          <div className="border border-[#E2E8F0] rounded-xl p-4 bg-[#F8FAFC] print-surface">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                <Wrench className="w-4 h-4 text-[#1E40AF] shrink-0" aria-hidden="true" />
                <span>{copy.specMountingTitle}</span>
              </span>
              <span className="font-mono-tabular text-xs font-bold text-[#0F172A]">
                {sizing.roofTiltDeg}° · {t.orientations[sizing.roofOrientation]}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#0F172A]">
              {mountingInfo.title}
            </p>
            <p className="text-xs text-[#475569] mt-1 leading-relaxed">
              {mountingInfo.desc}
            </p>
          </div>
        </div>

        {/* Protections & Cabling Checklist */}
        <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
          <h3 className="text-sm font-bold text-[#0F172A] mb-2.5">
            {copy.specProtectionsTitle}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#334155]">
            {copy.specProtectionsItems.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3 py-2 print-surface"
              >
                <span className="font-mono-tabular font-bold text-[#1E40AF]">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Part 2: Step-by-Step Mounting & Installation Guide */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6 print-surface print-break-avoid">
        <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
          {copy.guideHeading}
        </h3>
        <p className="text-xs sm:text-sm text-[#475569] mt-1">
          {copy.guideSubheading}
        </p>

        {/* Contextual Engineering Callouts based on current roof/shade state */}
        {(sizing.needsShadeMitigation || sizing.needsDualMpptSplit) && (
          <div className="mt-4 space-y-2">
            {sizing.needsShadeMitigation && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]">
                <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-medium">{copy.shadeMitigationCallout}</span>
              </div>
            )}
            {sizing.needsDualMpptSplit && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A]">
                <Cpu className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-medium">{copy.dualMpptCallout}</span>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {[
            { title: copy.step1Title, body: copy.step1Body },
            { title: copy.step2Title, body: copy.step2Body },
            { title: copy.step3Title, body: copy.step3Body },
            { title: copy.step4Title, body: copy.step4Body },
          ].map((step, idx) => (
            <div key={idx} className="border-t border-[#E2E8F0] pt-3.5">
              <h4 className="text-sm font-bold text-[#0F172A]">{step.title}</h4>
              <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5 text-xs text-[#475569]">
          <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{copy.safetyNote}</span>
        </div>
      </div>
    </section>
  );
};
