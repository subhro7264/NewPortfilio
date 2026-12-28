import { X, ExternalLink, Github } from 'lucide-react';
import GlassCard from './GlassCard';

export default function ProjectDrawer({ project, onClose }) {
  if (!project) return null;

  return (
    <GlassCard className="fixed right-4 sm:right-6 bottom-16 z-40 w-[340px] max-w-[calc(100vw-2rem)] p-6 bg-zinc-950/90 border-zinc-700/80">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close details"
        className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-50 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
      <span
        className="text-[10px] font-mono font-semibold uppercase tracking-wider"
        style={{ color: project.accentColor }}
      >
        {project.category}
      </span>
      <h3 className="text-xl font-bold text-zinc-50 mt-1 pr-6">{project.title}</h3>
      <p className="text-xs text-zinc-300 mt-2 leading-relaxed">{project.description}</p>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-[10px] font-mono rounded-md bg-zinc-900 border border-zinc-700 text-zinc-200"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="flex gap-2.5 mt-5">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-zinc-900 border border-zinc-700 hover:border-indigo-400 text-xs font-medium text-zinc-100 transition"
          >
            <Github className="w-3.5 h-3.5" /> Code
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold transition"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Live Demo
          </a>
        )}
      </div>
    </GlassCard>
  );
}
