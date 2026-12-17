'use client';

import type { Song, SpotifyData } from '@/lib/spotify';
import { useEffect, useState } from 'react';

function useMounted(delay: number = 0) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return isMounted;
}

function useNowPlaying() {
  const [data, setData] = useState<Song | null>();

  useEffect(() => {
    let pending: AbortController | undefined;

    const refresh = async () => {
      if (document.hidden || pending) return;

      const controller = new AbortController();
      pending = controller;
      const timeout = setTimeout(() => controller.abort(), 15_000);
      try {
        const response = await fetch('/api/now-playing', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Spotify request failed: ${response.status}`);
        const playback: SpotifyData = await response.json();
        if (pending) setData('title' in playback ? playback : null);
      } catch {
        if (pending) setData((previous) => previous ?? null);
      } finally {
        clearTimeout(timeout);
        pending = undefined;
      }
    };

    refresh();
    const interval = setInterval(refresh, 30_000);
    window.addEventListener('focus', refresh);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', refresh);
      pending?.abort();
      pending = undefined;
    };
  }, []);

  return { data: data ?? null, isLoading: data === undefined };
}

export { useMounted, useNowPlaying };
