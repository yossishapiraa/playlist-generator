import { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ApiKeysPanel } from './components/ApiKeysPanel';
import { ProgressBar } from './components/ProgressBar';
import { StatusMessage } from './components/StatusMessage';
import { ResultsPanel } from './components/ResultsPanel';

import { useLocalStorage } from './hooks/useLocalStorage';
import { callGemini } from './hooks/useGemini';
import { getSpotifyToken, searchAllTracks } from './hooks/useSpotify';

function App() {
  const [vibeText, setVibeText] = useState('');
  const [selectedGenres, setSelectedGenres] = useState(new Set());
  const [selectedMoods, setSelectedMoods] = useState(new Set());
  const [artistsText, setArtistsText] = useState('');
  const [songCount, setSongCount] = useState(20);

  const [geminiKey, setGeminiKey] = useLocalStorage('gemini_key');
  const [spotifyId, setSpotifyId] = useLocalStorage('spotify_id');
  const [spotifySecret, setSpotifySecret] = useLocalStorage('spotify_secret');

  const [tracks, setTracks] = useState([]);
  const [status, setStatus] = useState({
    type: 'idle',
    message: '',
    progress: 0
  });

  const handleGenerate = async () => {
    if (!geminiKey)
      return setStatus({ type: 'error', message: 'נא להזין Gemini API Key', progress: 0 });
    if (!spotifyId || !spotifySecret)
      return setStatus({ type: 'error', message: 'נא להזין Spotify credentials', progress: 0 });
    if (!vibeText && selectedGenres.size === 0 && selectedMoods.size === 0 && !artistsText)
      return setStatus({ type: 'error', message: "תאר ויב, בחר ז'אנר, מצב רוח, או אמן", progress: 0 });

    setTracks([]);
    setStatus({ type: 'loading', message: 'מנתח את הבקשה...', progress: 10 });

    try {
      const songList = await callGemini({
        vibeText, genres: selectedGenres, moods: selectedMoods, artists: artistsText, count: songCount, apiKey: geminiKey
      });

      setStatus({ type: 'loading', message: 'מתחבר ל-Spotify...', progress: 35 });
      const token = await getSpotifyToken(spotifyId, spotifySecret);
      setStatus({ type: 'loading', message: 'מחפש שירים...', progress: 45 });

      const results = await searchAllTracks(token, songList, (pct) => {
        const current = Math.round(songList.length * pct / 100);
        setStatus({
          type: 'loading',
          message: `מחפש שירים (${current}/${songList.length})...`,
          progress: 45 + Math.round(pct * 0.5)
        });
      });

      setTracks(results);
      setStatus({ type: 'success', message: '', progress: 100 });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'שגיאה לא ידועה', progress: 0 });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white p-4 md:p-8 overflow-hidden font-sans selection:bg-spotify selection:text-black" dir="rtl">
      
      {/* Ambient background glowing orbs */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-spotify/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-emerald-600/10 rounded-full mix-blend-screen filter blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-teal-800/10 rounded-full mix-blend-screen filter blur-[150px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <header className="mb-12 text-center mt-6">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-400 drop-shadow-sm">
            🎵 Playlist <span className="bg-gradient-to-r from-spotify to-emerald-400 text-transparent bg-clip-text">Generator</span>
          </h1>
          <p className="text-gray-400 text-lg font-medium tracking-wide">תאר את הויב — ה-AI יבנה את הפלייליסט</p>
        </header>

        <main className="space-y-6">
          <InputForm
            vibeText={vibeText} setVibeText={setVibeText}
            selectedGenres={selectedGenres} setSelectedGenres={setSelectedGenres}
            selectedMoods={selectedMoods} setSelectedMoods={setSelectedMoods}
            artistsText={artistsText} setArtistsText={setArtistsText}
            songCount={songCount} setSongCount={setSongCount}
          />

          <ApiKeysPanel
            keys={{ geminiKey, spotifyId, spotifySecret }}
            setKeys={{ setGeminiKey, setSpotifyId, setSpotifySecret }}
          />

          <button
            onClick={handleGenerate}
            disabled={status.type === 'loading'}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform ${
              status.type === 'loading'
                ? 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
                : 'bg-spotify hover:bg-spotify-hover text-black shadow-[0_0_20px_rgba(29,185,84,0.3)] hover:shadow-[0_0_30px_rgba(29,185,84,0.5)] hover:-translate-y-1'
            }`}
          >
            {status.type === 'loading' ? '✨ מייצר קסם...' : '✨ צור פלייליסט עכשיו'}
          </button>

          {status.type === 'loading' && (
            <ProgressBar progress={status.progress} message={status.message} />
          )}

          <StatusMessage status={status} />

          <ResultsPanel tracks={tracks} setTracks={setTracks} />
        </main>
        


      </div>
    </div>
  );
}

export default App;
