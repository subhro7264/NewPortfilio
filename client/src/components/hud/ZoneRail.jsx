import { ZONES } from '../../constants/zones';

export default function ZoneRail({ activeZone, onJump }) {
  return (
    <aside className="hidden sm:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 pointer-events-none">
      {ZONES.map((z) => {
        const active = activeZone === z.id;
        return (
          <button
            key={z.id}
            type="button"
            onClick={() => onJump(z.id)}
            title={z.label}
            className="pointer-events-auto group flex items-center gap-2 cursor-pointer"
          >
            <span
              className={`text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-950/85 border border-zinc-800 transition ${
                active ? 'text-indigo-300 opacity-100' : 'text-zinc-400 opacity-0 group-hover:opacity-100'
              }`}
            >
              {z.label}
            </span>
            <span
              className={`w-2.5 h-2.5 rounded-full transition ${
                active
                  ? 'bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.8)] scale-125'
                  : 'bg-zinc-600 group-hover:bg-zinc-300'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
