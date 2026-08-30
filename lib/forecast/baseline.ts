import type { PlayerForecast, PlayerIdentity } from '../domain';
import { COMPLETED_2026_CASES, TRANSFER_DRIVERS, TRANSFER_MODEL_VERSION } from './transfer';

export const MODEL_VERSION = 'baseline-0.2.0';
export function playerAge(birthDate: string | null) {
  if (!birthDate) return 25;
  const now = new Date(),
    born = new Date(`${birthDate}T00:00:00Z`);
  return Math.max(
    16,
    now.getUTCFullYear() -
      born.getUTCFullYear() -
      (now.getUTCMonth() < born.getUTCMonth() ||
      (now.getUTCMonth() === born.getUTCMonth() && now.getUTCDate() < born.getUTCDate())
        ? 1
        : 0),
  );
}

export function createBaselineForecast(player: PlayerIdentity): PlayerForecast {
  const age = playerAge(player.birthDate);
  const position = player.position.toLowerCase();
  const positionPrior = position.includes('forward')
    ? 58
    : position.includes('wing')
      ? 55
      : position.includes('midfield')
        ? 48
        : position.includes('defen') || position.includes('back')
          ? 38
          : position.includes('goal')
            ? 28
            : 42;
  const peakAge = position.includes('goal') ? 29 : position.includes('defen') ? 27 : 25;
  const ageFactor = Math.max(0.42, 1 - Math.abs(age - peakAge) * (age < peakAge ? 0.055 : 0.075));
  const current = Math.max(3, Math.min(120, Math.round(positionPrior * ageFactor)));
  const growth = age < peakAge ? 1.08 : Math.max(0.78, 1 - (age - peakAge) * 0.045);
  const year = new Date().getUTCFullYear();
  const points = [1, 2, 3].map((offset) => {
    const estimate = Math.max(3, Math.round(current * Math.pow(growth, offset)));
    const spread = 0.24 + offset * 0.08;
    return {
      year: year + offset,
      estimate,
      low: Math.max(1, Math.round(estimate * (1 - spread))),
      high: Math.round(estimate * (1 + spread)),
    };
  });
  return {
    modelVersion: MODEL_VERSION,
    status: 'baseline',
    confidence: 'low',
    generatedAt: new Date().toISOString(),
    currentEstimate: current,
    annualChange: Math.round((growth - 1) * 1000) / 10,
    history: [0.3, 0.44, 0.58, 0.72, 0.86, 1].map((x) => Math.max(2, Math.round(current * x))),
    points,
    limitations: [
      'No licensed performance feed is connected',
      'No contract, salary, injury, or club-budget feed is connected',
      'Transfer framework has case evidence but no candidate-club inputs',
      'Valuation prior is not calibrated against completed transfer fees',
    ],
    transferFramework: {
      version: TRANSFER_MODEL_VERSION,
      status: 'awaiting-candidate-data',
      drivers: TRANSFER_DRIVERS.map(({ label, weight }) => ({ label, weight })),
      calibrationCaseCount: COMPLETED_2026_CASES.length,
    },
  };
}
