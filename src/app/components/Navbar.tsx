
"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Programming Languages",
    description: "Languages I use to develop software.",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    category: "Frontend Development",
    description: "Building responsive and interactive interfaces.",
    skills: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend Development",
    description: "Server-side development and application logic.",
    skills: ["Django", "Django REST Framework", "REST APIs"],
  },
  {
    category: "Database & Tools",
    description: "Data management and software development workflow.",
    skills: ["SQLite", "PostgreSQL", "Git", "GitHub", "VS Code"],
  },
  {
    category: "Exploring & Applied Technologies",
    description: "Technologies applied in academic and personal projects.",
    skills: ["Machine Learning", "IoT", "ESP32", "Signal Processing"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-spacing border-t border-white/[0.06]">
      <div className="container-main">
        <div className="max-w-2xl">
          <p className="section-label">02 / Technologies</p>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tools I work with<span className="accent-text">.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-400">
            Technologies and tools I use across software development,
            independent projects, and academic engineering work.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card rounded-xl p-6"
            >
              <p className="text-xs tracking-wider text-[#b5f36b] uppercase">
                {group.category}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}