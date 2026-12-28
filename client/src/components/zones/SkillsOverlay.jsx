// import GlassCard from '../common/GlassCard';

// export default function SkillsOverlay({ activeSkill, onJump }) {
//   return (
//     <section className="absolute inset-x-0 bottom-16 sm:bottom-20 z-20 flex flex-col items-center px-4 pointer-events-none">
//       <GlassCard className="pointer-events-auto max-w-xl w-full border-indigo-500/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <div className="space-y-1">
//           <div className="flex items-center gap-2">
//             <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400">
//               Zone 02 &bull; Tech Constellation
//             </span>
//             <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
//               {activeSkill ? activeSkill.name : 'Hover a 3D Node'}
//             </span>
//           </div>
//           <h2 className="text-lg font-bold text-zinc-50">
//             {activeSkill ? activeSkill.name : 'Full-Stack MERN & AI Ecosystem'}
//           </h2>
//           <p className="text-xs text-zinc-400 leading-relaxed">
//             {activeSkill
//               ? activeSkill.desc
//               : 'Move your pointer over any glowing sphere in the 3D constellation to inspect architecture details.'}
//           </p>
//         </div>
//         <button
//           type="button"
//           onClick={() => onJump(2)}
//           className="shrink-0 px-4 py-2 rounded-xl bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 text-xs font-mono hover:bg-indigo-500/30 transition cursor-pointer"
//         >
//           Projects &rarr;
//         </button>
//       </GlassCard>
//     </section>
//   );
// }


import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiRedux,
  SiAxios,
  SiGooglegemini,
} from 'react-icons/si';
import { Code2 } from 'lucide-react';
import GlassCard from '../common/GlassCard';

const SKILL_LOGOS = [
  { key: 'html5', name: 'HTML5', icon: SiHtml5, color: '#F97316' },
  { key: 'css', name: 'CSS', icon: SiCss, color: '#60A5FA' },
  { key: 'javascript', name: 'JavaScript', icon: SiJavascript, color: '#FACC15' },
  { key: 'react 19', name: 'React 19', icon: SiReact, color: '#6366F1' },
  { key: 'node.js', name: 'Node.js', icon: SiNodedotjs, color: '#10B981' },
  { key: 'mongodb', name: 'MongoDB', icon: SiMongodb, color: '#34D399' },
  { key: 'express.js', name: 'Express.js', icon: SiExpress, color: '#A1A1AA' },
  { key: 'tailwind css', name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
  { key: 'redux toolkit', name: 'Redux Toolkit', icon: SiRedux, color: '#A855F7' },
  { key: 'axios', name: 'Axios', icon: SiAxios, color: '#8B5CF6' },
  { key: 'gemini ai', name: 'Gemini AI', icon: SiGooglegemini, color: '#C084FC' },
];

const SKILL_ALIASES = {
  'java script': 'javascript',
  react: 'react 19',
  express: 'express.js',
};

function getSkillKey(name = '') {
  const normalized = name.trim().toLowerCase();
  return SKILL_ALIASES[normalized] || normalized;
}

export default function SkillsOverlay({ activeSkill, onJump }) {
  const activeKey = activeSkill ? getSkillKey(activeSkill.name) : null;
  const activeMeta = activeKey
    ? SKILL_LOGOS.find((item) => item.key === activeKey)
    : null;
  const ActiveIcon = activeSkill?.icon || activeMeta?.icon || Code2;
  const activeColor = activeSkill?.color || activeMeta?.color || '#6366F1';

  return (
    <section className="absolute inset-x-0 bottom-8 sm:bottom-10 z-20 flex flex-col items-center px-4 pointer-events-none">
      <GlassCard className="pointer-events-auto max-w-xl w-full border-indigo-500/30 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            {/* Active Skill Logo (or 2x2 MERN cluster when idle) */}
            {activeSkill ? (
              <div
                style={{
                  backgroundColor: `${activeColor}1A`,
                  borderColor: `${activeColor}4D`,
                  boxShadow: `0 0 20px ${activeColor}33`,
                  color: activeColor,
                }}
                className="w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-all duration-200"
              >
                <ActiveIcon className="w-6 h-6" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/25 grid grid-cols-2 place-items-center p-2 shrink-0">
                <SiMongodb className="w-3.5 h-3.5 text-[#34D399]" />
                <SiExpress className="w-3.5 h-3.5 text-zinc-300" />
                <SiReact className="w-3.5 h-3.5 text-[#6366F1]" />
                <SiNodedotjs className="w-3.5 h-3.5 text-[#10B981]" />
              </div>
            )}

            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400">
                  Zone 02 &bull; Tech Constellation
                </span>
                <span
                  style={
                    activeSkill
                      ? {
                          backgroundColor: `${activeColor}1A`,
                          borderColor: `${activeColor}4D`,
                          color: activeColor,
                        }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    activeSkill
                      ? ''
                      : 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30'
                  }`}
                >
                  {activeSkill && <ActiveIcon className="w-3 h-3 shrink-0" />}
                  <span>{activeSkill ? activeSkill.name : 'Hover a 3D Node'}</span>
                </span>
              </div>
              <h2 className="text-lg font-bold text-zinc-50 leading-tight">
                {activeSkill ? activeSkill.name : 'Full-Stack MERN & AI Ecosystem'}
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {activeSkill
                  ? activeSkill.desc
                  : 'Move your pointer over any glowing sphere in the 3D constellation to inspect architecture details.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onJump(2)}
            className="shrink-0 self-start sm:self-center px-4 py-2 rounded-xl bg-indigo-500/20 border border-indigo-400/40 text-indigo-200 text-xs font-mono hover:bg-indigo-500/30 transition cursor-pointer"
          >
            Projects &rarr;
          </button>
        </div>

        {/* All Skill Logos Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-zinc-800/70">
          {SKILL_LOGOS.map(({ key, name, icon: Icon, color }) => {
            const isActive = activeKey === key;
            return (
              <span
                key={key}
                title={name}
                aria-label={name}
                style={
                  isActive
                    ? {
                        color,
                        backgroundColor: `${color}22`,
                        borderColor: `${color}66`,
                      }
                    : { color }
                }
                className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-all duration-200 ${
                  isActive
                    ? 'scale-110 opacity-100'
                    : activeKey
                      ? 'bg-zinc-900/60 border-zinc-800/80 opacity-35'
                      : 'bg-zinc-900/70 border-zinc-800 opacity-85'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
            );
          })}
        </div>
      </GlassCard>
    </section>
  );
}