import { useState } from 'react';

export function CopyAllButton({ tracks }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const urls = tracks
      .filter(t => !t.notFound && t.url)
      .map(t => t.url);
      
    if (urls.length === 0) return;

    navigator.clipboard.writeText(urls.join('\n'))
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
  };

  const validCount = tracks.filter(t => !t.notFound && t.url).length;
  
  if (tracks.length === 0) return null;

  return (
    <button
      onClick={handleCopy}
      disabled={validCount === 0}
      className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 transform ${
        validCount === 0 
          ? 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
          : copied 
            ? 'bg-spotify text-black shadow-[0_0_15px_rgba(29,185,84,0.5)] scale-105' 
            : 'bg-white text-black hover:bg-gray-200 hover:scale-105 shadow-lg'
      }`}
    >
      {copied ? '✓ הועתק בהצלחה!' : `העתק ${validCount} קישורים`}
    </button>
  );
}
