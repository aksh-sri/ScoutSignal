import { describe, expect, it } from 'vitest';
import { getDestinationOutlook, getVerifiedClubUpdate } from './destinations';
import { COMPLETED_2026_CASES, scoreTransferCandidate, TRANSFER_DRIVERS } from './transfer';

describe('Gabriel Jesus destination regression', () => {
  it('uses the official Barcelona announcement to correct his current club', () => {
    expect(getVerifiedClubUpdate('Gabriel Jesus')).toMatchObject({
      club: 'Barcelona',
      verifiedAt: '2026-09-01',
    });
  });

  it('closes the old forecast after the transfer is completed', () => {
    expect(getDestinationOutlook('Gabriel Jesus', 'Arsenal')).toBeNull();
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

  it('records deferred arrival separately from transfer completion', () => {
    const transferCase = COMPLETED_2026_CASES.find((item) => item.player === 'Lucca Brughmans');

    expect(transferCase).toMatchObject({
      from: 'Genk',
      to: 'Liverpool',
      observedDrivers: ['Development pathway', 'Deferred arrival'],
    });
    expect(transferCase?.sources).toEqual([
      expect.stringContaining('liverpoolfc.com'),
      expect.stringContaining('premierleague.com'),
    ]);
  });
});
