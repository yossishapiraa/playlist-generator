import { ChipSelector } from './ChipSelector';
import { genres } from '../constants/genres';
import { moods } from '../constants/moods';

export function InputForm({ 
  vibeText, setVibeText,
  selectedGenres, setSelectedGenres,
  selectedMoods, setSelectedMoods,
  artistsText, setArtistsText,
  songCount, setSongCount 
}) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl transition-all">
      <div className="mb-6 group">
        <label className="block text-gray-300 font-medium mb-2 transition-colors group-focus-within:text-spotify">תאר את הויב או סוג הפלייליסט</label>
        <textarea
          value={vibeText}
          onChange={(e) => setVibeText(e.target.value)}
          placeholder="לדוגמה: פלייליסט ישראלי רגוע לנסיעה ארוכה בלילה..."
          className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify/50 focus:border-spotify/50 transition-all min-h-[100px] resize-y shadow-inner"
          dir="auto"
        />
      </div>

      <ChipSelector 
        label="ז'אנרים" 
        items={genres} 
        selected={selectedGenres} 
        onChange={setSelectedGenres} 
      />
      
      <ChipSelector 
        label="מצב רוח" 
        items={moods} 
        selected={selectedMoods} 
        onChange={setSelectedMoods} 
      />

      <div className="mb-6 group">
        <label className="block text-gray-300 font-medium mb-2 transition-colors group-focus-within:text-spotify">אמנים דומים (מופרדים בפסיק)</label>
        <input
          type="text"
          value={artistsText}
          onChange={(e) => setArtistsText(e.target.value)}
          placeholder="לדוגמה: חנן בן ארי, טונה, Radiohead"
          className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-spotify/50 focus:border-spotify/50 transition-all shadow-inner"
          dir="auto"
        />
      </div>

      <div className="mb-2 group">
        <label className="block text-gray-300 font-medium mb-2 transition-colors group-focus-within:text-spotify">כמות שירים</label>
        <input
          type="number"
          min="1"
          max="300"
          value={songCount || ''}
          onChange={(e) => setSongCount(e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="לדוגמה: 20"
          className="w-full md:w-1/3 bg-black/40 border border-white/10 rounded-xl p-4 text-white font-display font-bold text-xl placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-spotify/50 focus:border-spotify/50 transition-all shadow-inner"
          dir="auto"
        />
      </div>
    </div>
  );
}
