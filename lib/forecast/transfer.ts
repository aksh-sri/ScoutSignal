export const TRANSFER_MODEL_VERSION = 'transfer-evidence-0.3.3';

export const TRANSFER_DRIVERS = [
  { key: 'squadNeed', label: 'Squad and position need', weight: 20 },
  { key: 'tacticalFit', label: 'Manager and tactical fit', weight: 18 },
  { key: 'performance', label: 'Performance and trajectory', weight: 17 },
  { key: 'financialFit', label: 'Financial feasibility', weight: 14 },
  { key: 'contractLeverage', label: 'Contract status and availability', weight: 9 },
  { key: 'projectChange', label: 'Club strategy or manager change', weight: 8 },
  { key: 'relationships', label: 'Recruitment and player links', weight: 5 },
  { key: 'leadershipNeed', label: 'Experience and leadership need', weight: 5 },
  { key: 'replacementSignal', label: 'Seller replacement activity', weight: 4 },
] as const;

export type TransferDriverKey = (typeof TRANSFER_DRIVERS)[number]['key'];
export type TransferEvidence = Partial<Record<TransferDriverKey, number | null>>;

export type TransferCandidateScore = {
  evidenceScore: number;
  coverage: number;
  confidence: 'insufficient' | 'low' | 'medium';
  strongestDrivers: string[];
  missingDrivers: string[];
};

export function scoreTransferCandidate(evidence: TransferEvidence): TransferCandidateScore {
  let weightedScore = 0;
  let observedWeight = 0;

  const observed = TRANSFER_DRIVERS.flatMap((driver) => {
    const raw = evidence[driver.key];
    if (typeof raw !== 'number') return [];
    const value = Math.max(0, Math.min(1, raw));
    observedWeight += driver.weight;
    weightedScore += value * driver.weight;
    return [{ label: driver.label, contribution: value * driver.weight }];
  });

  const coverage = observedWeight;
  const evidenceScore = observedWeight ? Math.round((weightedScore / observedWeight) * 100) : 0;

  return {
    evidenceScore,
    coverage,
    confidence: coverage >= 80 ? 'medium' : coverage >= 55 ? 'low' : 'insufficient',
    strongestDrivers: observed
      .sort((a, b) => b.contribution - a.contribution)
      .slice(0, 3)
      .map((driver) => driver.label),
    missingDrivers: TRANSFER_DRIVERS.filter(
      (driver) => typeof evidence[driver.key] !== 'number',
    ).map((driver) => driver.label),
  };
}

export const COMPLETED_2026_CASES = [
  {
    player: 'Morgan Rogers',
    from: 'Aston Villa',
    to: 'Chelsea',
    observedDrivers: ['Manager and tactical fit', 'Performance and trajectory', 'Player links'],
    rationale:
      "Chelsea's new project required a line-breaking inside forward; Rogers had proven Premier League output and an established relationship with Cole Palmer.",
    sources: [
      'https://www.chelseafc.com/en/news/article/morgan-rogers-signs-for-chelsea',
      'https://www.premierleague.com/en/news/4680249/why-have-chelsea-signed-rogers-and-what-does-he-bring',
    ],
  },
  {
    player: 'Bruno Guimaraes',
    from: 'Newcastle United',
    to: 'Arsenal',
    observedDrivers: ['Squad quality upgrade', 'Tactical versatility', 'Set-piece value'],
    rationale:
      'Arsenal added an experienced No. 6/No. 8 whose defensive work, progression and goal contribution broadened their title-winning midfield options.',
    sources: [
      'https://www.premierleague.com/en/news/4682480/five-reasons-why-arsenal-have-signed-bruno-guimaraes',
    ],
  },
  {
    player: 'Sandro Tonali',
    from: 'Newcastle United',
    to: 'Tottenham Hotspur',
    observedDrivers: ['Manager change', 'Midfield rebuild', 'Tactical fit'],
    rationale:
      "Tottenham's new manager rebuilt central midfield around players suited to a more daring, possession-led approach.",
    sources: [
      'https://www.tottenhamhotspur.com/news/1076467/welcome-sandro-tonali-makes-the-move-to-n17',
      'https://www.premierleague.com/en/news/4677935/how-tonali-and-fernandes-signings-will-transform-spurs-midfield',
    ],
  },
  {
    player: 'Emiliano Martinez',
    from: 'Aston Villa',
    to: 'Chelsea',
    observedDrivers: [
      'Goalkeeper need',
      'Experience and leadership',
      'Win-now strategy',
      'Seller replacement activity',
    ],
    rationale:
      'Chelsea added an experienced, decorated goalkeeper during a shift toward greater leadership, while Aston Villa signed Zion Suzuki as his replacement during a wider squad reset.',
    sources: [
      'https://www.chelseafc.com/en/news/article/emiliano-martinez-signs-for-chelsea',
      'https://www.premierleague.com/en/news/4681361/every-premier-league-clubs-biggest-deals-in-summer-transfer-window',
    ],
  },
  {
    player: 'Jordan Henderson',
    from: 'Brentford',
    to: 'Chelsea',
    observedDrivers: [
      'Contract status and availability',
      'Experience and leadership need',
      'Manager and project fit',
    ],
    rationale:
      'A mutual contract termination made Henderson available before Chelsea added an experienced leader. Henderson cited the manager and the club project as reasons for joining.',
    sources: [
      'https://www.brentfordfc.com/en/news/Article/first-team-jordan-henderson-leaves-brentford',
      'https://www.chelseafc.com/en/news/article/jordan-henderson-joins-chelsea-transfer',
      'https://www.premierleague.com/en/news/4684491/the-briefing-chelsea-opt-for-experience-arbeloa-reunites-with-real-madrid-duo',
    ],
  },
  {
    player: 'Gabriel Jesus',
    from: 'Arsenal',
    to: 'Barcelona',
    observedDrivers: ['Official completion signal', 'Current-club correction'],
    rationale:
      'Barcelona confirmed the transfer. ScoutSignal now closes the earlier destination forecast and corrects a stale current-club result instead of continuing to score the move.',
    sources: ['https://www.fcbarcelona.com/en/news/4570072/gabriel-jesus-signs-for-fc-barcelona'],
  },
  {
    player: 'Lucca Brughmans',
    from: 'Genk',
    to: 'Liverpool',
    observedDrivers: ['Development pathway', 'Deferred arrival'],
    rationale:
      'Liverpool signed the 18-year-old goalkeeper and returned him to Genk for the full 2026/27 season. A completed transfer and a player’s immediate playing club can therefore differ.',
    sources: [
      'https://www.liverpoolfc.com/news/liverpool-agree-deal-sign-goalkeeper-lucca-brughmans',
      'https://www.premierleague.com/en/news/4705808/the-wrap-what-happened-on-transfer-deadline-day',
    ],
  },
] as const;
