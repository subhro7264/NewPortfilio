import { Compass } from 'lucide-react';

export default function BottomFooter({ activeZone }) {
  return (
    <footer className="absolute bottom-3 inset-x-4 z-30 flex items-center justify-between pointer-events-none text-[11px] font-mono text-zinc-400">
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/75 backdrop-blur-md border border-zinc-800">
        <Compass className="w-3.5 h-3.5 text-indigo-400" />
        <span className="hidden sm:inline">Scroll / Arrow Keys &bull; Drag to Roam &bull; Click Cards</span>
        <span className="sm:hidden">Swipe &bull; Tap &bull; Scroll</span>
      </div>
      <div className="hidden sm:block px-3 py-1 rounded-full bg-zinc-950/75 backdrop-blur-md border border-zinc-800 text-indigo-300">
        ZONE 0{activeZone + 1} / 04
      </div>
    </footer>
  );
}
