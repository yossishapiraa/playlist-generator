export function ChipSelector({ label, items, selected, onChange }) {
  const toggle = (item) => {
    const next = new Set(selected);
    next.has(item) ? next.delete(item) : next.add(item);
    onChange(next);
  };

  return (
    <div className="mb-6">
      <h3 className="text-gray-300 font-medium mb-3">{label}</h3>
      <div className="flex flex-wrap gap-2.5">
        {items.map((item) => {
          const isSelected = selected.has(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggle(item)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 transform hover:scale-105 border ${
                isSelected
                  ? 'border-spotify bg-spotify/20 text-white shadow-[0_0_15px_rgba(29,185,84,0.3)]'
                  : 'border-white/10 text-gray-400 bg-white/5 hover:bg-white/10 hover:border-white/20 hover:text-white'
              }`}
            >
              {item} {isSelected && <span className="ml-1 text-spotify">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
