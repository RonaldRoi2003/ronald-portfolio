
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Brain,
  ArrowUpRight,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Languages used to develop applications and work with data.",
    icon: Code2,
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Layout,
    skills: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Backend Development",
    description: "Developing server-side applications and APIs.",
    icon: Server,
    skills: ["Django", "Django REST Framework", "REST APIs"],
  },
  {
    number: "04",
    title: "Databases",
    description: "Working with data storage and database structures.",
    icon: Database,
    skills: ["SQLite", "SQL", "Database Design"],
  },
  {
    number: "05",
    title: "Tools & Workflow",
    description: "Tools that support development and collaboration.",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "npm"],
  },
  {
    number: "06",
    title: "Emerging Technologies",
    description: "Exploring intelligent systems and connected devices.",
    icon: Brain,
    skills: ["Machine Learning", "IoT", "ESP32", "Signal Processing"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="container-main border-t border-white/[0.07] py-20 sm:py-24"
    >
      {/* SECTION HEADING */}
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="section-label">02 / Technical Skills</p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            My technical{" "}
            <span className="accent-text">toolkit.</span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-7 text-gray-400">
          Technologies and tools I use across software development,
          from building web applications to exploring intelligent systems.
        </p>
      </div>

      {/* SKILL CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.article
              key={group.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.1,
              }}
              whileHover={{
                y: -6,
                borderColor: "rgba(181,243,107,0.32)",
                transition: { duration: 0.25 },
              }}
              className="group relative flex min-h-[235px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors duration-300"
            >
              {/* CARD HEADER */}
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#b5f36b]/15 bg-[#b5f36b]/[0.06]">
                  <Icon
                    size={21}
                    className="text-[#b5f36b] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <span className="text-xs tracking-widest text-gray-600">
                  {group.number}
                </span>
              </div>

              {/* CARD CONTENT */}
              <div className="mt-7">
                <h3 className="text-lg font-semibold tracking-tight text-gray-100">
                  {group.title}
                </h3>

                <p className="mt-2 min-h-[44px] text-xs leading-6 text-gray-500">
                  {group.description}
                </p>
              </div>

              {/* TECHNOLOGY TAGS */}
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-[10px] font-medium text-gray-300 transition-colors duration-300 group-hover:border-white/[0.12]"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* DECORATIVE ARROW */}
              <ArrowUpRight
                size={16}
                className="pointer-events-none absolute bottom-6 right-6 text-gray-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b5f36b]"
              />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
