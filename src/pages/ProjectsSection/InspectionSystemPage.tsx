import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function InspectionSystemPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-6 py-16 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
        </motion.div>

        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-10"
        >
          <p className="text-blue-300 text-sm mb-3">Soraxis | 2025 - Present</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Inspection System</h1>
          <p className="text-slate-300 max-w-3xl leading-relaxed">
            Full-stack inspection platform for equipment installation and recurring verification workflows, designed for field operations with QR processes and map-based geolocation.
          </p>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid md:grid-cols-2 gap-4 mb-10"
        >
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
            <div className="text-xs text-slate-400 mb-2">Frontend</div>
            <div className="text-slate-100">React + TypeScript (PWA)</div>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
            <div className="text-xs text-slate-400 mb-2">Backend</div>
            <div className="text-slate-100">Express + TypeScript (REST API)</div>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
            <div className="text-xs text-slate-400 mb-2">Database</div>
            <div className="text-slate-100">PostgreSQL (Prisma ORM)</div>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-slate-900/60 p-4">
            <div className="text-xs text-slate-400 mb-2">Cloud</div>
            <div className="text-slate-100">AWS S3</div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-slate-700/60 bg-slate-900/50 p-6 md:p-8 mb-8"
        >
          <h2 className="text-2xl font-semibold mb-4">What I Built</h2>
          <ul className="space-y-3 text-slate-300 leading-relaxed">
            <li>Architected the full-stack structure with a modular feature-based approach for scalability.</li>
            <li>Implemented secure session-based authentication and file handling with AWS S3 integration.</li>
            <li>Built QR code generation and scanning workflows for equipment installation and inspection tasks.</li>
            <li>Developed an offline-capable PWA for inspectors in real-world field environments.</li>
            <li>Integrated Google Maps and MapTiler to support first-time coordinate pinning and subsequent location verification.</li>
            <li>Designed a mobile-first UI focused on speed, clarity, and practical on-site usage.</li>
          </ul>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl border border-amber-400/30 bg-amber-500/5 p-6 mb-10"
        >
          <div className="flex items-center gap-2 text-amber-300 mb-3">
            <Lock size={16} />
            Confidential Project Notice
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Source code and UI screens are under NDA and cannot be publicly shared. A private demo can be provided on request.
          </p>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap gap-3"
        >
          <a
            href="https://example.com/private-demo/inspection-system"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 hover:bg-blue-400 transition-colors text-white px-4 py-2 font-semibold"
          >
            View Private Demo
            <ArrowUpRight size={16} />
          </a>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-600 text-slate-200 hover:border-blue-300 hover:text-blue-300 transition-colors px-4 py-2 font-semibold"
          >
            Back Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
