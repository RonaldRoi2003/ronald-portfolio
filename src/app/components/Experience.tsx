
"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  CalendarDays,
  MapPin,
  Code2,
  Database,
  Users,
  ArrowUpRight,
} from "lucide-react";

const responsibilities = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Contributed to the development of the hotel website prototype using React, focusing primarily on frontend implementation.",
  },
  {
    icon: Database,
    title: "Database-Related Activities",
    description:
      "Participated in database-related work as part of the team's collaborative development activities.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Worked with other developers, contributed to shared tasks, and gained practical experience in collaborative software development.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "CSS",
  "Database-Related Work",
  "Team Collaboration",
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="container-main border-t border-white/[0.07] py-20 sm:py-24"
    >
      {/* SECTION INTRODUCTION */}
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="section-label">
            04 / Professional Experience
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
            Where I've{" "}
            <span className="accent-text">worked.</span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-7 text-gray-400">
          Practical experience gained through collaborative software
          development, frontend implementation, and real-world
          development workflows.
        </p>
      </div>

      {/* EXPERIENCE CARD */}
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65 }}
        whileHover={{
          y: -5,
          borderColor: "rgba(181,243,107,0.28)",
          transition: { duration: 0.25 },
        }}
        className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors duration-300 sm:p-9"
      >
        {/* SUBTLE BACKGROUND GLOW */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#b5f36b]/[0.025] blur-[90px] transition-all duration-500 group-hover:bg-[#b5f36b]/[0.055]" />

        {/* EXPERIENCE HEADER */}
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-start">

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#b5f36b]/20 bg-[#b5f36b]/[0.06]">
              <Briefcase size={25} className="text-[#b5f36b]" />
            </div>

            <div>
              <p className="text-[10px] font-semibold tracking-[0.15em] text-gray-500 uppercase">
                Internship Experience
              </p>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Junior Software Developer Intern
              </h3>

              <p className="mt-2 text-sm font-medium text-gray-400">
                N@tcom
              </p>
            </div>
          </div>

          {/* INTERNSHIP STATUS */}
          <div className="flex items-center gap-2 self-start rounded-full border border-[#b5f36b]/20 bg-[#b5f36b]/[0.06] px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b5f36b]" />
            <span className="text-[10px] font-medium text-[#b5f36b]">
              Completed
            </span>
          </div>
        </div>

        {/* EMPLOYMENT DETAILS */}
        <div className="relative mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/[0.07] pt-5">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <CalendarDays size={15} className="text-[#b5f36b]" />
            28 March – 29 May 2026
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <MapPin size={15} className="text-[#b5f36b]" />
            Kigali, Rwanda
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Briefcase size={15} className="text-[#b5f36b]" />
            2 months
          </div>
        </div>

        {/* EXPERIENCE DESCRIPTION */}
        <div className="relative mt-8">
          <p className="section-label mb-3">
            About the Experience
          </p>

          <p className="max-w-4xl text-sm leading-8 text-gray-400">
            Completed a software development internship at N@tcom,
            where I worked with a development team on a prototype
            business website for a hotel in Musanze, Rwanda. My
            primary responsibility was frontend development using
            React, alongside participation in database-related
            activities and collaborative development tasks.
          </p>
        </div>

        {/* RESPONSIBILITIES */}
        <div className="relative mt-9 border-t border-white/[0.07] pt-7">
          <p className="section-label mb-5">
            Roles & Contributions
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {responsibilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                  }}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.018] p-5 transition-colors duration-300 hover:border-[#b5f36b]/20"
                >
                  <Icon
                    size={21}
                    className="text-[#b5f36b]"
                  />

                  <h4 className="mt-4 text-sm font-semibold text-gray-200">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-xs leading-6 text-gray-500">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* TECHNOLOGIES */}
        <div className="relative mt-8 border-t border-white/[0.07] pt-7">
          <p className="section-label mb-4">
            Technologies & Skills
          </p>

          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[10px] font-medium text-gray-300 transition-colors duration-300 hover:border-[#b5f36b]/35 hover:text-[#b5f36b]"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* PROJECT OUTCOME */}
        <div className="relative mt-8 flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-200">
              Internship Project
            </p>

            <p className="mt-1 text-xs leading-6 text-gray-500">
              Hotel Business Website · Musanze, Rwanda
            </p>

            <p className="mt-2 text-[10px] text-gray-600">
              Prototype remained unfinished and was not deployed
              when the internship ended.
            </p>
          </div>

          <ArrowUpRight
            size={18}
            className="shrink-0 text-[#b5f36b]"
          />
        </div>

        {/* BOTTOM ACCENT */}
        <div className="absolute bottom-0 left-0 h-px w-0 bg-[#b5f36b] transition-all duration-500 group-hover:w-full" />

      </motion.article>
    </section>
  );
}
