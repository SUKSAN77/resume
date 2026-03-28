import { motion } from "motion/react";
import {
  Boxes,
  Braces,
  Database,
  GitBranch,
  Layout,
  MessageSquare,
  PenTool,
  Server,
  ShipWheel,
  type LucideIcon,
} from "lucide-react";

interface TechMapProps {
  category: string;
  techs: { name: string; color: string }[];
  categoryIndex: number;
}

const iconByTechName: Record<string, LucideIcon> = {
  React: Braces,
  "Next.js": Layout,
  TypeScript: Braces,
  "Tailwind CSS": Layout,
  "Express (TypeScript)": Server,
  "REST API": Boxes,
  PostgreSQL: Database,
  MySQL: Database,
  GitHub: GitBranch,
  "ClickUp / Slack": MessageSquare,
  Docker: ShipWheel,
  Figma: PenTool,
};

function getTechIcon(name: string) {
  return iconByTechName[name] ?? Braces;
}

const TechMap = ({ category, techs, categoryIndex }: TechMapProps) => {
  return (
    <div>
      <h3 className="text-lg sm:text-xl font-semibold text-slate-300 mb-5 sm:mb-6 flex items-center gap-3">
        <span className="w-2 h-2 bg-blue-400 rounded-full" />
        {category}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {techs.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="relative group cursor-pointer"
          >
            <div
              className="absolute inset-0 bg-linear-to-r opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10"
              style={{
                backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
              }}
            />
            <div className="p-4 sm:p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-blue-400/50 transition-all min-h-22 sm:min-h-28 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 sm:gap-3 text-center">
                {(() => {
                  const TechIcon = getTechIcon(tech.name);

                  return (
                    <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-600/80 bg-slate-900/70 flex items-center justify-center group-hover:border-blue-300/60 group-hover:bg-slate-900 transition-colors">
                      <TechIcon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 group-hover:text-blue-300 transition-colors" />
                    </span>
                  );
                })()}
                <div
                  className={`text-sm sm:text-lg font-semibold bg-linear-to-r ${tech.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform inline-block`}
                >
                  {tech.name}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TechMap;
