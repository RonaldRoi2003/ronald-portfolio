
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Activity,
  ShieldCheck,
  Building2,
} from "lucide-react";

const projects = [
  {
    number: "01",
    slug: "predictive-maintenance",
    title: "Predictive Maintenance of Handpumps",
    category: "ACADEMIC RESEARCH · MACHINE LEARNING · IoT",
    description:
      "A predictive maintenance research project exploring how acoustic and vibration signals can be analysed using machine learning to identify potential mechanical faults in rural handpumps.",
    status: "Research Prototype",
    statusColor: "lime",
    icon: Activity,
    technologies: [
      "Python",
      "Machine Learning",
      "ESP32",
      "Signal Processing",
      "SQLite",
      "IoT",
    ],
    highlights: [
      "Machine-learning models trained using acoustic and vibration features.",
      "Monitoring dashboard developed for presenting system results.",
      "Hardware partially implemented; demonstration conducted through simulation.",
    ],
    featured: true,
  },
  {
    number: "02",
    slug: "civiclens",
    title: "CivicLens",
    category: "INDEPENDENT PROJECT · CIVIC TECHNOLOGY",
    description:
      "A civic information and claim-verification platform designed to support public claim submissions, source examination, and reviewer-led fact-checking workflows.",
    status: "In Development",
    statusColor: "lime",
    icon: ShieldCheck,
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "Next.js",
      "React",
      "REST APIs",
    ],
    highlights: [
      "Public claim submission and checking interface.",
      "Source classification and information management.",
      "Reviewer dashboard and fact-checking workflow.",
    ],
    featured: true,
  },
  {
    number: "03",
    slug: "hotel-business-website",
    title: "Hotel Business Website",
    category: "INTERNSHIP · FRONTEND DEVELOPMENT · TEAM PROJECT",
    description:
      "A collaborative website prototype for a hotel in Musanze, Rwanda, developed during my Junior Software Developer internship at N@tcom.",
    status: "Prototype · Not Deployed",
    statusColor: "neutral",
    icon: Building2,
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Team Collaboration",
    ],
    highlights: [
      "Contributed primarily to frontend development using React.",
      "Participated in database-related activities.",
      "Collaborated with team members on an unfinished prototype.",
    ],
    featured: false,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="container-main border-t border-white/[0.07] py-20 sm:py-24"
    >
      {/* SECTION INTRODUCTION */}
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="section-label">
            03 / Selected Projects
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Work that reflects{" "}
            <span className="accent-text">my thinking.</span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-7 text-gray-400">
          A selection of academic, independent, and collaborative
          projects demonstrating my interests in software engineering,
          intelligent systems, and practical problem-solving.
        </p>
      </div>

      {/* PROJECT CARDS */}
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.6,
                delay: (index % 2) * 0.12,
              }}
              whileHover={{
                y: -6,
                borderColor: "rgba(181,243,107,0.3)",
                transition: { duration: 0.25 },
              }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors duration-300 sm:p-8 ${
                !project.featured ? "lg:col-span-2" : ""
              }`}
            >
              {/* SUBTLE CARD LIGHT */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#b5f36b]/[0.025] blur-[80px] transition-opacity duration-500 group-hover:bg-[#b5f36b]/[0.06]" />

              {/* PROJECT IDENTITY */}
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#b5f36b]/15 bg-[#b5f36b]/[0.06]">
                    <Icon size={22} className="text-[#b5f36b]" />
                  </div>

                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.13em] text-gray-500 sm:text-[10px]">
                      {project.category}
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                      Project {project.number}
                    </p>
                  </div>
                </div>

                <motion.div
                  whileHover={{ rotate: 45 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-gray-500 transition-colors group-hover:border-[#b5f36b]/30 group-hover:text-[#b5f36b]"
                >
                  <ArrowUpRight size={18} />
                </motion.div>
              </div>

              {/* TITLE, STATUS AND DESCRIPTION */}
              <div className="relative mt-8">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <span
                    className={`rounded-full border px-2.5 py-1 text-[9px] font-medium ${
                      project.statusColor === "lime"
                        ? "border-[#b5f36b]/20 bg-[#b5f36b]/[0.06] text-[#b5f36b]"
                        : "border-white/10 bg-white/[0.03] text-gray-400"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
                  {project.description}
                </p>
              </div>

              {/* HIGHLIGHTS AND TECHNOLOGIES */}
              <div
                className={`relative mt-7 grid gap-6 border-t border-white/[0.07] pt-6 ${
                  project.featured
                    ? "grid-cols-1"
                    : "md:grid-cols-2"
                }`}
              >
                {/* PROJECT HIGHLIGHTS */}
                <div>
                  <p className="mb-4 text-[10px] font-semibold tracking-[0.14em] text-gray-500 uppercase">
                    Highlights & Contributions
                  </p>

                  <ul className="space-y-3">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-xs leading-6 text-gray-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b5f36b]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* TECHNOLOGIES */}
                <div
                  className={
                    project.featured
                      ? "border-t border-white/[0.07] pt-5"
                      : "border-t border-white/[0.07] pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0"
                  }
                >
                  <p className="mb-4 text-[10px] font-semibold tracking-[0.14em] text-gray-500 uppercase">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-medium text-gray-300 transition-colors duration-300 group-hover:border-white/[0.13]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* READ PROJECT DETAILS BUTTON */}
              <div className="relative mt-7 border-t border-white/[0.07] pt-6">
                <a
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.025] px-5 py-3 text-xs font-semibold text-gray-200 transition-all duration-300 hover:border-[#b5f36b]/40 hover:bg-[#b5f36b]/[0.07] hover:text-[#b5f36b]"
                >
                  Read project details

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>

              {/* BOTTOM ACCENT */}
              <div className="pointer-events-none absolute bottom-0 left-0 h-px w-0 bg-[#b5f36b] transition-all duration-500 group-hover:w-full" />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
