import { NextRequest, NextResponse } from 'next/server';
import { searchMulti } from '@/lib/tmdb';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query');
  const page = parseInt(searchParams.get('page') || '1', 10);

  if (!query || query.trim().length === 0) {
    return NextResponse.json({ results: [], total_pages: 0, total_results: 0, page: 1 });
  }

  try {
    const data = await searchMulti(query, page);
    // Filter to only movies and TV shows (exclude person results)
    const filtered = {
      ...data,
      results: data.results.filter((r) => r.media_type === 'movie' || r.media_type === 'tv'),
    };
    return NextResponse.json(filtered);
  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json(
      { error: 'Failed to search' },
      { status: 500 }
    );
  }
}
