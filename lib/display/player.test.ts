import { describe, expect, it } from 'vitest';
import { formatPosition } from './player';

describe('player display formatting', () => {
  it('shows Centre-Forward without truncating it', () => {
    expect(formatPosition('Centre-Forward')).toBe('Centre Forward');
  });

  it('keeps an already readable position intact', () => {
    expect(formatPosition('Attacking Midfield')).toBe('Attacking Midfield');
  });
});
