import { motion } from "motion/react";
import {
  BookOpen,
  Zap,
  Cloud,
  Gauge,
  Layers,
  TrendingUp,
  BarChart3,
} from "lucide-react";

export function Growth() {
  const learningItems = [
    {
      icon: BookOpen,
      title: "Clean Architecture",
      description: "Learning SOLID principles for maintainable software",
    },
    {
      icon: Layers,
      title: "System Design",
      description: "Studying scalability patterns and distributed systems",
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Deep diving into AWS services and infrastructure as code",
    },
    {
      icon: Gauge,
      title: "Performance Optimization",
      description:
        "Understanding profiling, caching, and optimization techniques",
    },
  ];

  const buildingItems = [
    {
      title:
        "Inspection System with QR workflow, geolocation pinning, and offline-ready operations (Freelance project)",
      icon: TrendingUp,
    },
    {
      title: "Restuarant QR Code Ordering System and Management System",
      icon: BarChart3,
    },
    {
      title: "Equipment System (Special Project for University)",
      icon: Zap,
    },
  ];

  return (
    <section id="growth" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Growth & Learning
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-4" />
          <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
            Constantly evolving my skills and exploring new technologies
          </p>
        </motion.div>

        {/* Currently Learning */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl font-bold mb-8 flex items-center gap-3"
          >
            <span className="w-2 h-2 bg-blue-400 rounded-full inline-block"></span>
            Currently Learning
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-6">
            {learningItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-blue-400/50 transition-all group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors flex-shrink-0">
                    <item.icon className="text-blue-400" size={28} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-200 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Currently Building */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-2xl font-bold mb-8 flex items-center gap-3"
          >
            <span className="w-2 h-2 bg-purple-400 rounded-full inline-block"></span>
            Currently Building
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-6">
            {buildingItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-400/50 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                  <p className="text-slate-200 font-medium group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Growth;
