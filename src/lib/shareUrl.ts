import { CANONICAL_URL } from '../config/seo';
import { SupportedLang } from '../config/site';
import {
  clampInputs,
  formatCurrency,
  SolarInputs,
  SolarSimulationResult,
} from './solarEngine';

interface EncodedPayloadV1 {
  v: 1;
  m: number; // monthlyConsumptionKwh
  p: number; // solarPowerKwp
  b: number; // batteryCapacityKwh
  t: number; // roofTiltDeg
  o: SolarInputs['roofOrientation'];
  s: SolarInputs['shadingLevel'];
  g: number; // gridPrice
  e: number; // exportTariff
  i: number; // initialInvestment
  bc: number; // batteryIncludedCost
  y: number; // baseYieldKwhPerKwp
  cur: SolarInputs['currency'];
  n?: string; // optional short scenario label
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string | null {
  try {
    const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function encodeScenarioToHash(inputs: SolarInputs, label?: string): string {
  const payload: EncodedPayloadV1 = {
    v: 1,
    m: Math.round(inputs.monthlyConsumptionKwh),
    p: Number(inputs.solarPowerKwp.toFixed(2)),
    b: Number(inputs.batteryCapacityKwh.toFixed(1)),
    t: Math.round(inputs.roofTiltDeg),
    o: inputs.roofOrientation,
    s: inputs.shadingLevel,
    g: Number(inputs.gridPrice.toFixed(3)),
    e: Number(inputs.exportTariff.toFixed(3)),
    i: Math.round(inputs.initialInvestment),
    bc: Math.round(inputs.batteryIncludedCost),
    y: Math.round(inputs.baseYieldKwhPerKwp),
    cur: inputs.currency,
  };
  if (label && label.trim()) {
    payload.n = label.trim().slice(0, 60);
  }
  return `#c=${toBase64Url(JSON.stringify(payload))}`;
}

export function decodeScenarioFromHash(
  hash: string
): { inputs: SolarInputs; label?: string } | null {
  if (!hash || !hash.includes('c=')) return null;
  const match = hash.match(/c=([A-Za-z0-9_-]+)/);
  if (!match) return null;
  const jsonStr = fromBase64Url(match[1]);
  if (!jsonStr) return null;

  try {
    const parsed = JSON.parse(jsonStr) as Partial<EncodedPayloadV1>;
    if (parsed.v !== 1) return null;
    const inputs = clampInputs({
      monthlyConsumptionKwh: parsed.m,
      solarPowerKwp: parsed.p,
      batteryCapacityKwh: parsed.b,
      roofTiltDeg: parsed.t,
      roofOrientation: parsed.o,
      shadingLevel: parsed.s,
      gridPrice: parsed.g,
      exportTariff: parsed.e,
      initialInvestment: parsed.i,
      batteryIncludedCost: parsed.bc,
      baseYieldKwhPerKwp: parsed.y,
      currency: parsed.cur,
    });
    return {
      inputs,
      label: typeof parsed.n === 'string' ? parsed.n : undefined,
    };
  } catch {
    return null;
  }
}

export function buildShareablePageUrl(
  inputs: SolarInputs,
  _lang: SupportedLang,
  label?: string
): string {
  const hash = encodeScenarioToHash(inputs, label);
  if (typeof window === 'undefined') {
    return `${CANONICAL_URL}${hash}`;
  }
  const url = new URL(window.location.href);
  if (url.hostname === 'bastelar.com' || url.hostname.endsWith('.bastelar.com')) {
    return `${CANONICAL_URL}${hash}`;
  }
  url.searchParams.delete('lang');
  url.searchParams.delete('page');
  url.hash = hash;
  return url.toString();
}

export function buildWhatsAppShareUrl(
  sim: SolarSimulationResult,
  shareUrl: string,
  templateTitle: string,
  paybackUnit: string
): string {
  const { inputs, withBattery } = sim;
  const paybackStr =
    withBattery.realisticPaybackYears !== null
      ? `${withBattery.realisticPaybackYears.toFixed(1)} ${paybackUnit}`
      : '—';
  const savingsStr = formatCurrency(withBattery.annualTotalSavings, inputs.currency, 0);
  const selfConsStr = `${withBattery.selfSufficiencyPct.toFixed(0)}%`;

  const lines = [
    `*RoofSolarCue* — ${templateTitle}`,
    `${inputs.solarPowerKwp.toFixed(1)} kWp · ${inputs.batteryCapacityKwh.toFixed(1)} kWh · ${inputs.roofTiltDeg}°`,
    `Self-sufficiency: ${selfConsStr} | Savings: ${savingsStr}/yr | ROI: ${paybackStr}`,
    shareUrl,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
