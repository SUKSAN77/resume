import { motion } from "motion/react";
import { ProjectCard, type Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "Inspection System",
    description:
      "Confidential inspection platform with QR workflow, geolocation pinning, and offline-ready operations.",
    note: "Due to confidentiality, I cannot share the demo or source code. However, the project report is available for more details.",
    stack: [
      "React + TypeScript",
      "Express + TypeScript",
      "PostgreSQL",
      "AWS S3",
    ],
    buttonLabel: "View Details",
    demoUrl: "/projects/inspection-system",
    isBlankDemo: false,
  },
  {
    title: "Design Patterns Playground",
    description:
      "A hands-on repository demonstrating Creational, Structural, and Behavioral patterns with practical examples in TypeScript and Kotlin, including Factory Method, Builder, Adapter, Facade, Strategy, and Memento.",
    stack: ["TypeScript", "Kotlin", "Design Patterns", "OOP"],
    demoUrl: "https://github.com/SUKSAN77/design-patterns",
    isBlankDemo: true,
  },
  {
    title: "Equipment Management System Frontend",
    description:
      "A responsive frontend for managing equipment inventory, including CRUD operations and real-time updates.",
    note: "I am unable to provide a full demo or source code for this project, as my contribution was limited to the frontend. However, you can review the project report for more details.",
    stack: ["Next.js", "React + TypeScript", "Tailwind CSS"],
    buttonLabel: "View GitHub",
    demoUrl: "https://github.com/SUKSAN77/Equipment-Management-System-Frontend",
    moreUrl:
      "https://1drv.ms/b/c/e3fbec543ff7dd7c/IQAUdJruJ_hFQLF24qfCoA7QAU4Yzwnn1ahDqWTHMGhP8kA?e=HE6T53",
    buttonMoreLabel: "View Report",
    isBlankDemo: true,
  },
  {
    title: "Quotation App",
    description:
      "Full-stack quotation management system in a Turborepo monorepo, covering auth, role-based access, customer and product management, quotations, statuses, payment conditions, and activity tracking.",
    note: "Monorepo architecture with separate frontend and backend apps, Prisma migrations, and API collections for Bruno/Postman testing.",
    stack: [
      "React + Vite + TypeScript",
      "Express + TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "Turborepo",
    ],
    demoUrl: "https://suksan77.github.io/quotation-app-demo/",
    isBlankDemo: true,
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="px-4 py-16 sm:px-6 lg:px-8 lg:min-h-screen lg:flex lg:items-center bg-slate-900/50"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            My Exeperience in Projects
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-blue-400 to-purple-400 mx-auto mb-4" />
          <p className="text-center text-slate-400 max-w-2xl mx-auto">
            Here are some of the projects I have worked on, showcasing my skills
            in software development, design patterns, and full-stack
            architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
