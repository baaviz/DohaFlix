import { NextRequest, NextResponse } from 'next/server';
import { getTVSeasonDetails } from '@/lib/tmdb';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tvId = searchParams.get('tvId');
  const season = searchParams.get('season');

  if (!tvId || !season) {
    return NextResponse.json({ error: 'tvId and season are required' }, { status: 400 });
  }

  try {
    const data = await getTVSeasonDetails(parseInt(tvId, 10), parseInt(season, 10));
    return NextResponse.json(data);
  } catch (error) {
    console.error('TV Season API error:', error);
    return NextResponse.json({ error: 'Failed to fetch season details' }, { status: 500 });
  }
}
