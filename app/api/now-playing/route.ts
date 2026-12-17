import { getNowPlaying } from '@/lib/spotify';
import { NextResponse } from 'next/server';

const CACHE_CONTROL = 'public, s-maxage=30, stale-while-revalidate=60';

export async function GET() {
  try {
    return NextResponse.json(await getNowPlaying(), {
      headers: { 'Cache-Control': CACHE_CONTROL },
    });
  } catch {
    return NextResponse.json(
      { isPlaying: false },
      { status: 500, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
