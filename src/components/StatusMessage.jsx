export function StatusMessage({ status }) {
  if (!status.message) return null;

  const isError = status.type === 'error';
  const isSuccess = status.type === 'success';
  
  // Loading status is usually handled by ProgressBar, but just in case
  if (status.type === 'loading') return null;

  return (
    <div className={`mt-4 p-3 rounded-lg text-sm border ${
      isError ? 'bg-red-900/20 border-red-900/50 text-red-400' :
      isSuccess ? 'bg-green-900/20 border-green-900/50 text-green-400' :
      'bg-gray-800 border-gray-700 text-gray-300'
    }`}>
      {status.message}
    </div>
  );
}
