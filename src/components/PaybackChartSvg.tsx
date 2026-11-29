import React, { useState } from 'react';
import { TranslationBundle } from '../lib/i18nTypes';
import { formatCurrency, SolarSimulationResult } from '../lib/solarEngine';

interface PaybackChartSvgProps {
  simulation: SolarSimulationResult;
  t: TranslationBundle;
}

export const PaybackChartSvg: React.FC<PaybackChartSvgProps> = ({ simulation, t }) => {
  const { yearly, inputs, withBattery, withoutBattery } = simulation;
  const [hoverYear, setHoverYear] = useState<number | null>(null);

  const width = 760;
  const height = 270;
  const padLeft = 72;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 36;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allValues = yearly.flatMap((row) => [
    row.withBatteryCumulativeNet,
    row.withoutBatteryCumulativeNet,
  ]);
  const minVal = Math.min(-1000, ...allValues);
  const maxVal = Math.max(2000, ...allValues);
  const span = Math.max(1, maxVal - minVal);

  const xForYear = (yr: number) => padLeft + (yr / 25) * plotW;
  const yForVal = (val: number) => padTop + ((maxVal - val) / span) * plotH;

  const zeroY = yForVal(0);

  const pathWithBat = yearly
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${xForYear(r.year).toFixed(1)} ${yForVal(r.withBatteryCumulativeNet).toFixed(1)}`)
    .join(' ');

  const pathWithoutBat = yearly
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${xForYear(r.year).toFixed(1)} ${yForVal(r.withoutBatteryCumulativeNet).toFixed(1)}`)
    .join(' ');

  const activeRow = hoverYear !== null ? yearly[hoverYear] : yearly[25];

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 print-surface print-break-avoid">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight">
            {t.chartTitle}
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] mt-0.5">{t.chartSubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#059669] inline-block" aria-hidden="true" />
            <span>{t.colWithBattery}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-[#1E40AF] inline-block" aria-hidden="true" />
            <span>{t.colWithoutBattery}</span>
          </span>
        </div>
      </div>

      {/* Live readout bar above chart */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 mb-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
        <span className="font-semibold text-[#0F172A] font-mono-tabular">
          {t.chartYearPrefix} {activeRow.year}
        </span>
        <div className="flex flex-wrap items-center gap-4 font-mono-tabular">
          <span className="text-[#059669] font-semibold">
            {t.colWithBattery}: {formatCurrency(activeRow.withBatteryCumulativeNet, inputs.currency, 0)}
          </span>
          <span className="text-[#1E40AF] font-semibold">
            {t.colWithoutBattery}: {formatCurrency(activeRow.withoutBatteryCumulativeNet, inputs.currency, 0)}
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={t.chartTitle}
          className="w-full min-w-[480px] h-auto block select-none"
          onMouseLeave={() => setHoverYear(null)}
        >
          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((tFrac) => {
            const val = maxVal - tFrac * span;
            const y = padTop + tFrac * plotH;
            return (
              <g key={tFrac}>
                <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#E2E8F0" strokeWidth="1" />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#64748B"
                >
                  {formatCurrency(val, inputs.currency, 0)}
                </text>
              </g>
            );
          })}

          {/* Break-even zero line */}
          {zeroY >= padTop && zeroY <= padTop + plotH && (
            <g>
              <line
                x1={padLeft}
                y1={zeroY}
                x2={width - padRight}
                y2={zeroY}
                stroke="#0F172A"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <text
                x={width - padRight - 4}
                y={zeroY - 5}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fill="#0F172A"
              >
                {t.chartBreakEven}
              </text>
            </g>
          )}

          {/* X-axis ticks (Years 0, 5, 10, 15, 20, 25) */}
          {[0, 5, 10, 15, 20, 25].map((yr) => {
            const x = xForYear(yr);
            return (
              <g key={yr}>
                <line x1={x} y1={padTop + plotH} x2={x} y2={padTop + plotH + 5} stroke="#94A3B8" />
                <text
                  x={x}
                  y={padTop + plotH + 20}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#475569"
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* Without Battery curve */}
          <path
            d={pathWithoutBat}
            fill="none"
            stroke="#1E40AF"
            strokeWidth="2.2"
            strokeDasharray="6 3"
          />

          {/* With Battery curve */}
          <path
            d={pathWithBat}
            fill="none"
            stroke="#059669"
            strokeWidth="2.6"
          />

          {/* Payback crossing markers */}
          {withBattery.realisticPaybackYears !== null &&
            withBattery.realisticPaybackYears <= 25 && (
              <circle
                cx={xForYear(withBattery.realisticPaybackYears)}
                cy={zeroY}
                r="4.5"
                fill="#059669"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            )}
          {withoutBattery.realisticPaybackYears !== null &&
            withoutBattery.realisticPaybackYears <= 25 && (
              <circle
                cx={xForYear(withoutBattery.realisticPaybackYears)}
                cy={zeroY}
                r="4"
                fill="#1E40AF"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            )}

          {/* Hover vertical guide & dots */}
          {hoverYear !== null && (
            <g>
              <line
                x1={xForYear(hoverYear)}
                y1={padTop}
                x2={xForYear(hoverYear)}
                y2={padTop + plotH}
                stroke="#94A3B8"
                strokeWidth="1"
              />
              <circle
                cx={xForYear(hoverYear)}
                cy={yForVal(yearly[hoverYear].withBatteryCumulativeNet)}
                r="4.5"
                fill="#059669"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <circle
                cx={xForYear(hoverYear)}
                cy={yForVal(yearly[hoverYear].withoutBatteryCumulativeNet)}
                r="4"
                fill="#1E40AF"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Invisible interactive year hit columns */}
          {yearly.map((row) => (
            <rect
              key={row.year}
              x={xForYear(row.year) - plotW / 52}
              y={padTop}
              width={plotW / 26}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHoverYear(row.year)}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};
