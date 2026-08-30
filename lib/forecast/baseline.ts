import type { PlayerForecast, PlayerIdentity } from '../domain';
import { COMPLETED_2026_CASES, TRANSFER_DRIVERS, TRANSFER_MODEL_VERSION } from './transfer';

export const MODEL_VERSION = 'baseline-0.2.0';

const POSITION_PROFILES = [
  { matches: ['goal'], value: 28, peakAge: 29 },
  { matches: ['defen', 'back'], value: 38, peakAge: 27 },
  { matches: ['midfield'], value: 48, peakAge: 25 },
  { matches: ['wing'], value: 55, peakAge: 25 },
  { matches: ['forward', 'striker'], value: 58, peakAge: 25 },
];

function positionProfile(position: string) {
  const normalized = position.toLowerCase();
  return (
    POSITION_PROFILES.find((profile) =>
      profile.matches.some((term) => normalized.includes(term)),
    ) ?? { value: 42, peakAge: 25 }
  );
}

export function playerAge(birthDate: string | null) {
  if (!birthDate) return 25;
  const now = new Date();
  const born = new Date(`${birthDate}T00:00:00Z`);
  const birthdayPassed =
    now.getUTCMonth() > born.getUTCMonth() ||
    (now.getUTCMonth() === born.getUTCMonth() && now.getUTCDate() >= born.getUTCDate());
  const age = now.getUTCFullYear() - born.getUTCFullYear() - (birthdayPassed ? 0 : 1);
  return Math.max(16, age);
}

export function createBaselineForecast(player: PlayerIdentity): PlayerForecast {
  const age = playerAge(player.birthDate);
  const { value: positionPrior, peakAge } = positionProfile(player.position);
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
