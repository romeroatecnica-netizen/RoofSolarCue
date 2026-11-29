export type RoofOrientation = 'south' | 'se_sw' | 'east_west' | 'north_mixed';
export type ShadingLevel = 'none' | 'light' | 'moderate' | 'heavy';
export type CurrencyCode = 'EUR' | 'USD' | 'GBP' | 'JPY' | 'INR' | 'RUB' | 'BRL' | 'AED';

export interface SolarInputs {
  monthlyConsumptionKwh: number;
  solarPowerKwp: number;
  batteryCapacityKwh: number;
  roofTiltDeg: number;
  roofOrientation: RoofOrientation;
  shadingLevel: ShadingLevel;
  gridPrice: number;
  exportTariff: number;
  initialInvestment: number;
  batteryIncludedCost: number;
  baseYieldKwhPerKwp: number;
  currency: CurrencyCode;
}

export interface MonthlyBreakdown {
  monthIndex: number; // 0..11
  solarKwh: number;
  loadKwh: number;
  directSelfKwh: number;
  batteryShiftKwh: number;
  exportKwh: number;
  importKwh: number;
}

export interface YearlyProjectionRow {
  year: number;
  withBatteryAnnualSavings: number;
  withoutBatteryAnnualSavings: number;
  withBatteryCumulativeNet: number;
  withoutBatteryCumulativeNet: number;
  withBatteryCumulativeSavings: number;
  withoutBatteryCumulativeSavings: number;
}

export interface SystemPerformanceSummary {
  annualGenerationKwh: number;
  annualConsumptionKwh: number;
  directSelfKwh: number;
  batteryShiftedKwh: number;
  totalSelfConsumedKwh: number;
  exportedSurplusKwh: number;
  gridImportedKwh: number;
  selfConsumptionPct: number;
  selfSufficiencyPct: number;
  annualAvoidedBill: number;
  annualExportRevenue: number;
  annualTotalSavings: number;
  annualBillBeforeSolar: number;
  annualBillAfterSolar: number;
  investmentAmount: number;
  simplePaybackYears: number | null;
  realisticPaybackYears: number | null;
  netProfit25Years: number;
  roi25YearsPct: number;
}

export interface SolarSimulationResult {
  inputs: SolarInputs;
  tiltFactor: number;
  orientationFactor: number;
  shadingFactor: number;
  combinedDerateFactor: number;
  effectiveSpecificYield: number;
  withBattery: SystemPerformanceSummary;
  withoutBattery: SystemPerformanceSummary;
  batteryIncrementalAnnualSavings: number;
  batteryIncrementalPaybackYears: number | null;
  monthly: MonthlyBreakdown[];
  yearly: YearlyProjectionRow[];
}

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; decimals: number; label: string }
> = {
  EUR: { symbol: '€', decimals: 2, label: 'EUR (€)' },
  USD: { symbol: '$', decimals: 2, label: 'USD ($)' },
  GBP: { symbol: '£', decimals: 2, label: 'GBP (£)' },
  BRL: { symbol: 'R$', decimals: 2, label: 'BRL (R$)' },
  AED: { symbol: 'AED', decimals: 2, label: 'AED' },
  INR: { symbol: '₹', decimals: 2, label: 'INR (₹)' },
  RUB: { symbol: '₽', decimals: 2, label: 'RUB (₽)' },
  JPY: { symbol: '¥', decimals: 0, label: 'JPY (¥)' },
};

export const DEFAULT_INPUTS: SolarInputs = {
  monthlyConsumptionKwh: 450,
  solarPowerKwp: 4.8,
  batteryCapacityKwh: 5.0,
  roofTiltDeg: 30,
  roofOrientation: 'south',
  shadingLevel: 'none',
  gridPrice: 0.24,
  exportTariff: 0.08,
  initialInvestment: 7800,
  batteryIncludedCost: 2400,
  baseYieldKwhPerKwp: 1450,
  currency: 'EUR',
};

const ORIENTATION_FACTORS: Record<RoofOrientation, number> = {
  south: 1.0,
  se_sw: 0.94,
  east_west: 0.83,
  north_mixed: 0.59,
};

// Direct daytime self-consumption overlap varies slightly by orientation
// East/West harvests earlier morning and later afternoon peaks that match residential load better
const ORIENTATION_DIRECT_COINCIDENCE: Record<RoofOrientation, number> = {
  south: 0.37,
  se_sw: 0.39,
  east_west: 0.44,
  north_mixed: 0.42,
};

const SHADING_FACTORS: Record<ShadingLevel, number> = {
  none: 1.0,
  light: 0.91,
  moderate: 0.78,
  heavy: 0.58,
};

// Normalized Northern/Mid-latitude 12-month solar seasonal weights (sum = 12.0)
const MONTHLY_SOLAR_WEIGHTS = [
  0.54, 0.72, 0.98, 1.16, 1.34, 1.44, 1.48, 1.38, 1.12, 0.84, 0.54, 0.46,
];

// Normalized residential load weights (slight winter heating / summer AC bumps, sum = 12.0)
const MONTHLY_LOAD_WEIGHTS = [
  1.12, 1.05, 0.98, 0.92, 0.90, 0.96, 1.04, 1.04, 0.93, 0.95, 1.02, 1.09,
];

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const BATTERY_DOD = 0.9; // 90% usable capacity for LiFePO4
const BATTERY_ROUND_TRIP_EFF = 0.9; // 90% DC/AC round-trip
const ANNUAL_PANEL_DEGRADATION = 0.005; // 0.5% / yr
const ANNUAL_TARIFF_INFLATION = 0.015; // 1.5% / yr conservative grid price inflation

export function clampInputs(raw: Partial<SolarInputs>): SolarInputs {
  const orientation: RoofOrientation =
    raw.roofOrientation && raw.roofOrientation in ORIENTATION_FACTORS
      ? raw.roofOrientation
      : DEFAULT_INPUTS.roofOrientation;

  const shading: ShadingLevel =
    raw.shadingLevel && raw.shadingLevel in SHADING_FACTORS
      ? raw.shadingLevel
      : DEFAULT_INPUTS.shadingLevel;

  const currency: CurrencyCode =
    raw.currency && raw.currency in CURRENCY_META
      ? raw.currency
      : DEFAULT_INPUTS.currency;

  const clampNum = (val: unknown, min: number, max: number, fallback: number): number => {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };

  const initialInvestment = clampNum(
    raw.initialInvestment,
    500,
    80000,
    DEFAULT_INPUTS.initialInvestment
  );
  const batteryCapacityKwh = clampNum(
    raw.batteryCapacityKwh,
    0,
    40,
    DEFAULT_INPUTS.batteryCapacityKwh
  );
  const batteryIncludedCost =
    batteryCapacityKwh === 0
      ? 0
      : clampNum(
          raw.batteryIncludedCost,
          0,
          Math.max(0, initialInvestment - 500),
          Math.min(initialInvestment * 0.45, Math.round(batteryCapacityKwh * 480))
        );

  return {
    monthlyConsumptionKwh: clampNum(
      raw.monthlyConsumptionKwh,
      50,
      5000,
      DEFAULT_INPUTS.monthlyConsumptionKwh
    ),
    solarPowerKwp: clampNum(raw.solarPowerKwp, 0.4, 30, DEFAULT_INPUTS.solarPowerKwp),
    batteryCapacityKwh,
    roofTiltDeg: clampNum(raw.roofTiltDeg, 0, 60, DEFAULT_INPUTS.roofTiltDeg),
    roofOrientation: orientation,
    shadingLevel: shading,
    gridPrice: clampNum(raw.gridPrice, 0.02, 50, DEFAULT_INPUTS.gridPrice),
    exportTariff: clampNum(raw.exportTariff, 0, 50, DEFAULT_INPUTS.exportTariff),
    initialInvestment,
    batteryIncludedCost,
    baseYieldKwhPerKwp: clampNum(
      raw.baseYieldKwhPerKwp,
      700,
      2100,
      DEFAULT_INPUTS.baseYieldKwhPerKwp
    ),
    currency,
  };
}

export function getTiltFactor(tiltDeg: number, orientation: RoofOrientation): number {
  const optimalTilt = orientation === 'east_west' ? 20 : orientation === 'north_mixed' ? 15 : 32;
  const penaltyCoeff = orientation === 'north_mixed' ? 0.00038 : 0.00022;
  const raw = 1 - penaltyCoeff * Math.pow(tiltDeg - optimalTilt, 2);
  return Math.max(0.72, Math.min(1.0, Number(raw.toFixed(4))));
}

function simulateDispatch(
  inputs: SolarInputs,
  effectiveYield: number,
  batteryKwh: number
): {
  monthly: MonthlyBreakdown[];
  annualGenerationKwh: number;
  annualConsumptionKwh: number;
  directSelfKwh: number;
  batteryShiftedKwh: number;
  totalSelfConsumedKwh: number;
  exportedSurplusKwh: number;
  gridImportedKwh: number;
} {
  const annualGenerationKwh = inputs.solarPowerKwp * effectiveYield;
  const annualConsumptionKwh = inputs.monthlyConsumptionKwh * 12;

  const avgMonthlySolar = annualGenerationKwh / 12;
  const avgMonthlyLoad = inputs.monthlyConsumptionKwh;

  const coincidence = ORIENTATION_DIRECT_COINCIDENCE[inputs.roofOrientation];
  const usableBatteryDaily = batteryKwh * BATTERY_DOD;

  let directSelfKwh = 0;
  let batteryShiftedKwh = 0;
  let exportedSurplusKwh = 0;
  let gridImportedKwh = 0;

  const monthly: MonthlyBreakdown[] = [];

  for (let m = 0; m < 12; m++) {
    const days = DAYS_IN_MONTH[m];
    const solarM = avgMonthlySolar * MONTHLY_SOLAR_WEIGHTS[m];
    const loadM = avgMonthlyLoad * MONTHLY_LOAD_WEIGHTS[m];

    const dailySolar = solarM / days;
    const dailyLoad = loadM / days;

    // Daytime direct match: bounded by solar generation and daytime fraction of household load,
    // using smooth saturation curve so oversized PV cannot self-consume 100% of a 24h residential load.
    const daytimeLoadPool = dailyLoad * (0.42 + (coincidence - 0.37));
    const maxDirect = Math.min(dailySolar, daytimeLoadPool);
    const ratio = dailySolar > 0 ? dailySolar / Math.max(0.1, daytimeLoadPool) : 0;
    const saturation = ratio <= 1 ? 0.82 * ratio : 0.82 + 0.14 * (1 - Math.exp(-(ratio - 1)));
    const dailyDirect = Math.min(dailySolar, daytimeLoadPool * saturation, maxDirect + 0.0001);

    const dailySurplusBeforeBattery = Math.max(0, dailySolar - dailyDirect);
    const dailyEveningLoad = Math.max(0, dailyLoad - dailyDirect);

    // Battery captures surplus up to usable storage and evening demand (accounting for round-trip eff)
    const maxDeliverableFromSurplus = dailySurplusBeforeBattery * BATTERY_ROUND_TRIP_EFF;
    const dailyBatteryDelivered =
      batteryKwh > 0
        ? Math.min(usableBatteryDaily, maxDeliverableFromSurplus, dailyEveningLoad)
        : 0;

    // Energy drawn from PV to charge battery (before round-trip loss)
    const dailyBatteryCharged =
      dailyBatteryDelivered > 0 ? dailyBatteryDelivered / BATTERY_ROUND_TRIP_EFF : 0;

    const dailyExport = Math.max(0, dailySurplusBeforeBattery - dailyBatteryCharged);
    const dailyImport = Math.max(0, dailyEveningLoad - dailyBatteryDelivered);

    const monthDirect = dailyDirect * days;
    const monthBattery = dailyBatteryDelivered * days;
    const monthExport = dailyExport * days;
    const monthImport = dailyImport * days;

    directSelfKwh += monthDirect;
    batteryShiftedKwh += monthBattery;
    exportedSurplusKwh += monthExport;
    gridImportedKwh += monthImport;

    monthly.push({
      monthIndex: m,
      solarKwh: solarM,
      loadKwh: loadM,
      directSelfKwh: monthDirect,
      batteryShiftKwh: monthBattery,
      exportKwh: monthExport,
      importKwh: monthImport,
    });
  }

  return {
    monthly,
    annualGenerationKwh,
    annualConsumptionKwh,
    directSelfKwh,
    batteryShiftedKwh,
    totalSelfConsumedKwh: directSelfKwh + batteryShiftedKwh,
    exportedSurplusKwh,
    gridImportedKwh,
  };
}

function buildPerformanceSummary(
  dispatch: ReturnType<typeof simulateDispatch>,
  inputs: SolarInputs,
  investmentAmount: number
): SystemPerformanceSummary {
  const annualBillBeforeSolar = dispatch.annualConsumptionKwh * inputs.gridPrice;
  const annualAvoidedBill = dispatch.totalSelfConsumedKwh * inputs.gridPrice;
  const annualExportRevenue = dispatch.exportedSurplusKwh * inputs.exportTariff;
  const annualTotalSavings = annualAvoidedBill + annualExportRevenue;
  const annualBillAfterSolar = Math.max(0, annualBillBeforeSolar - annualTotalSavings);

  const selfConsumptionPct =
    dispatch.annualGenerationKwh > 0
      ? Math.min(100, (dispatch.totalSelfConsumedKwh / dispatch.annualGenerationKwh) * 100)
      : 0;
  const selfSufficiencyPct =
    dispatch.annualConsumptionKwh > 0
      ? Math.min(100, (dispatch.totalSelfConsumedKwh / dispatch.annualConsumptionKwh) * 100)
      : 0;

  const simplePaybackYears =
    annualTotalSavings > 0 ? investmentAmount / annualTotalSavings : null;

  let cumulativeSavings = 0;
  let realisticPaybackYears: number | null = null;
  for (let yr = 1; yr <= 25; yr++) {
    const genMult = Math.pow(1 - ANNUAL_PANEL_DEGRADATION, yr - 1);
    const tariffMult = Math.pow(1 + ANNUAL_TARIFF_INFLATION, yr - 1);
    const yrSavings = annualTotalSavings * genMult * tariffMult;
    const prevCum = cumulativeSavings;
    cumulativeSavings += yrSavings;
    if (realisticPaybackYears === null && cumulativeSavings >= investmentAmount && yrSavings > 0) {
      const remaining = investmentAmount - prevCum;
      realisticPaybackYears = yr - 1 + remaining / yrSavings;
    }
  }

  const netProfit25Years = cumulativeSavings - investmentAmount;
  const roi25YearsPct = investmentAmount > 0 ? (netProfit25Years / investmentAmount) * 100 : 0;

  return {
    annualGenerationKwh: dispatch.annualGenerationKwh,
    annualConsumptionKwh: dispatch.annualConsumptionKwh,
    directSelfKwh: dispatch.directSelfKwh,
    batteryShiftedKwh: dispatch.batteryShiftedKwh,
    totalSelfConsumedKwh: dispatch.totalSelfConsumedKwh,
    exportedSurplusKwh: dispatch.exportedSurplusKwh,
    gridImportedKwh: dispatch.gridImportedKwh,
    selfConsumptionPct,
    selfSufficiencyPct,
    annualAvoidedBill,
    annualExportRevenue,
    annualTotalSavings,
    annualBillBeforeSolar,
    annualBillAfterSolar,
    investmentAmount,
    simplePaybackYears,
    realisticPaybackYears,
    netProfit25Years,
    roi25YearsPct,
  };
}

export function runSolarSimulation(rawInputs: SolarInputs): SolarSimulationResult {
  const inputs = clampInputs(rawInputs);

  const orientationFactor = ORIENTATION_FACTORS[inputs.roofOrientation];
  const tiltFactor = getTiltFactor(inputs.roofTiltDeg, inputs.roofOrientation);
  const shadingFactor = SHADING_FACTORS[inputs.shadingLevel];
  const combinedDerateFactor = orientationFactor * tiltFactor * shadingFactor;
  const effectiveSpecificYield = inputs.baseYieldKwhPerKwp * combinedDerateFactor;

  const withBatteryDispatch = simulateDispatch(
    inputs,
    effectiveSpecificYield,
    inputs.batteryCapacityKwh
  );
  const withoutBatteryDispatch = simulateDispatch(inputs, effectiveSpecificYield, 0);

  const solarOnlyInvestment = Math.max(
    400,
    inputs.initialInvestment - (inputs.batteryCapacityKwh > 0 ? inputs.batteryIncludedCost : 0)
  );

  const withBattery = buildPerformanceSummary(
    withBatteryDispatch,
    inputs,
    inputs.initialInvestment
  );
  const withoutBattery = buildPerformanceSummary(
    withoutBatteryDispatch,
    inputs,
    solarOnlyInvestment
  );

  const batteryIncrementalAnnualSavings =
    withBattery.annualTotalSavings - withoutBattery.annualTotalSavings;
  const batteryIncrementalPaybackYears =
    inputs.batteryCapacityKwh > 0 &&
    inputs.batteryIncludedCost > 0 &&
    batteryIncrementalAnnualSavings > 0
      ? inputs.batteryIncludedCost / batteryIncrementalAnnualSavings
      : null;

  const yearly: YearlyProjectionRow[] = [];
  let cumWith = 0;
  let cumWithout = 0;

  for (let yr = 0; yr <= 25; yr++) {
    if (yr === 0) {
      yearly.push({
        year: 0,
        withBatteryAnnualSavings: 0,
        withoutBatteryAnnualSavings: 0,
        withBatteryCumulativeSavings: 0,
        withoutBatteryCumulativeSavings: 0,
        withBatteryCumulativeNet: -withBattery.investmentAmount,
        withoutBatteryCumulativeNet: -withoutBattery.investmentAmount,
      });
      continue;
    }

    const genMult = Math.pow(1 - ANNUAL_PANEL_DEGRADATION, yr - 1);
    const tariffMult = Math.pow(1 + ANNUAL_TARIFF_INFLATION, yr - 1);

    const yrWith = withBattery.annualTotalSavings * genMult * tariffMult;
    const yrWithout = withoutBattery.annualTotalSavings * genMult * tariffMult;

    cumWith += yrWith;
    cumWithout += yrWithout;

    yearly.push({
      year: yr,
      withBatteryAnnualSavings: yrWith,
      withoutBatteryAnnualSavings: yrWithout,
      withBatteryCumulativeSavings: cumWith,
      withoutBatteryCumulativeSavings: cumWithout,
      withBatteryCumulativeNet: cumWith - withBattery.investmentAmount,
      withoutBatteryCumulativeNet: cumWithout - withoutBattery.investmentAmount,
    });
  }

  return {
    inputs,
    tiltFactor,
    orientationFactor,
    shadingFactor,
    combinedDerateFactor,
    effectiveSpecificYield,
    withBattery,
    withoutBattery,
    batteryIncrementalAnnualSavings,
    batteryIncrementalPaybackYears,
    monthly: withBatteryDispatch.monthly,
    yearly,
  };
}

export function formatCurrency(
  amount: number,
  currency: CurrencyCode,
  decimalsOverride?: number
): string {
  const meta = CURRENCY_META[currency];
  const decimals = decimalsOverride ?? meta.decimals;
  const absFormatted = Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const sign = amount < 0 ? '-' : '';
  if (currency === 'EUR' || currency === 'RUB') {
    return `${sign}${absFormatted} ${meta.symbol}`;
  }
  if (currency === 'AED') {
    return `${sign}AED ${absFormatted}`;
  }
  return `${sign}${meta.symbol}${absFormatted}`;
}
