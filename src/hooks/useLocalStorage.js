import { useState } from 'react';

const ENV_MAP = {
  gemini_key:     import.meta.env.VITE_GEMINI_API_KEY      || '',
  spotify_id:     import.meta.env.VITE_SPOTIFY_CLIENT_ID   || '',
  spotify_secret: import.meta.env.VITE_SPOTIFY_CLIENT_SECRET || '',
};

export function useLocalStorage(key, defaultValue = '') {
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) || ENV_MAP[key] || defaultValue;
    } catch {
      return ENV_MAP[key] || defaultValue;
    }
  });

  const set = (newVal) => {
    setValue(newVal);
    try { localStorage.setItem(key, newVal); } catch {}
  };

  return [value, set];
}
