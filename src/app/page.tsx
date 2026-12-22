
"use client";

import { motion } from "framer-motion";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Code2, Mail, UserRound } from "lucide-react";

import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
const technologies = [
  "Python",
  "JavaScript",
  "React",
  "Next.js",
  "Django",
  "SQL",
];

export default function Home() {
  return (
    <main className="portfolio-shell min-h-screen overflow-x-clip">
      {/* NAVIGATION */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-[#090b0e]/85 backdrop-blur-xl">
        <div className="container-main flex h-[76px] items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight">
            Ronald<span className="accent-text">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#about"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              About
            </a>
            <a
              href="#skills"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Contact
            </a>
          </div>

          <a
            href="mailto:ronaldroi77@gmail.com"
            className="outline-button hidden items-center gap-2 rounded-full px-4 py-2 text-sm md:flex"
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

    

{/* HERO */}
<section className="relative isolate min-h-[100svh] pt-[76px] pb-6 lg:pb-0">

  {/* CINEMATIC TECH BACKGROUND */}
  
  <div className="container-main relative z-10 grid items-center gap-8 py-5 lg:min-h-[calc(100svh-76px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(400px,0.9fr)] lg:gap-10 lg:py-3">
    <motion.div
      initial={{ opacity: 0, x: -25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-2xl"
    >

      {/* HEADLINE */}
      <h1 className="text-[clamp(2.5rem,3.8vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.06em]">
  <span className="block whitespace-nowrap">
    Building software.
  </span>

  <span className="block whitespace-nowrap">
    Solving problems.
  </span>

  <span className="accent-text block whitespace-nowrap">
    Creating impact.
  </span>
</h1>

      {/* DESCRIPTION */}
      <p className="mt-4 max-w-lg text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
        I'm Ronald Roi, a Full-Stack Software Engineer
        interested in building practical, user-focused applications
        with modern technologies and thoughtful engineering.
      </p>

      {/* ACTION BUTTONS */}
      <div className="mt-6 flex flex-wrap gap-3">
        <motion.a
          href="#projects"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="accent-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
        >
          Explore my projects
          <ArrowUpRight size={16} />
        </motion.a>

        <motion.a
          href="#contact"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="outline-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm"
        >
          Contact me
          <Mail size={15} />
        </motion.a>
      </div>

      {/* SOCIAL LINKS */}
      <div className="mt-7 flex items-center gap-5">
        <span className="text-[10px] tracking-wider text-gray-600 uppercase">
          Find me on
        </span>

        <motion.a
          href="https://github.com/RonaldRoi2003"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          whileHover={{ y: -3, color: "#b5f36b" }}
          className="text-gray-500"
        >
          <Code2 size={19} />
        </motion.a>

        <motion.a
          href="https://linkedin.com/in/RonaldRoi"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          whileHover={{ y: -3, color: "#b5f36b" }}
          className="text-gray-500"
        >
          <UserRound size={19} />
        </motion.a>

        <motion.a
          href="mailto:ronaldroi77@gmail.com"
          aria-label="Email"
          whileHover={{ y: -3, color: "#b5f36b" }}
          className="text-gray-500"
        >
          <Mail size={19} />
        </motion.a>
      </div>

    </motion.div>

    {/* RIGHT COLUMN: LANDSCAPE PROFILE CARD */}
<motion.div
  initial={{ opacity: 0, x: 25, scale: 0.97 }}
  animate={{ opacity: 1, x: 0, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  whileHover={{ y: -5 }}
  className="w-full max-w-[490px] justify-self-center lg:justify-self-end"
>
  
<div className="glass-card w-full overflow-hidden rounded-2xl border border-white/[0.09] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.25)]">

  {/* HEADER */}
  <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
    <div className="flex items-center gap-3">
      <Code2 size={18} className="accent-text" />

      <div>
        <p className="text-[10px] font-semibold tracking-wider text-gray-300 uppercase">
          Developer Profile
        </p>
        <p className="mt-1 text-[9px] text-gray-600">
          Software Engineering
        </p>
      </div>
    </div>

    <span className="text-[10px] text-gray-600">01 / 01</span>
  </div>

  {/* IDENTITY */}
  <div className="py-4">
    <h2 className="text-lg font-semibold tracking-tight text-white">
      Ronald Roi John Koang
    </h2>

    <p className="mt-1 text-xs text-gray-400">
      Junior Full-Stack Software Engineer
    </p>
  </div>

  {/* TECHNOLOGIES AND EDUCATION */}
  <div className="grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-4">

    {/* TECHNOLOGIES */}
    <div>
      <p className="section-label mb-3">
        Technical Toolkit
      </p>

      <div className="grid grid-cols-2 gap-2">
        {technologies.map((tech, index) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            whileHover={{ y: -2 }}
            className="flex items-center justify-center whitespace-nowrap rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-2.5 text-[10px] text-gray-300"
          >
            {tech}
          </motion.div>
        ))}
      </div>
    </div>

    {/* EDUCATION */}
    <div className="border-l border-white/[0.07] pl-4">
      <p className="section-label mb-3">
        Education
      </p>

      <p className="text-[11px] font-medium leading-4 text-gray-200">
        Bachelor of Science with Honours in Computer Science
      </p>

      <p className="mt-3 text-[10px] leading-4 text-[#b5f36b]">
        Second Class Honours (Upper Division)
      </p>

      <p className="mt-3 text-[9px] leading-4 text-gray-500">
        INES-Ruhengeri
      </p>

      <p className="mt-1 text-[9px] text-gray-600">
        2026
      </p>
    </div>
  </div>

  {/* LOCATION */}
  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
    <div>
      <p className="text-[9px] tracking-wider text-gray-600 uppercase">
        Location
      </p>
      <p className="mt-1 text-[11px] text-gray-300">
        Kigali, Rwanda
      </p>
    </div>

    <ArrowUpRight size={15} className="accent-text" />
  </div>

</div>

</motion.div>

  </div>
</section>


{/* ABOUT SECTION */}
<section
  id="about"
  className="container-main border-t border-white/[0.07] py-20 sm:py-24"
>
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
    className="max-w-4xl"
  >
    <p className="section-label">
      01 / About Me
    </p>

    <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
      Engineering ideas into{" "}
      <span className="accent-text">
        practical solutions.
      </span>
    </h2>

    <div className="mt-7 max-w-3xl space-y-5 text-sm leading-8 text-gray-400 sm:text-base">
      <p>
        I'm Ronald Roi John Koang, a Computer Science graduate
        and Junior Full-Stack Software Engineer passionate about
        building practical digital solutions that address
        real-world problems.
      </p>

      <p>
        My experience spans frontend and backend web development,
        database technologies, and independent software projects.
        Through academic research and practical development,
        I've also explored machine learning, IoT and intelligent
        systems.
      </p>

      <p>
        I value continuous learning, effective collaboration
        and thoughtful engineering. My goal is to keep developing
        as a software engineer while contributing to technology
        that creates meaningful impact.
      </p>
    </div>

    <div className="mt-8 flex flex-wrap gap-3">
      <a
        href="#projects"
        className="accent-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
      >
        Explore my work
        <ArrowUpRight size={15} />
      </a>

      <a
        href="#contact"
        className="outline-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs"
      >
        Get in touch
        <Mail size={15} />
      </a>
    </div>
  </motion.div>
</section>

      {/* SKILLS SECTION */}
      <Skills />

      {/* PROJECTS */}
      <Projects />

      {/* EXPERIENCE */}
      <Experience />

      {/* CONTACT */}
      <Contact />

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06]">
        <div className="container-main flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            © 2026 Ronald Roi John Koang
          </p>
          <p className="text-xs text-gray-600">
            Designed & built with Next.js and React.
          </p>
        </div>
      </footer>
    </main>
  );
}
