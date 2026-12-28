import { RotateCcw } from 'lucide-react';
import { ZONES } from '../../constants/zones';

export default function TopNavHUD({ activeZone, onJump, isFreeRoam, onToggleRoam, onReset }) {
  return (
    <header className="absolute top-4 inset-x-4 z-30 flex items-center justify-between gap-2 pointer-events-none">
      <button
        type="button"
        onClick={() => onJump(0)}
        className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-zinc-950/75 backdrop-blur-md border border-zinc-800 hover:border-indigo-500/60 transition cursor-pointer"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500/25 to-purple-500/25 border border-indigo-400/50 flex items-center justify-center font-mono font-bold text-indigo-300 text-xs">
          SH
        </div>
        <div className="hidden sm:block text-left leading-tight">
          <span className="block text-xs font-bold text-zinc-50 tracking-wide">SUBHRO HAZRA</span>
          
        </div>
      </button>

      <nav className="pointer-events-auto flex items-center gap-1 p-1.5 rounded-full bg-zinc-950/75 backdrop-blur-md border border-zinc-800 shadow-xl">
        {ZONES.map((z) => {
          const active = activeZone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => onJump(z.id)}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                active
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/50 shadow-[0_0_16px_rgba(99,102,241,0.25)]'
                  : 'text-zinc-400 hover:text-zinc-50 border border-transparent hover:bg-zinc-900'
              }`}
            >
              {z.label}
            </button>
          );
        })}
      </nav>

      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleRoam}
          className={`flex items-center gap-2 px-3 py-2 rounded-2xl backdrop-blur-md border text-xs font-mono transition cursor-pointer ${
            isFreeRoam
              ? 'bg-indigo-500/15 border-indigo-400/60 text-indigo-300'
              : 'bg-zinc-950/75 border-zinc-800 text-zinc-100 hover:border-indigo-500/50'
          }`}
          title="Toggle Free 3D Orbit Roam"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isFreeRoam ? 'bg-indigo-400' : 'bg-emerald-400 animate-pulse'
            }`}
          />
          <span className="hidden md:inline">{isFreeRoam ? 'Free Roam' : 'Guided Tour'}</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-zinc-950/75 hover:bg-zinc-900 backdrop-blur-md border border-zinc-800 hover:border-indigo-500/50 text-xs font-mono text-zinc-100 transition cursor-pointer"
          title="Reset Camera View"
        >
          <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden lg:inline">Reset</span>
        </button>
      </div>
    </header>
  );
}
