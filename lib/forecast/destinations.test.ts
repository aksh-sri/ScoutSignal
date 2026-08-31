import { describe, expect, it } from 'vitest';
import { getDestinationOutlook } from './destinations';
import { COMPLETED_2026_CASES, scoreTransferCandidate, TRANSFER_DRIVERS } from './transfer';

describe('Gabriel Jesus destination regression', () => {
  it('keeps Arsenal as the verified current club and ranks Barcelona first', () => {
    const outlook = getDestinationOutlook('Gabriel Jesus', 'Arsenal');

    expect(outlook?.currentClub).toBe('Arsenal');
    expect(outlook?.candidates.map((candidate) => candidate.club)).toEqual([
      'Barcelona',
      'Arsenal',
    ]);
    expect(outlook?.candidates[0]).toMatchObject({
      club: 'Barcelona',
      status: 'reported-interest',
      evidenceScore: 73,
      coverage: 91,
      confidence: 'medium',
    });
  });

  it('does not turn an evidence score into a transfer probability', () => {
    const candidate = getDestinationOutlook('Gabriel Jesus', 'Arsenal')?.candidates[0];

    expect(candidate).not.toHaveProperty('probability');
    expect(candidate?.sources.length).toBeGreaterThanOrEqual(2);
  });

  it('returns no outlook when the identity provider reports a different current club', () => {
    expect(getDestinationOutlook('Gabriel Jesus', 'Barcelona')).toBeNull();
  });

  it('returns no outlook for a player that has not been reviewed', () => {
    expect(getDestinationOutlook('Unknown Player', 'Unknown Club')).toBeNull();
  });
});

describe('transfer evidence guardrails', () => {
  it('marks thin evidence as insufficient', () => {
    expect(scoreTransferCandidate({ tacticalFit: 0.9 })).toMatchObject({
      coverage: 18,
      confidence: 'insufficient',
    });
  });

  it('keeps driver weights complete and balanced', () => {
    expect(TRANSFER_DRIVERS.reduce((total, driver) => total + driver.weight, 0)).toBe(100);
  });

  it('records the Henderson availability lesson with official sources', () => {
    const transferCase = COMPLETED_2026_CASES.find((item) => item.player === 'Jordan Henderson');

    expect(transferCase).toMatchObject({
      from: 'Brentford',
      to: 'Chelsea',
      observedDrivers: expect.arrayContaining([
        'Contract status and availability',
        'Experience and leadership need',
      ]),
    });
    expect(transferCase?.sources).toHaveLength(3);
    expect(
      transferCase?.sources.every((source) =>
        ['brentfordfc.com', 'chelseafc.com', 'premierleague.com'].some((domain) =>
          source.includes(domain),
        ),
      ),
    ).toBe(true);
  });
});
