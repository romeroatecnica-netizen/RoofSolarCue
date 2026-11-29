import React from 'react';
import { RotateCcw } from 'lucide-react';
import { TranslationBundle } from '../lib/i18nTypes';
import {
  CURRENCY_META,
  CurrencyCode,
  DEFAULT_INPUTS,
  RoofOrientation,
  ShadingLevel,
  SolarInputs,
} from '../lib/solarEngine';

interface SimulatorControlsProps {
  inputs: SolarInputs;
  onChange: (next: SolarInputs) => void;
  onReset: () => void;
  t: TranslationBundle;
}

const ORIENTATION_KEYS: RoofOrientation[] = ['south', 'se_sw', 'east_west', 'north_mixed'];
const SHADING_KEYS: ShadingLevel[] = ['none', 'light', 'moderate', 'heavy'];
const CURRENCY_KEYS: CurrencyCode[] = ['EUR', 'USD', 'GBP', 'BRL', 'AED', 'INR', 'RUB', 'JPY'];

export const SimulatorControls: React.FC<SimulatorControlsProps> = ({
  inputs,
  onChange,
  onReset,
  t,
}) => {
  const update = <K extends keyof SolarInputs>(key: K, value: SolarInputs[K]) => {
    const next = { ...inputs, [key]: value };
    if (key === 'batteryCapacityKwh') {
      const prevBat = inputs.batteryCapacityKwh;
      const newBat = Number(value);
      if (newBat === 0) {
        next.batteryIncludedCost = 0;
      } else if (prevBat === 0 && newBat > 0) {
        next.batteryIncludedCost = Math.min(
          Math.round(next.initialInvestment * 0.45),
          Math.round(newBat * 480)
        );
      }
    }
    onChange(next);
  };

  const applyPreset = (preset: 'compact' | 'family' | 'heavy') => {
    if (preset === 'compact') {
      onChange({
        ...inputs,
        monthlyConsumptionKwh: 290,
        solarPowerKwp: 3.2,
        batteryCapacityKwh: 0,
        batteryIncludedCost: 0,
        initialInvestment: 4300,
      });
    } else if (preset === 'family') {
      onChange({
        ...DEFAULT_INPUTS,
        currency: inputs.currency,
        gridPrice: inputs.gridPrice,
        exportTariff: inputs.exportTariff,
        baseYieldKwhPerKwp: inputs.baseYieldKwhPerKwp,
      });
    } else {
      onChange({
        ...inputs,
        monthlyConsumptionKwh: 820,
        solarPowerKwp: 8.0,
        batteryCapacityKwh: 10.0,
        batteryIncludedCost: 4400,
        initialInvestment: 12900,
      });
    }
  };

  const currencySymbol = CURRENCY_META[inputs.currency].symbol;

  return (
    <section
      aria-labelledby="controls-heading"
      className="no-print bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
        <h2 id="controls-heading" className="text-base font-bold text-[#0F172A] tracking-tight">
          {t.controlsTitle}
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#1E40AF] px-2.5 py-1 rounded-md hover:bg-[#F8FAFC] transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.controlsReset}</span>
        </button>
      </div>

      {/* Quick Presets */}
      <div className="mt-3 pb-3 border-b border-[#E2E8F0]">
        <span className="block text-xs font-medium text-[#475569] mb-2">
          {t.presetsLabel}
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset('compact')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.presetCompact}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('family')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.presetFamily}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('heavy')}
            className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.presetHeavy}
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {/* Monthly Consumption */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="inp-monthly" className="text-xs font-semibold text-[#0F172A]">
              {t.labelMonthlyConsumption}
            </label>
            <div className="flex items-center gap-1 font-mono-tabular text-xs font-bold text-[#1E40AF]">
              <input
                id="inp-monthly-num"
                type="number"
                min={50}
                max={5000}
                step={10}
                value={inputs.monthlyConsumptionKwh}
                onChange={(e) => update('monthlyConsumptionKwh', Number(e.target.value) || 50)}
                className="w-18 text-end px-1.5 py-0.5 border border-[#E2E8F0] rounded bg-[#F8FAFC] text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
              />
              <span className="text-[#475569] font-normal">{t.unitKwhMonth}</span>
            </div>
          </div>
          <input
            id="inp-monthly"
            type="range"
            min={100}
            max={2000}
            step={10}
            value={Math.min(2000, inputs.monthlyConsumptionKwh)}
            onChange={(e) => update('monthlyConsumptionKwh', Number(e.target.value))}
            className="w-full solar-slider"
          />
        </div>

        {/* Solar Array Power */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="inp-kwp" className="text-xs font-semibold text-[#0F172A]">
              {t.labelSolarPower}
            </label>
            <div className="flex items-center gap-1 font-mono-tabular text-xs font-bold text-[#1E40AF]">
              <input
                id="inp-kwp-num"
                type="number"
                min={0.4}
                max={30}
                step={0.1}
                value={inputs.solarPowerKwp}
                onChange={(e) => update('solarPowerKwp', Number(e.target.value) || 0.4)}
                className="w-16 text-end px-1.5 py-0.5 border border-[#E2E8F0] rounded bg-[#F8FAFC] text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
              />
              <span className="text-[#475569] font-normal">{t.unitKwp}</span>
            </div>
          </div>
          <input
            id="inp-kwp"
            type="range"
            min={0.8}
            max={15}
            step={0.2}
            value={Math.min(15, inputs.solarPowerKwp)}
            onChange={(e) => update('solarPowerKwp', Number(e.target.value))}
            className="w-full solar-slider"
          />
        </div>

        {/* Battery Capacity */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="inp-bat" className="text-xs font-semibold text-[#0F172A]">
              {t.labelBatteryCapacity}
            </label>
            <div className="flex items-center gap-1 font-mono-tabular text-xs font-bold text-[#D97706]">
              <input
                id="inp-bat-num"
                type="number"
                min={0}
                max={40}
                step={0.5}
                value={inputs.batteryCapacityKwh}
                onChange={(e) => update('batteryCapacityKwh', Math.max(0, Number(e.target.value) || 0))}
                className="w-16 text-end px-1.5 py-0.5 border border-[#E2E8F0] rounded bg-[#F8FAFC] text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
              />
              <span className="text-[#475569] font-normal">{t.unitKwh}</span>
            </div>
          </div>
          <input
            id="inp-bat"
            type="range"
            min={0}
            max={25}
            step={0.5}
            value={Math.min(25, inputs.batteryCapacityKwh)}
            onChange={(e) => update('batteryCapacityKwh', Number(e.target.value))}
            className="w-full solar-slider"
          />
        </div>

        {/* Roof Tilt */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="inp-tilt" className="text-xs font-semibold text-[#0F172A]">
              {t.labelRoofTilt}
            </label>
            <span className="font-mono-tabular text-xs font-bold text-[#0F172A]">
              {inputs.roofTiltDeg}
              {t.unitDeg}
            </span>
          </div>
          <input
            id="inp-tilt"
            type="range"
            min={0}
            max={60}
            step={1}
            value={inputs.roofTiltDeg}
            onChange={(e) => update('roofTiltDeg', Number(e.target.value))}
            className="w-full solar-slider"
          />
        </div>

        {/* Roof Orientation */}
        <div>
          <span className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            {t.labelRoofOrientation}
          </span>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F1F5F9] rounded-lg">
            {ORIENTATION_KEYS.map((key) => {
              const active = inputs.roofOrientation === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => update('roofOrientation', key)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? 'bg-[#1E40AF] text-white shadow-xs'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-white/70'
                  }`}
                >
                  {t.orientations[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Partial Shading */}
        <div>
          <span className="block text-xs font-semibold text-[#0F172A] mb-1.5">
            {t.labelShadingLevel}
          </span>
          <div className="grid grid-cols-4 gap-1 p-1 bg-[#F1F5F9] rounded-lg">
            {SHADING_KEYS.map((key) => {
              const active = inputs.shadingLevel === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => update('shadingLevel', key)}
                  className={`px-1.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? key === 'none'
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#D97706] text-white'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-white/70'
                  }`}
                >
                  {t.shadings[key]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Price & Export Compensation */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0]">
          <div>
            <label htmlFor="inp-grid-price" className="block text-xs font-semibold text-[#0F172A] mb-1">
              {t.labelGridPrice}
            </label>
            <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 focus-within:border-[#1E40AF]">
              <input
                id="inp-grid-price"
                type="number"
                min={0.02}
                max={50}
                step={0.01}
                value={inputs.gridPrice}
                onChange={(e) => update('gridPrice', Math.max(0.01, Number(e.target.value) || 0.01))}
                className="w-full bg-transparent text-xs font-mono-tabular font-semibold text-[#0F172A] focus:outline-none"
              />
              <span className="text-[11px] text-[#475569] whitespace-nowrap ms-1">
                {currencySymbol}{t.unitPerKwh}
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="inp-export-tariff" className="block text-xs font-semibold text-[#0F172A] mb-1">
              {t.labelExportTariff}
            </label>
            <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 focus-within:border-[#1E40AF]">
              <input
                id="inp-export-tariff"
                type="number"
                min={0}
                max={50}
                step={0.01}
                value={inputs.exportTariff}
                onChange={(e) => update('exportTariff', Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-transparent text-xs font-mono-tabular font-semibold text-[#0F172A] focus:outline-none"
              />
              <span className="text-[11px] text-[#475569] whitespace-nowrap ms-1">
                {currencySymbol}{t.unitPerKwh}
              </span>
            </div>
          </div>
        </div>

        {/* Initial Investment & Battery Share */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="inp-invest" className="block text-xs font-semibold text-[#0F172A] mb-1">
              {t.labelInitialInvestment}
            </label>
            <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 focus-within:border-[#1E40AF]">
              <input
                id="inp-invest"
                type="number"
                min={500}
                max={80000}
                step={100}
                value={inputs.initialInvestment}
                onChange={(e) => update('initialInvestment', Math.max(500, Number(e.target.value) || 500))}
                className="w-full bg-transparent text-xs font-mono-tabular font-semibold text-[#0F172A] focus:outline-none"
              />
              <span className="text-[11px] text-[#475569] whitespace-nowrap ms-1">{currencySymbol}</span>
            </div>
          </div>

          <div>
            <label htmlFor="inp-bat-cost" className="block text-xs font-semibold text-[#0F172A] mb-1">
              {t.labelBatteryCostShare}
            </label>
            <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 focus-within:border-[#1E40AF]">
              <input
                id="inp-bat-cost"
                type="number"
                min={0}
                max={Math.max(0, inputs.initialInvestment - 400)}
                step={100}
                disabled={inputs.batteryCapacityKwh === 0}
                value={inputs.batteryCapacityKwh === 0 ? 0 : inputs.batteryIncludedCost}
                onChange={(e) => update('batteryIncludedCost', Math.max(0, Number(e.target.value) || 0))}
                className="w-full bg-transparent text-xs font-mono-tabular font-semibold text-[#0F172A] disabled:text-[#94A3B8] focus:outline-none"
              />
              <span className="text-[11px] text-[#475569] whitespace-nowrap ms-1">{currencySymbol}</span>
            </div>
          </div>
        </div>

        {/* Local Irradiance Yield & Currency */}
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0]">
          <div>
            <label htmlFor="inp-yield" className="block text-xs font-semibold text-[#0F172A] mb-1">
              {t.labelSolarYieldRegion}
            </label>
            <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 focus-within:border-[#1E40AF]">
              <input
                id="inp-yield"
                type="number"
                min={700}
                max={2100}
                step={25}
                value={inputs.baseYieldKwhPerKwp}
                onChange={(e) => update('baseYieldKwhPerKwp', Math.max(700, Number(e.target.value) || 1450))}
                className="w-full bg-transparent text-xs font-mono-tabular font-semibold text-[#0F172A] focus:outline-none"
              />
              <span className="text-[10px] text-[#475569] whitespace-nowrap ms-1">kWh/kWp</span>
            </div>
          </div>

          <div>
            <label htmlFor="inp-currency" className="block text-xs font-semibold text-[#0F172A] mb-1">
              {t.labelCurrency}
            </label>
            <select
              id="inp-currency"
              value={inputs.currency}
              onChange={(e) => update('currency', e.target.value as CurrencyCode)}
              className="w-full border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#1E40AF]"
            >
              {CURRENCY_KEYS.map((code) => (
                <option key={code} value={code}>
                  {CURRENCY_META[code].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
};
