export function parseGeminiResponse(raw) {
  // הסר markdown fences אם קיימים
  let cleaned = raw.replace(/```json|```/gi, '').trim();

  // חלץ את ה-array גם אם יש טקסט לפניו
  const start = cleaned.indexOf('[');
  const end   = cleaned.lastIndexOf(']');
  if (start === -1 || end === -1)
    throw new Error('Gemini לא החזיר JSON תקין — נסה שוב');

  let parsed;
  try { parsed = JSON.parse(cleaned.slice(start, end + 1)); }
  catch { throw new Error('שגיאה בפענוח תשובת Gemini — נסה שוב'); }

  if (!Array.isArray(parsed) || parsed.length === 0)
    throw new Error('Gemini החזיר רשימה ריקה — נסה לשנות את התיאור');

  return parsed
    .filter(item => item?.artist && item?.song)
    .map(item => ({ artist: String(item.artist).trim(), song: String(item.song).trim() }));
}
