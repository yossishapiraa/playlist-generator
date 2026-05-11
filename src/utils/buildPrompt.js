export function buildPrompt({ vibeText, genres, moods, artists, count }) {
  const lines = [];
  if (vibeText)        lines.push(`Vibe/description: ${vibeText}`);
  if (genres.size > 0) lines.push(`Genres: ${[...genres].join(', ')}`);
  if (moods.size > 0)  lines.push(`Moods: ${[...moods].join(', ')}`);
  if (artists)         lines.push(`Similar artists: ${artists}`);

  return `You are an expert music curator with deep knowledge of all genres and eras.

Generate a playlist of exactly ${count} songs based on:
${lines.join('\n')}

STRICT RULES:
- Return ONLY a raw JSON array — no markdown, no explanation, no extra text
- Each object must have exactly two fields: "artist" and "song"
- Use the EXACT official name as it appears on Spotify (critical for search accuracy)
- Mix well-known hits with deeper cuts and hidden gems
- Do not repeat the same artist more than twice
- If similar artists were given, include their songs and branch to related artists

OUTPUT (return ONLY this, nothing else):
[{"artist":"Artist Name","song":"Song Title"},{"artist":"Artist Name","song":"Song Title"}]`;
}
