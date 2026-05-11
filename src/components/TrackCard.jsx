export function TrackCard({ track, onRemove }) {
  return (
    <div className={`group flex items-center gap-4 p-3.5 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl transition-all duration-300 ${
      track.notFound 
        ? 'opacity-50 grayscale' 
        : 'hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(0,0,0,0.4)]'
    }`}>
      {/* Image */}
      <div className="w-14 h-14 bg-black/50 flex-shrink-0 rounded-lg flex items-center justify-center overflow-hidden shadow-inner border border-white/5">
        {track.image ? (
          <img src={track.image} alt={track.name || track.song} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <span className="text-gray-500 text-2xl">♪</span>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 text-right">
        <h4 className="font-medium text-white truncate text-base" dir="auto">{track.name || track.song}</h4>
        <p className="text-sm text-gray-400 truncate mt-0.5" dir="auto">{track.artist}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 mr-2">
        {track.notFound ? (
          <span className="text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-full">לא נמצא</span>
        ) : (
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs bg-spotify hover:bg-spotify-hover text-black font-semibold px-4 py-2 rounded-full transition-all shadow-[0_0_10px_rgba(29,185,84,0.2)] hover:shadow-[0_0_15px_rgba(29,185,84,0.4)] hover:scale-105"
          >
            Spotify
          </a>
        )}
        <button
          onClick={onRemove}
          className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-full transition-all"
          title="הסר מהרשימה"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
