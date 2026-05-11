import { TrackCard } from './TrackCard';
import { CopyAllButton } from './CopyAllButton';

export function ResultsPanel({ tracks, setTracks }) {
  if (tracks.length === 0) return null;

  const handleRemove = (index) => {
    const newTracks = [...tracks];
    newTracks.splice(index, 1);
    setTracks(newTracks);
  };

  const foundCount = tracks.filter(t => !t.notFound && t.url).length;

  return (
    <div className="mt-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-display font-medium text-white">
          <span className="text-spotify font-bold text-2xl drop-shadow-[0_0_5px_rgba(29,185,84,0.5)]">{foundCount}</span> מתוך {tracks.length} שירים נמצאו
        </h2>
        <CopyAllButton tracks={tracks} />
      </div>
      
      <div className="flex flex-col gap-3">
        {tracks.map((track, idx) => (
          <TrackCard 
            key={`${track.artist}-${track.song}-${idx}`} 
            track={track} 
            onRemove={() => handleRemove(idx)} 
          />
        ))}
      </div>
    </div>
  );
}
