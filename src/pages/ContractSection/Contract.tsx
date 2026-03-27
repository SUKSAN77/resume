import { Briefcase, Mail, MessageSquareText } from "lucide-react";
import { motion } from "motion/react";

export function ContractPage() {
  return (
    <section
      id="contract"
      className="px-4 py-16 sm:px-6 lg:px-8 lg:min-h-screen lg:flex lg:items-center bg-linear-to-b from-slate-950 via-slate-900 to-slate-950"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
            Contract
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-4" />
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="text-2xl md:text-4xl font-bold mb-4">
            Let's Work Together
          </h3>
          <p className="text-slate-300 leading-relaxed max-w-2xl">
            Open to freelance and contract opportunities in frontend and
            full-stack development. If you have a project in mind, feel free to
            share your goals, timeline, and requirements.
          </p>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="grid sm:grid-cols-2 gap-4 mb-8"
        >
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-5">
            <div className="inline-flex items-center gap-2 text-blue-300 mb-3">
              <Briefcase size={16} />
              Services
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              React, TypeScript, API integration, admin dashboards, and
              maintainable web app architecture.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-5">
            <div className="inline-flex items-center gap-2 text-blue-300 mb-3">
              <MessageSquareText size={16} />
              Engagement
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Available for short-term implementation and long-term product
              support, depending on scope and timeline.
            </p>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-slate-700/60 bg-slate-900/50 p-6"
        >
          <h2 className="text-xl font-semibold mb-3">Contact</h2>
          <p className="text-slate-300 mb-4 text-sm">
            Send project details and I will reply with availability and a
            proposed plan.
          </p>
          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 hover:bg-blue-400 transition-colors text-white px-4 py-2 font-semibold"
          >
            <Mail size={16} />
            Email Me
          </a>
        </motion.section>
      </div>
    </section>
  );
}
