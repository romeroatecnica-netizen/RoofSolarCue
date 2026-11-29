import { RoofOrientation, ShadingLevel, SolarInputs } from './solarEngine';

export type MountingStructureType = 'ballasted_tilt' | 'coplanar_standard' | 'steep_reinforced';
export type InverterTopology = 'hybrid_micro_opt' | 'hybrid_string' | 'grid_micro_opt' | 'grid_string';

export interface EquipmentSizingResult {
  panelWattageWp: number;
  panelCount: number;
  actualInstalledKwp: number;
  roofAreaM2: number;
  totalRoofWeightKg: number;
  inverterKw: number;
  isThreePhaseRecommended: boolean;
  inverterTopology: InverterTopology;
  mpptRecommendation: string;
  hasBattery: boolean;
  batteryModuleCount5Kwh: number;
  batteryMaxPowerKw: number;
  mountingStructure: MountingStructureType;
  acBreakerAmps: number;
  dcCableSectionMm2: number;
  needsShadeMitigation: boolean;
  needsDualMpptSplit: boolean;
  roofOrientation: RoofOrientation;
  shadingLevel: ShadingLevel;
  roofTiltDeg: number;
}

export function computeEquipmentSizing(inputs: SolarInputs): EquipmentSizingResult {
  const panelWattageWp = 450;
  const panelCount = Math.max(1, Math.ceil((inputs.solarPowerKwp * 1000) / panelWattageWp));
  const actualInstalledKwp = Number(((panelCount * panelWattageWp) / 1000).toFixed(2));
  const roofAreaM2 = Number((panelCount * 2.0).toFixed(1));
  const totalRoofWeightKg = panelCount * 22;

  // Size inverter at ~0.9x DC peak (rounded to nearest 0.5 kW, min 3.0 kW)
  const rawInverterKw = Math.max(3.0, Math.ceil((inputs.solarPowerKwp / 1.12) * 2) / 2);
  const inverterKw = Number(rawInverterKw.toFixed(1));
  const isThreePhaseRecommended = inverterKw > 6.0;

  const needsShadeMitigation =
    inputs.shadingLevel === 'moderate' || inputs.shadingLevel === 'heavy';
  const needsDualMpptSplit =
    inputs.roofOrientation === 'east_west' ||
    inputs.roofOrientation === 'north_mixed' ||
    panelCount >= 8;

  const hasBattery = inputs.batteryCapacityKwh > 0;
  let inverterTopology: InverterTopology;
  if (hasBattery && needsShadeMitigation) {
    inverterTopology = 'hybrid_micro_opt';
  } else if (hasBattery) {
    inverterTopology = 'hybrid_string';
  } else if (needsShadeMitigation) {
    inverterTopology = 'grid_micro_opt';
  } else {
    inverterTopology = 'grid_string';
  }

  const mpptRecommendation = needsDualMpptSplit ? '2–3 MPPT' : '1–2 MPPT';

  const batteryModuleCount5Kwh = hasBattery
    ? Math.max(1, Math.ceil(inputs.batteryCapacityKwh / 5))
    : 0;
  const batteryMaxPowerKw = hasBattery
    ? Number(Math.max(2.5, Math.min(inverterKw, inputs.batteryCapacityKwh * 0.5)).toFixed(1))
    : 0;

  let mountingStructure: MountingStructureType = 'coplanar_standard';
  if (inputs.roofTiltDeg < 12) {
    mountingStructure = 'ballasted_tilt';
  } else if (inputs.roofTiltDeg > 45) {
    mountingStructure = 'steep_reinforced';
  }

  // Single-phase 230V AC breaker estimate (or 400V 3-phase if >6kW)
  const rawAmps = isThreePhaseRecommended
    ? (inverterKw * 1000) / (400 * 1.732)
    : (inverterKw * 1000) / 230;
  const standardBreakers = [16, 20, 25, 32, 40, 50, 63];
  const acBreakerAmps =
    standardBreakers.find((a) => a >= rawAmps * 1.25) ?? 63;

  const dcCableSectionMm2 = inputs.solarPowerKwp >= 8 ? 6 : 6;

  return {
    panelWattageWp,
    panelCount,
    actualInstalledKwp,
    roofAreaM2,
    totalRoofWeightKg,
    inverterKw,
    isThreePhaseRecommended,
    inverterTopology,
    mpptRecommendation,
    hasBattery,
    batteryModuleCount5Kwh,
    batteryMaxPowerKw,
    mountingStructure,
    acBreakerAmps,
    dcCableSectionMm2,
    needsShadeMitigation,
    needsDualMpptSplit,
    roofOrientation: inputs.roofOrientation,
    shadingLevel: inputs.shadingLevel,
    roofTiltDeg: inputs.roofTiltDeg,
  };
}
