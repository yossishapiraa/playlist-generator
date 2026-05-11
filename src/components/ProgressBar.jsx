export function ProgressBar({ progress, message }) {
  if (!message && progress === 0) return null;
  
  return (
    <div className="mt-4">
      <div className="flex justify-between text-sm text-gray-400 mb-1">
        <span>{message}</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-spotify h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
