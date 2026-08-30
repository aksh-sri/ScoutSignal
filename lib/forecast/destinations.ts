import { scoreTransferCandidate, type TransferEvidence } from './transfer';

type CuratedCandidate = {
  club: string;
  status: 'current-club' | 'reported-interest';
  reason: string;
  evidence: TransferEvidence;
  sources: string[];
};

type CuratedPlayerCase = {
  player: string;
  currentClub: string;
  reviewedAt: string;
  candidates: CuratedCandidate[];
};

const PLAYER_CASES: CuratedPlayerCase[] = [
  {
    player: 'Gabriel Jesus',
    currentClub: 'Arsenal',
    reviewedAt: '2026-08-30',
    candidates: [
      {
        club: 'Barcelona',
        status: 'reported-interest',
        reason:
          'A versatile, experienced forward fits a short-term attacking need after Ferran Torres departed. The move is reported, not completed.',
        evidence: {
          squadNeed: 0.9,
          tacticalFit: 0.8,
          performance: 0.55,
          financialFit: 0.7,
          contractLeverage: 0.75,
          projectChange: 0.65,
          leadershipNeed: 0.6,
        },
        sources: [
          'https://www.fcbarcelona.com/en/transfer-market/',
          'https://www.skysports.com/football/news/11670/13579021/gabriel-jesus-barcelona-agree-lb8-6m-deal-in-principle-to-sign-arsenal-and-brazil-forward',
          'https://www.arsenal.com/news/medical-update-on-gabriel-jesus-injury-ahw7U5v6broE',
        ],
      },
      {
        club: 'Arsenal',
        status: 'current-club',
        reason:
          'Staying remains the fallback until another club officially completes and announces a transfer.',
        evidence: {
          squadNeed: 0.35,
          tacticalFit: 0.55,
          performance: 0.5,
          financialFit: 1,
          contractLeverage: 0.3,
          projectChange: 0.25,
          relationships: 0.4,
          leadershipNeed: 0.4,
          replacementSignal: 0.1,
        },
        sources: [
          'https://www.premierleague.com/clubs/1/Arsenal/squad',
          'https://www.arsenal.com/news/medical-update-on-gabriel-jesus-injury-ahw7U5v6broE',
        ],
      },
    ],
  },
];

function normalized(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export function getDestinationOutlook(playerName: string, currentClub: string) {
  const playerCase = PLAYER_CASES.find(
    (item) => normalized(item.player) === normalized(playerName),
  );

  if (!playerCase || normalized(playerCase.currentClub) !== normalized(currentClub)) return null;

  const candidates = playerCase.candidates
    .map((candidate) => ({ ...candidate, ...scoreTransferCandidate(candidate.evidence) }))
    .sort((a, b) => b.evidenceScore - a.evidenceScore);

  return {
    reviewedAt: playerCase.reviewedAt,
    currentClub: playerCase.currentClub,
    candidates,
  };
}
