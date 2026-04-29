import { FadeInView } from "@/components/ui/motion";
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
      title: "Restaurant QR Code Ordering System and Management System",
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
        <FadeInView>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Growth &amp; Learning
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-4" />
          <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
            Constantly evolving my skills and exploring new technologies
          </p>
        </FadeInView>

        {/* Currently Learning */}
        <div className="mb-16">
          <FadeInView direction="left" delay={0.1}>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-2 h-2 bg-blue-400 rounded-full inline-block" />
              Currently Learning
            </h3>
          </FadeInView>

          <div className="grid md:grid-cols-2 gap-6">
            {learningItems.map((item, index) => (
              <FadeInView
                key={item.title}
                delay={0.2 + index * 0.1}
                distance={20}
                className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-blue-400/50 transition-all group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors shrink-0">
                    <item.icon className="text-blue-400" size={28} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-200 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>

        {/* Currently Building */}
        <div>
          <FadeInView direction="left" delay={0.3}>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="w-2 h-2 bg-purple-400 rounded-full inline-block" />
              Currently Building
            </h3>
          </FadeInView>

          <div className="grid md:grid-cols-3 gap-6">
            {buildingItems.map((item, index) => (
              <FadeInView
                key={item.title}
                delay={0.4 + index * 0.1}
                distance={20}
                className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-purple-400/50 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 shrink-0" />
                  <p className="text-slate-200 font-medium group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Growth;
