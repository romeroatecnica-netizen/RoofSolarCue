import React from 'react';
import { TranslationBundle } from '../lib/i18nTypes';
import { RoofOrientation, ShadingLevel, SolarSimulationResult } from '../lib/solarEngine';

interface RoofSolarCueSvgProps {
  simulation: SolarSimulationResult;
  t: TranslationBundle;
}

const ORIENTATION_COMPASS_DEGREES: Record<RoofOrientation, number> = {
  south: 180,
  se_sw: 135,
  east_west: 90,
  north_mixed: 0,
};

const SHADING_OPACITY: Record<ShadingLevel, number> = {
  none: 0,
  light: 0.22,
  moderate: 0.45,
  heavy: 0.72,
};

export const RoofSolarCueSvg: React.FC<RoofSolarCueSvgProps> = ({ simulation, t }) => {
  const { inputs, withBattery, combinedDerateFactor } = simulation;

  const tiltClamped = Math.max(0, Math.min(60, inputs.roofTiltDeg));
  const orientationLabel = t.orientations[inputs.roofOrientation];
  const shadingLabel = t.shadings[inputs.shadingLevel];
  const shadeOpacity = SHADING_OPACITY[inputs.shadingLevel];
  const compassDeg = ORIENTATION_COMPASS_DEGREES[inputs.roofOrientation];

  // Calculate visual roof triangle apex based on tilt angle
  // Base roof eave sits at (76, 172) to (256, 172) -> width 180, half = 90
  const halfSpan = 88;
  const baseRoofY = 170;
  const centerRoofX = 168;
  const visualRise = Math.max(12, Math.min(82, Math.tan((tiltClamped * Math.PI) / 180) * 68));
  const apexX = centerRoofX;
  const apexY = baseRoofY - visualRise;
  const leftEaveX = centerRoofX - halfSpan;
  const rightEaveX = centerRoofX + halfSpan;

  // Slope angle in degrees for PV panel group mounted on the right/south roof face
  const slopeAngleDeg = (Math.atan2(visualRise, halfSpan) * 180) / Math.PI;
  const panelOriginX = apexX + 8;
  const panelOriginY = apexY + (visualRise / halfSpan) * 8 - 7;

  const hasBattery = inputs.batteryCapacityKwh > 0;
  const batteryFillRatio = hasBattery
    ? Math.min(1, Math.max(0.15, withBattery.batteryShiftedKwh / Math.max(1, withBattery.annualGenerationKwh * 0.45)))
    : 0;

  const fmtKwh = (v: number) => Math.round(v).toLocaleString('en-US');

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 print-surface print-break-avoid">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight">
            {t.svgTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] mt-0.5">{t.svgSubtitle}</p>
        </div>

        {/* Clean unboxed legend with color + dot */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#334155]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#1E40AF]" aria-hidden="true" />
            <span>{t.svgLegendSolar}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#059669]" aria-hidden="true" />
            <span>{t.svgLegendSelfUse}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#D97706]" aria-hidden="true" />
            <span>{t.svgLegendBattery}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#475569]" aria-hidden="true" />
            <span>{t.svgLegendGrid}</span>
          </span>
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]">
        <svg
          viewBox="0 0 820 350"
          role="img"
          aria-label={t.svgTitle}
          className="w-full h-auto block select-none"
        >
          <defs>
            <pattern id="rsc-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="0.7"
              />
            </pattern>
            <marker id="arrow-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706" />
            </marker>
            <marker id="arrow-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>

          {/* Subtle blueprint coordinate grid */}
          <rect width="820" height="350" fill="url(#rsc-grid)" />

          {/* Sun & Azimuth Compass Indicator (Top Left) */}
          <g transform="translate(54, 52)">
            <circle cx="0" cy="0" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="9" fill="#D97706" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1={Math.cos((deg * Math.PI) / 180) * 21}
                y1={Math.sin((deg * Math.PI) / 180) * 21}
                x2={Math.cos((deg * Math.PI) / 180) * 26}
                y2={Math.sin((deg * Math.PI) / 180) * 26}
                stroke="#D97706"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ))}
            {/* Sun rays pointing toward roof array */}
            <line x1="26" y1="16" x2="105" y2="54" stroke="#D97706" strokeWidth="1.2" strokeDasharray="4 4" />
            <line x1="20" y1="24" x2="90" y2="66" stroke="#D97706" strokeWidth="1.2" strokeDasharray="4 4" />
          </g>

          {/* Compass Rose + Geometry Telemetry Pill-Free Readout */}
          <g transform="translate(24, 96)">
            <rect x="0" y="0" width="136" height="44" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
            <g transform="translate(22, 22)">
              <circle cx="0" cy="0" r="13" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
              <text x="0" y="-6" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#64748B">N</text>
              <line
                x1="0"
                y1="0"
                x2={Math.sin((compassDeg * Math.PI) / 180) * 9}
                y2={-Math.cos((compassDeg * Math.PI) / 180) * 9}
                stroke="#1E40AF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="0" cy="0" r="2" fill="#1E40AF" />
            </g>
            <text x="44" y="18" fontSize="11" fontWeight="700" fill="#0F172A">
              {orientationLabel}
            </text>
            <text x="44" y="34" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#475569">
              {t.svgTiltLabel}: {tiltClamped}° · {(combinedDerateFactor * 100).toFixed(0)}%
            </text>
          </g>

          {/* HOUSE & ROOF SECTION */}
          <g>
            {/* Ground line */}
            <line x1="40" y1="268" x2="310" y2="268" stroke="#CBD5E1" strokeWidth="1.5" />

            {/* House masonry body */}
            <rect
              x={leftEaveX + 12}
              y={baseRoofY}
              width={halfSpan * 2 - 24}
              height={98}
              fill="#FFFFFF"
              stroke="#94A3B8"
              strokeWidth="1.5"
            />

            {/* House windows & door */}
            <rect x={centerRoofX - 52} y={baseRoofY + 24} width="26" height="24" rx="2" fill="#EFF6FF" stroke="#93C5FD" />
            <rect x={centerRoofX + 26} y={baseRoofY + 24} width="26" height="24" rx="2" fill="#EFF6FF" stroke="#93C5FD" />
            <rect x={centerRoofX - 14} y={baseRoofY + 46} width="28" height="52" rx="2" fill="#F1F5F9" stroke="#94A3B8" />

            {/* Roof pitch structure */}
            <polygon
              points={`${leftEaveX},${baseRoofY} ${apexX},${apexY} ${rightEaveX},${baseRoofY}`}
              fill="#E2E8F0"
              stroke="#334155"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Tilt angle arc indicator */}
            <line x1={leftEaveX + 18} y1={baseRoofY} x2={leftEaveX + 58} y2={baseRoofY} stroke="#1E40AF" strokeWidth="1" strokeDasharray="2 2" />
            <text
              x={leftEaveX + 36}
              y={baseRoofY - 6}
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
              fill="#1E40AF"
            >
              {tiltClamped}°
            </text>

            {/* PV Solar Array mounted on roof slope */}
            <g transform={`translate(${panelOriginX}, ${panelOriginY}) rotate(${slopeAngleDeg})`}>
              <rect x="0" y="0" width="76" height="10" rx="1.5" fill="#1E40AF" stroke="#0F172A" strokeWidth="1" />
              <line x1="19" y1="0" x2="19" y2="10" stroke="#93C5FD" strokeWidth="0.8" />
              <line x1="38" y1="0" x2="38" y2="10" stroke="#93C5FD" strokeWidth="0.8" />
              <line x1="57" y1="0" x2="57" y2="10" stroke="#93C5FD" strokeWidth="0.8" />
            </g>

            {/* Partial Shading Tree / Obstruction (scales with shadingLevel) */}
            {inputs.shadingLevel !== 'none' && (
              <g>
                {/* Tree silhouette on right side */}
                <rect x="278" y="216" width="8" height="52" fill="#78350F" opacity={0.4 + shadeOpacity * 0.5} />
                <circle cx="282" cy="196" r="24" fill="#D97706" opacity={0.18 + shadeOpacity * 0.35} stroke="#D97706" strokeWidth="1" strokeDasharray="3 2" />
                {/* Shadow cast across PV panels */}
                <polygon
                  points={`262,188 188,${apexY + 20} 238,${baseRoofY}`}
                  fill="#0F172A"
                  opacity={shadeOpacity * 0.38}
                />
              </g>
            )}

            {/* Shading readout badge */}
            <g transform="translate(56, 282)">
              <rect
                x="0"
                y="0"
                width="224"
                height="30"
                rx="6"
                fill={inputs.shadingLevel === 'none' ? '#ECFDF5' : '#FFFBEB'}
                stroke={inputs.shadingLevel === 'none' ? '#A7F3D0' : '#FDE68A'}
              />
              <text
                x="112"
                y="19"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill={inputs.shadingLevel === 'none' ? '#065F46' : '#92400E'}
              >
                {t.svgShadeLabel}: {shadingLabel} ({(simulation.shadingFactor * 100).toFixed(0)}%)
              </text>
            </g>
          </g>

          {/* ENERGY FLOW NODES & ARROWS (Right Half: x = 350 to 800) */}

          {/* 1. SOLAR ARRAY NODE (Top Center-Right) */}
          <g transform="translate(362, 26)">
            <rect x="0" y="0" width="186" height="72" rx="8" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.75" />
            <rect x="0" y="0" width="186" height="22" rx="7" fill="#1E40AF" />
            <text x="12" y="15" fontSize="11" fontWeight="700" fill="#FFFFFF">
              {t.svgNodePanels}
            </text>
            <text x="174" y="15" textAnchor="end" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#DBEAFE">
              {inputs.solarPowerKwp.toFixed(1)} {t.unitKwp}
            </text>
            <text x="12" y="42" fontSize="16" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0F172A">
              {fmtKwh(withBattery.annualGenerationKwh)} {t.unitKwhYr}
            </text>
            <text x="12" y="60" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#475569">
              {t.svgYieldLabel}: {Math.round(simulation.effectiveSpecificYield)} {t.unitKwhKwpYr}
            </text>
          </g>

          {/* 2. HOME LOAD NODE (Middle Right) */}
          <g transform="translate(596, 134)">
            <rect x="0" y="0" width="196" height="80" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="1.75" />
            <rect x="0" y="0" width="196" height="22" rx="7" fill="#059669" />
            <text x="12" y="15" fontSize="11" fontWeight="700" fill="#FFFFFF">
              {t.svgNodeHome}
            </text>
            <text x="184" y="15" textAnchor="end" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#D1FAE5">
              {withBattery.selfSufficiencyPct.toFixed(0)}%
            </text>
            <text x="12" y="43" fontSize="16" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0F172A">
              {fmtKwh(withBattery.annualConsumptionKwh)} {t.unitKwhYr}
            </text>
            <text x="12" y="61" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fill="#059669">
              {t.svgDirectLabel}: {fmtKwh(withBattery.directSelfKwh)} · {t.svgShiftLabel}: {fmtKwh(withBattery.batteryShiftedKwh)}
            </text>
          </g>

          {/* 3. BATTERY STORAGE NODE (Bottom Center) */}
          <g transform="translate(362, 244)">
            <rect
              x="0"
              y="0"
              width="186"
              height="76"
              rx="8"
              fill="#FFFFFF"
              stroke={hasBattery ? '#D97706' : '#CBD5E1'}
              strokeWidth="1.75"
            />
            <rect x="0" y="0" width="186" height="22" rx="7" fill={hasBattery ? '#D97706' : '#64748B'} />
            <text x="12" y="15" fontSize="11" fontWeight="700" fill="#FFFFFF">
              {t.svgNodeBattery}
            </text>
            <text x="174" y="15" textAnchor="end" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#FEF3C7">
              {inputs.batteryCapacityKwh.toFixed(1)} {t.unitKwh}
            </text>
            <text x="12" y="43" fontSize="15" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#0F172A">
              {fmtKwh(withBattery.batteryShiftedKwh)} {t.unitKwhYr}
            </text>
            {/* Battery fill bar */}
            <rect x="12" y="54" width="162" height="10" rx="3" fill="#F1F5F9" stroke="#E2E8F0" />
            {hasBattery && (
              <rect x="13" y="55" width={Math.max(8, 160 * batteryFillRatio)} height="8" rx="2" fill="#D97706" />
            )}
          </g>

          {/* 4. UTILITY GRID NODE (Bottom Right) */}
          <g transform="translate(596, 244)">
            <rect x="0" y="0" width="196" height="76" rx="8" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
            <rect x="0" y="0" width="196" height="22" rx="7" fill="#334155" />
            <text x="12" y="15" fontSize="11" fontWeight="700" fill="#FFFFFF">
              {t.svgNodeGrid}
            </text>
            <text x="12" y="43" fontSize="12" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#D97706">
              {t.svgExportLabel}: {fmtKwh(withBattery.exportedSurplusKwh)} {t.unitKwhYr}
            </text>
            <text x="12" y="62" fontSize="12" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#475569">
              {t.svgImportLabel}: {fmtKwh(withBattery.gridImportedKwh)} {t.unitKwhYr}
            </text>
          </g>

          {/* ENERGY FLOW ARROWS */}
          {/* Roof Array -> PV Node */}
          <path
            d={`M 255 ${apexY + 34} C 305 ${apexY + 34}, 315 62, 356 62`}
            fill="none"
            stroke="#1E40AF"
            strokeWidth="2.2"
            markerEnd="url(#arrow-indigo)"
          />

          {/* PV Node -> Home Load (Direct Self-Consumption) */}
          <path
            d="M 548 62 C 640 62, 694 82, 694 128"
            fill="none"
            stroke="#059669"
            strokeWidth="2.5"
            markerEnd="url(#arrow-emerald)"
          />
          <rect x="574" y="48" width="112" height="20" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
          <text x="630" y="62" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#065F46">
            {fmtKwh(withBattery.directSelfKwh)} kWh
          </text>

          {/* PV Node -> Battery Node (Charging) */}
          <path
            d="M 455 98 L 455 238"
            fill="none"
            stroke={hasBattery ? '#D97706' : '#CBD5E1'}
            strokeWidth={hasBattery ? '2.4' : '1.4'}
            strokeDasharray={hasBattery ? undefined : '4 4'}
            markerEnd={hasBattery ? 'url(#arrow-amber)' : undefined}
          />
          {hasBattery && (
            <g>
              <rect x="396" y="152" width="118" height="20" rx="4" fill="#FFFBEB" stroke="#FDE68A" />
              <text x="455" y="166" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#92400E">
                {fmtKwh(withBattery.batteryShiftedKwh)} kWh
              </text>
            </g>
          )}

          {/* Battery -> Home Load (Evening Shift) */}
          {hasBattery && (
            <path
              d="M 548 274 C 572 274, 572 184, 590 184"
              fill="none"
              stroke="#059669"
              strokeWidth="2.2"
              markerEnd="url(#arrow-emerald)"
            />
          )}

          {/* PV Node -> Grid Export (Surplus) */}
          <path
            d="M 505 98 C 505 186, 560 296, 590 296"
            fill="none"
            stroke="#D97706"
            strokeWidth="2"
            strokeDasharray="5 3"
            markerEnd="url(#arrow-amber)"
          />

          {/* Grid -> Home Load (Import) */}
          <path
            d="M 694 244 L 694 220"
            fill="none"
            stroke="#475569"
            strokeWidth="2"
            markerEnd="url(#arrow-slate)"
          />
        </svg>
      </div>
    </div>
  );
};
