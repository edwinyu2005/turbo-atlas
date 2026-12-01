import type { FlagshipVehicle } from '../types/brand';

export interface VehicleArcadeProfile {
  accelRate: number; // mph per second base acceleration
  maxSpeedMph: number;
  torqueClimbBonus: number; // 1.0 - 2.6 multiplier for steep hills
  shieldCharges: number; // trucks & 4x4s start with extra armor
  isEv: boolean;
  isHeavyOrOffroad: boolean;
  colorHex: string;
}

const BRAND_COLORS: Record<string, string> = {
  ferrari: '#ef4444',
  toyota: '#38bdf8',
  mercedes: '#94a3b8',
  porsche: '#facc15',
  lamborghini: '#f59e0b',
  jeep: '#84cc16',
  byd: '#06b6d4',
  hongqi: '#dc2626',
  tata: '#3b82f6',
  scania: '#2563eb',
  volvo: '#0ea5e9',
  pontiac: '#e11d48',
};

export function getVehicleArcadeProfile(
  vehicle: FlagshipVehicle
): VehicleArcadeProfile {
  const zeroToSixty = Math.max(1.8, Math.min(40, vehicle.specs.zeroToSixtySec));
  // Convert 0-60 time into base mph/s acceleration; pioneers (<60 mph) get modest launch
  const accelRate =
    vehicle.specs.topSpeedMph < 45
      ? 12
      : Math.max(6, Math.min(42, 60 / zeroToSixty));

  const isHeavy =
    vehicle.tags.includes('Heavy Truck') || vehicle.tags.includes('Electric Bus');
  const isOffroad = vehicle.tags.includes('Off-Road 4x4');
  const isHeavyOrOffroad = isHeavy || isOffroad;
  const isEv = vehicle.powertrain === 'EV' || vehicle.powertrain === 'PHEV';

  const torqueFactor = Math.min(1.5, vehicle.specs.torqueNm / 1200);
  const torqueClimbBonus =
    1 + torqueFactor + (isOffroad ? 0.55 : 0) + (isHeavy ? 0.35 : 0);

  return {
    accelRate,
    maxSpeedMph: Math.max(35, vehicle.specs.topSpeedMph),
    torqueClimbBonus: Number(torqueClimbBonus.toFixed(2)),
    shieldCharges: isHeavy ? 3 : isOffroad ? 2 : 1,
    isEv,
    isHeavyOrOffroad,
    colorHex: BRAND_COLORS[vehicle.brandId] ?? '#fbbf24',
  };
}

export function computeQuarterMileStep(
  currentSpeedMph: number,
  dtSeconds: number,
  profile: VehicleArcadeProfile,
  shiftMultiplier: number
): { nextSpeedMph: number; deltaFeet: number } {
  const dt = Math.max(0, Math.min(0.1, dtSeconds));
  const targetMax = profile.maxSpeedMph * (shiftMultiplier > 1 ? 1.05 : 1);
  // Strong low-end pull tapering gently as approaching top speed
  const headRoom = Math.max(0.08, 1 - currentSpeedMph / (targetMax * 1.15));
  const rawGain = profile.accelRate * shiftMultiplier * headRoom * dt * 1.35;
  const nextSpeedMph = Math.min(targetMax, currentSpeedMph + rawGain);
  // 1 mph = 1.46667 ft/s
  const avgSpeedMph = (currentSpeedMph + nextSpeedMph) / 2;
  const deltaFeet = avgSpeedMph * 1.46667 * dt;
  return { nextSpeedMph, deltaFeet };
}

/** Deterministic smooth rolling terrain height & slope grade for Hill Climb */
export function computeHillSlope(worldX: number): {
  height: number;
  slope: number;
} {
  const x = Math.max(0, worldX);
  // Gradual uphill elevation + rolling bumps & steeper final ridge
  const baseClimb = x * 0.055;
  const wave1 = Math.sin(x * 0.011) * 26;
  const wave2 = Math.sin(x * 0.027 + 1.1) * 14;
  const height = baseClimb + wave1 + wave2;

  const dWave1 = Math.cos(x * 0.011) * 26 * 0.011;
  const dWave2 = Math.cos(x * 0.027 + 1.1) * 14 * 0.027;
  const slope = 0.055 + dWave1 + dWave2;

  return { height, slope };
}
