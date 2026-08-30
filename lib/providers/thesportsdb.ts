import type { PlayerIdentity } from '../domain';

type SportsDbPlayer = Record<string, unknown>;
const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/123';

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

export async function searchFootballPlayer(query: string): Promise<PlayerIdentity | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(`${BASE_URL}/searchplayers.php?p=${encodeURIComponent(query)}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Provider returned ${response.status}`);
    const body = (await response.json()) as { player?: SportsDbPlayer[] | null };
    const raw = body.player?.find((item) => text(item.strSport) === 'Soccer');
    if (!raw) return null;
    const id = text(raw.idPlayer),
      name = text(raw.strPlayer);
    if (!id || !name) return null;
    return {
      id,
      name,
      club: text(raw.strTeam) || 'Unattached',
      country: text(raw.strNationality) || 'Unknown',
      birthDate: text(raw.dateBorn) || null,
      position: text(raw.strPosition) || 'Unknown',
      photo: text(raw.strCutout) || text(raw.strThumb) || null,
    };
  } finally {
    clearTimeout(timeout);
  }
}
