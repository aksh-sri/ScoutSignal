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

const PLAYER_CASES: CuratedPlayerCase[] = [];

const VERIFIED_CLUB_UPDATES = [
  {
    player: 'Gabriel Jesus',
    club: 'Barcelona',
    verifiedAt: '2026-09-01',
    source: 'https://www.fcbarcelona.com/en/news/4570072/gabriel-jesus-signs-for-fc-barcelona',
  },
] as const;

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

export function getVerifiedClubUpdate(playerName: string) {
  return (
    VERIFIED_CLUB_UPDATES.find((item) => normalized(item.player) === normalized(playerName)) ?? null
  );
}
