const COLS = 16;
const ROWS = 7;

export default function LedWall() {
  const tiles = Array.from({ length: COLS * ROWS }, (_, i) => i);
  return (
    <div aria-hidden="true" className="grid gap-1 rounded-lg bg-emerald-900 p-2" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
      {tiles.map((i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        return (
          <span
            key={i}
            className={`led-tile aspect-square rounded-sm ${(col + row) % 5 === 0 ? 'bg-gold-300' : 'bg-emerald-300'}`}
            style={{ animationDelay: `${((col * 3 + row * 5) % 20) * 0.2}s` }}
          />
        );
      })}
    </div>
  );
}
