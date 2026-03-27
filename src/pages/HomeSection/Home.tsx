import Github from "@/components/icons/Github";
import Linkedin from "@/components/icons/Linkedin";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Mail } from "lucide-react";
import { motion } from "motion/react";

const Home = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="home">
      <AnimateBackground />
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 pt-20 sm:px-6 lg:px-8">
        <div className="space-y-6 flex flex-col w-full max-w-6xl">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-blue-400 text-base sm:text-xl mb-4 flex items-center gap-2"
            >
              <span className="w-12 h-px bg-blue-400" />
              Hi, I'm SUKSAN M.
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-7xl lg:text-9xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent tracking-wide sm:tracking-wider lg:tracking-widest break-words"
            >
              FULL STACK
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-6xl lg:text-8xl font-bold bg-linear-to-r tracking-wide sm:tracking-wider lg:tracking-widest break-words"
            >
              DEVELOPER
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-white/80 max-w-2xl text-sm sm:text-base">
              {`I’m a fourth-year Computer Science student at Ramkhamhaeng
                University and a self-taught full-stack developer. I build
                real-world applications using React and backend technologies,
                focusing on practical solutions.`}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              onClick={scrollToProjects}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              View Projects
              <ArrowRight size={20} />
            </Button>
            <a href="https://canva.link/bu2eh83hgbixeir" target="_blank" rel="noopener noreferrer">
              <Button className="px-6 py-3 border border-slate-600 hover:border-blue-400 text-slate-300 hover:text-blue-400 rounded-lg flex items-center gap-2 transition-all cursor-pointer hover:scale-105">
                <Download size={20} />
                Download Resume
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="https://github.com/SUKSAN77"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-slate-700 hover:border-blue-400 rounded-lg text-slate-400 hover:text-blue-400 transition-all hover:scale-110"
            >
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/suksan-mahaniyom/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 border border-slate-700 hover:border-blue-400 rounded-lg text-slate-400 hover:text-blue-400 transition-all hover:scale-110"
            >
              <Linkedin />
            </a>
            <a
              href="mailto:kornkung_080@hotmail.com"
              className="p-3 border border-slate-700 hover:border-blue-400 rounded-lg text-slate-400 hover:text-blue-400 transition-all hover:scale-110"
            >
              <Mail size={24} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const AnimateBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
    </div>
  );
};

export default Home;
