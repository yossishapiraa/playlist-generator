export async function getSpotifyToken(clientId, clientSecret) {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + btoa(`${clientId}:${clientSecret}`)
    },
    body: 'grant_type=client_credentials'
  });
  const data = await res.json();
  if (!data.access_token)
    throw new Error('Spotify: credentials שגויים — בדוק Client ID ו-Secret');
  return data.access_token;
}

export async function searchTrack(token, artist, song) {
  const q   = encodeURIComponent(`track:${song} artist:${artist}`);
  const res = await fetch(
    `https://api.spotify.com/v1/search?q=${q}&type=track&limit=3&market=IL`,
    { headers: { 'Authorization': `Bearer ${token}` } }
  );
  const data  = await res.json();
  const items = data.tracks?.items;
  if (!items?.length) return null;

  // Prefer official versions — not remix/live/cover unless specified
  const best = items.find(t => {
    const n = t.name.toLowerCase();
    return !n.includes('remix') && !n.includes('live') && !n.includes('cover');
  }) || items[0];

  return {
    name:     best.name,
    artist:   best.artists.map(a => a.name).join(', '),
    url:      best.external_urls.spotify,
    image:    best.album?.images?.[1]?.url || best.album?.images?.[0]?.url || null,
    notFound: false
  };
}

export async function searchAllTracks(token, songList, onProgress) {
  const results = [];
  for (let i = 0; i < songList.length; i++) {
    try {
      const track = await searchTrack(token, songList[i].artist, songList[i].song);
      results.push(track ?? { ...songList[i], url: null, image: null, notFound: true });
    } catch {
      results.push({ ...songList[i], url: null, image: null, notFound: true });
    }
    onProgress(Math.round(((i + 1) / songList.length) * 100));
    // Rate limiting — 100ms between requests to avoid 429
    if (i < songList.length - 1) await new Promise(r => setTimeout(r, 100));
  }
  return results;
}
