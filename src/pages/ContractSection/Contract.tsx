import { Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";
import GithubIcon from "../../components/icons/Github";
import LinkedinIcon from "../../components/icons/Linkedin";

export function ContractPage() {
  return (
    <section
      id="contract"
      className="px-4 py-16 sm:px-6 lg:px-8 lg:min-h-screen lg:flex lg:items-center bg-slate-900/50"
    >
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Let&apos;s Connect
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-4" />
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Got a project in mind or just want to chat about tech? Feel free to
            reach out!
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 md:p-8"
        >
          <header className="mb-8">
            <h3 className="text-3xl font-semibold text-white mb-3">
              Get in Touch
            </h3>
            <p className="text-slate-300 leading-relaxed">
              I&apos;m open to new projects and collaboration opportunities.
              Reach out through any channel below.
            </p>
          </header>

          <div className="flex items-center gap-3 text-slate-300 mb-6">
            <MapPin className="w-5 h-5 text-slate-400" />
            <span>Based in Thailand, Bangkok, Bangkapi</span>
          </div>

          <div className="space-y-3">
            <a
              href="mailto:suksan.dev.work@gmail.com"
              className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:bg-slate-900 transition-colors"
            >
              <div className="rounded-lg bg-slate-800 text-slate-200 p-3">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white">suksan.dev.work@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/SUKSAN77"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:bg-slate-900 transition-colors"
            >
              <div className="rounded-lg bg-slate-800 text-slate-200 p-3">
                <GithubIcon />
              </div>
              <div>
                <p className="text-slate-400 text-sm">GitHub</p>
                <p className="text-white">github.com/SUKSAN77</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/suksan-mahaniyom/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4 hover:bg-slate-900 transition-colors"
            >
              <div className="rounded-lg bg-slate-800 text-slate-200 p-3">
                <LinkedinIcon />
              </div>
              <div>
                <p className="text-slate-400 text-sm">LinkedIn</p>
                <p className="text-white">linkedin.com/in/suksan-mahaniyom</p>
              </div>
            </a>
          </div>
        </motion.section>
      </div>
    </section>
  );
}
