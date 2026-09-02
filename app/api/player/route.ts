import { NextRequest, NextResponse } from 'next/server';
import { createBaselineForecast, playerAge } from '../../../lib/forecast/baseline';
import { getDestinationOutlook, getVerifiedClubUpdate } from '../../../lib/forecast/destinations';
import { searchFootballPlayer } from '../../../lib/providers/thesportsdb';
import { formatPosition } from '../../../lib/display/player';

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim();
  if (!query || query.length < 3)
    return NextResponse.json({ error: 'Enter at least three characters.' }, { status: 400 });
  try {
    const providerIdentity = await searchFootballPlayer(query);
    if (!providerIdentity)
      return NextResponse.json({ error: 'No football player found.' }, { status: 404 });
    const clubUpdate = getVerifiedClubUpdate(providerIdentity.name);
    const identity = clubUpdate ? { ...providerIdentity, club: clubUpdate.club } : providerIdentity;
    const forecast = createBaselineForecast(identity);
    const transferOutlook = getDestinationOutlook(identity.name, identity.club);
    const age = playerAge(identity.birthDate);
    const initials = identity.name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const player = {
      isLive: true,
      name: identity.name,
      initials,
      photo: identity.photo,
      club: identity.club,
      country: identity.country,
      age,
      pos: formatPosition(identity.position),
      value: forecast.currentEstimate,
      change: forecast.annualChange,
      color: '#4dd4ac',
      confidence: forecast.confidence,
      modelVersion: forecast.modelVersion,
      generatedAt: forecast.generatedAt,
      limitations: forecast.limitations,
      transferFramework: forecast.transferFramework,
      transferOutlook,
      stats: [
        ['Age', String(age)],
        ['Position', formatPosition(identity.position)],
        ['Profile', 'Verified'],
        ['Forecast', 'Baseline'],
      ],
      history: forecast.history,
      forecast: forecast.points.map((point) => point.estimate),
      forecastRange: forecast.points,
      teams: [],
      form: [],
    };
    return NextResponse.json(
      {
        player,
        identity,
        forecast,
        source: {
          provider: clubUpdate ? 'TheSportsDB with official club correction' : 'TheSportsDB',
          retrievedAt: new Date().toISOString(),
          ...(clubUpdate ? { correctionSource: clubUpdate.source } : {}),
        },
      },
      { headers: { 'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600' } },
    );
  } catch (error) {
    const timeout = error instanceof Error && error.name === 'AbortError';
    return NextResponse.json(
      {
        error: timeout
          ? 'Player data provider timed out.'
          : 'Player data is temporarily unavailable.',
      },
      { status: 503 },
    );
  }
}
