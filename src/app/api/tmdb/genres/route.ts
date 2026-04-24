import { NextResponse } from 'next/server';
import { getGenres } from '@/lib/tmdb';

export async function GET() {
  try {
    const data = await getGenres();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Genres API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch genres' },
      { status: 500 }
    );
  }
}
