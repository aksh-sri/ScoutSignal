import type { PlayerForecast, PlayerIdentity } from '../domain';

export const MODEL_VERSION = 'baseline-0.1.0';
function hash(text: string) {
  return [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
}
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
  const age = playerAge(player.birthDate),
    seed = hash(player.id);
  const current = Math.max(
    5,
    Math.min(160, Math.round((90 - Math.abs(age - 25) * 7) * (0.7 + (seed % 38) / 100))),
  );
  const growth = Math.max(0.74, 1.13 - Math.max(0, age - 24) * 0.05);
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
      'No contract, injury, salary, or transfer-history inputs',
      'Not calibrated against completed transfer fees',
    ],
  };
}
