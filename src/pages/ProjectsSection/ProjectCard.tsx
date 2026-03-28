import {
  ArrowUpRight,
  Boxes,
  Briefcase,
  Cog,
  Waypoints,
} from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export type Project = {
  title: string;
  description: string;
  note?: string;
  stack: string[];
  demoUrl?: string;
  buttonLabel?: string;
  moreUrl?: string;
  buttonMoreUrl?: string;
  buttonMoreLabel?: string;
  isBlankDemo?: boolean;
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

function renderProjectIcon(title: string) {
  const className =
    "w-4 h-4 text-slate-300 group-hover:text-blue-300 transition-colors";

  if (title === "Inspection System") {
    return <Waypoints className={className} />;
  }

  if (title === "Design Patterns Playground") {
    return <Boxes className={className} />;
  }

  if (title === "Quotation App") {
    return <Cog className={className} />;
  }

  return <Briefcase className={className} />;
}

function getButtonLabel(project: Project) {
  if (project.buttonLabel) {
    return project.buttonLabel;
  }

  if (!project.demoUrl) {
    return "View Demo";
  }

  return project.demoUrl.includes("github.com") ? "View GitHub" : "View Demo";
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      key={project.title}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group h-full"
    >
      <div className="h-full rounded-2xl border border-slate-700/60 bg-slate-800/40 p-4 sm:p-5 transition-all duration-300 group-hover:border-blue-400/60 group-hover:shadow-[0_20px_60px_-25px_rgba(56,189,248,0.45)]">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg border border-slate-600/80 bg-slate-900/70 flex items-center justify-center group-hover:border-blue-300/60 group-hover:bg-slate-900 transition-colors shrink-0">
              {renderProjectIcon(project.title)}
            </span>
            <h3 className="text-xl font-semibold text-slate-100 leading-tight">
              {project.title}
            </h3>
          </div>
        </div>

        <p className="text-slate-300 leading-relaxed mb-5 text-sm">
          {project.description}
        </p>

        {project.note && (
          <p className="text-slate-400 text-sm italic mb-5">{project.note}</p>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-3 py-1 rounded-full border border-slate-600/70 text-slate-300 bg-slate-900/70"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3 mt-auto">
          {project.moreUrl && (
            <Link
              to={project.moreUrl}
              target="_blank"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg border border-slate-500/70 bg-transparent text-slate-200 hover:bg-slate-700/50 hover:text-white transition-colors w-full sm:w-auto"
            >
              {getButtonLabel({
                ...project,
                buttonLabel: project.buttonMoreLabel,
              })}
              <ArrowUpRight size={16} />
            </Link>
          )}

          {project.demoUrl ? (
            <Link
              to={project.demoUrl}
              target={project.isBlankDemo ? "_blank" : undefined} 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-400 text-white transition-colors w-full sm:w-auto"
            >
              {getButtonLabel(project)}
              <ArrowUpRight size={16} />
            </Link>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
