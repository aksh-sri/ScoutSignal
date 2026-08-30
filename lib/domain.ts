export type PlayerIdentity = {
  id: string;
  name: string;
  club: string;
  country: string;
  birthDate: string | null;
  position: string;
  photo: string | null;
};

export type ForecastPoint = {
  year: number;
  estimate: number;
  low: number;
  high: number;
};

export type PlayerForecast = {
  modelVersion: string;
  status: 'baseline';
  confidence: 'low';
  generatedAt: string;
  currentEstimate: number;
  annualChange: number;
  history: number[];
  points: ForecastPoint[];
  limitations: string[];
  transferFramework: {
    version: string;
    status: 'awaiting-candidate-data';
    drivers: Array<{ label: string; weight: number }>;
    calibrationCaseCount: number;
  };
};

export type PlayerSearchResponse = {
  identity: PlayerIdentity;
  forecast: PlayerForecast;
  source: { provider: string; retrievedAt: string };
};
