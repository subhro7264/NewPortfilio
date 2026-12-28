// import { Sparkles, ArrowRight } from 'lucide-react';

// export default function IntroOverlay({ onJump }) {
//   return (
//     <section className="absolute inset-x-0 bottom-16 sm:bottom-20 z-20 flex flex-col items-center px-4 pointer-events-none">
//       <div className="pointer-events-auto text-center max-w-2xl space-y-3.5">
//         <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-200">
//           <Sparkles className="w-3 h-3 text-indigo-400" />
//           <span>WEST BENGAL, INDIA &bull; LIVE INTERACTIVE 3D</span>
//         </div>
//         <p className="text-sm sm:text-base text-zinc-400 max-w-lg mx-auto">
//           I build Mern-Stack products end to end — document schemas in MongoDB, APIs in Express and Node,
//            and interfaces in React that people actually enjoy using.
//         </p>
//         <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
//           <button
//             type="button"
//             onClick={() => onJump(2)}
//             className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold text-sm hover:brightness-110 transition cursor-pointer flex items-center gap-2 shadow-[0_0_24px_rgba(99,102,241,0.35)]"
//           >
//             <span>Explore Projects</span>
//             <ArrowRight className="w-4 h-4" />
//           </button>
//           <button
//             type="button"
//             onClick={() => onJump(1)}
//             className="px-5 py-2.5 rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-sm font-medium text-zinc-100 hover:border-indigo-500/60 transition cursor-pointer"
//           >
//             View Skills
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }


import { Sparkles, ArrowRight, FileText, Download, ExternalLink } from 'lucide-react';
import resumePdf from '../../Assets/Resume_subhrohazra.pdf';

const DEFAULT_RESUME_FILE = 'Resume_subhrohazra.pdf';

export default function IntroOverlay({
  onJump,
  resumeUrl = resumePdf,
  resumeFileName = DEFAULT_RESUME_FILE,
}) {
  return (
    <section className="absolute inset-x-0 bottom-12 sm:bottom-16 z-20 flex flex-col items-center px-4 pointer-events-none">
      <div className="pointer-events-auto text-center max-w-2xl w-full space-y-3.5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-200">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span>WEST BENGAL, INDIA &bull; </span>
        </div>

        <p className="text-sm sm:text-base text-zinc-400 max-w-lg mx-auto">
          I build Mern-Stack products end to end — document schemas in MongoDB, APIs in Express and Node,
          and interfaces in React that people actually enjoy using.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => onJump(2)}
            className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold text-sm hover:brightness-110 transition cursor-pointer flex items-center gap-2 shadow-[0_0_24px_rgba(99,102,241,0.35)]"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onJump(1)}
            className="px-5 py-2.5 rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800 text-sm font-medium text-zinc-100 hover:border-indigo-500/60 transition cursor-pointer"
          >
            View Skills
          </button>
        </div>

        {/* Resume Section */}
        <div className="mx-auto mt-2 max-w-md flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800 hover:border-emerald-500/40 transition">
          <div className="flex items-center gap-2.5 text-left min-w-0">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-zinc-100 leading-tight">
                Resume / CV
              </p>
              <p className="text-[11px] font-mono text-zinc-400 truncate">
                {resumeFileName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200 hover:border-indigo-500/60 hover:text-white transition flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View</span>
            </a>
            <a
              href={resumeUrl}
              download={resumeFileName}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25 transition flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}