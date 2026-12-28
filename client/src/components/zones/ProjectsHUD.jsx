import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../../constants/zones';

export default function ProjectsHUD({
  category,
  onCategoryChange,
  projects,
  activeIndex,
  onStep,
  onInspect,
}) {
  return (
    <section className="absolute inset-x-0 bottom-14 sm:bottom-16 z-20 flex flex-col items-center gap-3 px-4 pointer-events-none">
      <div className="pointer-events-auto flex flex-wrap justify-center gap-1.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onCategoryChange(cat)}
            className={`px-3 py-1 rounded-full text-[11px] font-mono backdrop-blur-md border transition cursor-pointer ${
              category === cat
                ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                : 'bg-zinc-950/75 border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {projects.length > 0 && (
        <div className="pointer-events-auto flex items-center gap-3 sm:gap-4 px-4 py-2.5 rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-zinc-800 shadow-2xl">
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous Project"
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-700 text-indigo-300 hover:border-indigo-400 transition cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="text-center min-w-[160px] sm:min-w-[220px]">
            <div className="text-[10px] font-mono uppercase tracking-widest text-indigo-400">
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </div>
            <div className="text-sm font-bold text-zinc-50 truncate">
              {projects[activeIndex]?.title}
            </div>
            <button
              type="button"
              onClick={onInspect}
              className="text-[11px] font-mono text-indigo-300 hover:text-indigo-200 hover:underline cursor-pointer"
            >
              View Details &rarr;
            </button>
          </div>

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next Project"
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-700 text-indigo-300 hover:border-indigo-400 transition cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
