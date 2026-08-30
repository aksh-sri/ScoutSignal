import { NextRequest, NextResponse } from 'next/server';
import { createBaselineForecast, playerAge } from '../../../lib/forecast/baseline';
import { getDestinationOutlook } from '../../../lib/forecast/destinations';
import { searchFootballPlayer } from '../../../lib/providers/thesportsdb';

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim();
  if (!query || query.length < 3)
    return NextResponse.json({ error: 'Enter at least three characters.' }, { status: 400 });
  try {
    const identity = await searchFootballPlayer(query);
    if (!identity)
      return NextResponse.json({ error: 'No football player found.' }, { status: 404 });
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
      pos: identity.position.replace('Centre-', 'C ').slice(0, 12),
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
        ['Position', identity.position.slice(0, 12)],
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
        source: { provider: 'TheSportsDB', retrievedAt: new Date().toISOString() },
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
