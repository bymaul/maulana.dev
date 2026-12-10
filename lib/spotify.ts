export interface SpotifyData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

export interface SpotifyTrack {
  name: string;
  artists: { name: string }[];
  album: { images: { url: string }[] };
  external_urls: { spotify: string };
}

export interface SpotifyCurrentPlayback {
  is_playing?: boolean;
  item?: SpotifyTrack;
}

export interface SpotifyRecentlyPlayed {
  items?: { track: SpotifyTrack }[];
}
