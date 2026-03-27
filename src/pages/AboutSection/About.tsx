import { motion } from "motion/react";
import { Settings, BarChart3, Zap } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: Settings,
      title: "System Design Thinking",
      description: "I think in flows, not just features",
    },
    {
      icon: BarChart3,
      title: "Data & Logic Focus",
      description: "Schema first, UI second",
    },
    {
      icon: Zap,
      title: "Continuous Improvement",
      description: "Always learning, always building",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            About Me
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-12" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className=" text-slate-300 leading-relaxed">
              I am a self-taught Full-Stack Developer and a fourth-year Computer
              Science student at Ramkhamhaeng University. After graduating from
              high school, I did not have sufficient financial resources to
              continue my education immediately, so I began working in graphic
              design to support myself while developing my professional skills.
            </p>
            <p className=" text-slate-300 leading-relaxed">
              However, my true goal has always been to become a programmer. I
              started learning programming independently to build a solid
              foundation in software development while saving money to pursue a
              university degree.
            </p>
            <p className=" text-slate-300 leading-relaxed">
              I chose Ramkhamhaeng University because its flexible academic
              structure allows me to effectively balance my studies and work.
              During my studies, I have had the opportunity to take on freelance
              web application development projects, which have given me
              practical experience and a deeper understanding of real-world
              software development.
            </p>
            <p className=" text-slate-300 leading-relaxed">
              I place strong emphasis on software architecture, actively
              applying Object-Oriented Programming (OOP) principles and GoF
              Design Patterns when designing systems.
            </p>
            <p className=" text-slate-300 leading-relaxed">
              I am currently seeking an internship opportunity where I can
              contribute to real-world projects and bring my strengths in time
              management, design thinking, and solid software engineering skills
              to a dynamic team.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Timeline */}
            <div className="mt-8 space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <div className="w-px h-full bg-slate-700 mt-2" />
                </div>
                <div>
                  <div className="text-blue-400 font-semibold">Student</div>
                  <div className="text-slate-400 text-sm">
                    Started coding journey
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-purple-400 rounded-full" />
                  <div className="w-px h-full bg-slate-700 mt-2" />
                </div>
                <div>
                  <div className="text-purple-400 font-semibold">
                    System Designer
                  </div>
                  <div className="text-slate-400 text-sm">
                    Learned to think in architectures
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                </div>
                <div>
                  <div className="text-blue-400 font-semibold">
                    Full-Stack Builder
                  </div>
                  <div className="text-slate-400 text-sm">
                    Building production-ready systems
                  </div>
                </div>
              </div>
            </div>

            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl hover:border-blue-400/50 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
                    <highlight.icon className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-slate-400">{highlight.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
