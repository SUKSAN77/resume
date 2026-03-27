import { motion } from "motion/react";
import TechMap from "./TechMap";

export function TechStack() {
  const techStack = {
    Frontend: [
      { name: "React", color: "from-cyan-400 to-blue-500" },
      { name: "Next.js", color: "from-slate-400 to-slate-600" },
      { name: "TypeScript", color: "from-blue-400 to-blue-600" },
      { name: "Tailwind CSS", color: "from-cyan-400 to-teal-500" },
    ],
    Backend: [
      { name: "Express (TypeScript)", color: "from-cyan-400 to-blue-400" },
      { name: "REST API", color: "from-green-400 to-emerald-500" },
      { name: "PostgreSQL", color: "from-blue-500 to-indigo-600" },
      { name: "MySQL", color: "from-orange-400 to-amber-500" },
    ],
    Tools: [
      { name: "GitHub", color: "from-blue-500 to-indigo-600" },
      { name: "ClickUp / Slack", color: "from-orange-400 to-yellow-500" },
      { name: "Docker", color: "from-blue-500 to-cyan-500" },
      { name: "Figma", color: "from-orange-500 to-red-500" },
    ],
  };

  return (
    <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            Tech Stack
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-4" />
          <p className="text-center text-slate-400 mb-12 sm:mb-16 max-w-2xl mx-auto text-sm sm:text-base">
            Technologies I use to build robust, scalable applications
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(techStack).map(([category, techs], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <TechMap
                category={category}
                techs={techs}
                categoryIndex={categoryIndex}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
