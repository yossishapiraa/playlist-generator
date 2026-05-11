import { useState } from 'react';

function PasswordInput({ label, value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  
  return (
    <div className="mb-4 group">
      <label className="block text-sm text-gray-400 mb-1.5 transition-colors group-focus-within:text-spotify">{label}</label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-spotify/50 focus:border-spotify/50 transition-all shadow-inner pl-16 font-mono text-sm"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400 hover:text-white px-2 py-1 bg-white/5 hover:bg-white/10 rounded transition-colors"
        >
          {show ? 'הסתר' : 'הצג'}
        </button>
      </div>
    </div>
  );
}

export function ApiKeysPanel({ keys, setKeys }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
      <h3 className="text-gray-200 font-display font-semibold mb-4 text-lg">הגדרות API</h3>
      <PasswordInput
        label="Gemini API Key"
        value={keys.geminiKey}
        onChange={setKeys.setGeminiKey}
        placeholder="AIzaSy..."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <PasswordInput
          label="Spotify Client ID"
          value={keys.spotifyId}
          onChange={setKeys.setSpotifyId}
          placeholder="Client ID"
        />
        <PasswordInput
          label="Spotify Client Secret"
          value={keys.spotifySecret}
          onChange={setKeys.setSpotifySecret}
          placeholder="Client Secret"
        />
      </div>
    </div>
  );
}
