import { NextRequest, NextResponse } from 'next/server';
import { discoverMoviesByGenre } from '@/lib/tmdb';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const genreId = searchParams.get('genreId');
  const sortBy = searchParams.get('sortBy') || 'popularity.desc';
  const page = parseInt(searchParams.get('page') || '1', 10);

  if (!genreId) {
    return NextResponse.json({ error: 'genreId is required' }, { status: 400 });
  }

  try {
    const data = await discoverMoviesByGenre(parseInt(genreId, 10), sortBy, page);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Discover API error:', error);
    return NextResponse.json(
      { error: 'Failed to discover movies' },
      { status: 500 }
    );
  }
}
