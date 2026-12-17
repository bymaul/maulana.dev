export interface Song {
  isPlaying: boolean;
  title: string;
  artist: string;
  albumImageUrl: string;
  songUrl: string;
}

export type SpotifyData = Song | { isPlaying: false };

interface SpotifyTrack {
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
  external_urls: { spotify: string };
}

interface SpotifyCurrentPlayback {
  is_playing?: boolean;
  item?: SpotifyTrack;
}

interface SpotifyRecentlyPlayed {
  items?: { track: SpotifyTrack }[];
}

const {
  SPOTIFY_CLIENT_ID: id,
  SPOTIFY_CLIENT_SECRET: secret,
  SPOTIFY_REFRESH_TOKEN: refresh,
} = process.env;

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string | null> {
  if (!id || !secret || !refresh) return null;
  if (cachedToken && Date.now() < cachedToken.expiresAt) return cachedToken.value;

  try {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
      cache: 'no-store',
    });
    if (!response.ok) return null;

    const { access_token, expires_in } = await response.json();
    if (!access_token) return null;

    cachedToken = {
      value: access_token,
      expiresAt: Date.now() + (expires_in ?? 3600) * 1000 - 60_000,
    };
    return access_token;
  } catch {
    return null;
  }
}

async function fetchSpotify<T>(path: string, token: string): Promise<T | null> {
  const response = await fetch(`https://api.spotify.com/v1/me/player/${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  return response.ok && response.status !== 204 ? response.json() : null;
}

export async function getNowPlaying(): Promise<SpotifyData> {
  const token = await getAccessToken();
  if (!token) return { isPlaying: false };

  const current = await fetchSpotify<SpotifyCurrentPlayback>('currently-playing', token);
  let track = current?.item;
  if (!track) {
    const recent = await fetchSpotify<SpotifyRecentlyPlayed>('recently-played?limit=1', token);
    track = recent?.items?.[0]?.track;
  }
  if (!track) return { isPlaying: false };

  return {
    isPlaying: Boolean(current?.item && current.is_playing),
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(', '),
    albumImageUrl: track.album.images[0]?.url || '',
    songUrl: track.external_urls.spotify,
  };
}
