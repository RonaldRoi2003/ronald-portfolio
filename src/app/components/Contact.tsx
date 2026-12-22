
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Code2,
  UserRound,
} from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "ronaldroi77@gmail.com",
    description: "Send me a professional enquiry",
    href: "mailto:ronaldroi77@gmail.com",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/RonaldRoi",
    description: "Connect with me professionally",
    href: "https://linkedin.com/in/RonaldRoi",
    icon: UserRound,
  },
  {
    label: "GitHub",
    value: "github.com/RonaldRoi2003",
    description: "Explore my development work",
    href: "https://github.com/RonaldRoi2003",
    icon: Code2,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="container-main border-t border-white/[0.07] py-20 sm:py-24"
    >
      {/* SECTION INTRODUCTION */}
      <div className="mb-12">
        <p className="section-label">
          05 / Get In Touch
        </p>

        <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Let's create something{" "}
          <span className="accent-text">
            meaningful.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
          I'm open to junior software engineering opportunities,
          professional connections, collaborations and projects
          where I can contribute, learn and grow.
        </p>
      </div>

      {/* CONTACT CONTENT */}
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">

        {/* LEFT: CALL TO ACTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018] p-7 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b5f36b]/[0.045] blur-[90px]" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#b5f36b]/20 bg-[#b5f36b]/[0.06]">
              <Mail size={22} className="text-[#b5f36b]" />
            </div>

            <h3 className="mt-7 text-2xl font-semibold tracking-tight text-white">
              Have an opportunity or an idea?
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              I'd be glad to hear from you. Let's discuss how
              we could work together or build something useful.
            </p>
          </div>

          <motion.a
            href="mailto:ronaldroi77@gmail.com"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#b5f36b] px-5 py-3 text-sm font-semibold text-[#090b0e] transition hover:bg-[#c5ff7b]"
          >
            Send me an email
            <ArrowUpRight size={16} />
          </motion.a>
        </motion.div>

        {/* RIGHT: CONTACT LINKS */}
        <div className="space-y-3">
          {contactLinks.map((item, index) => {
            const Icon = item.icon;
            const isEmail = item.label === "Email";

            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noopener noreferrer"}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  x: 5,
                  borderColor: "rgba(181,243,107,0.3)",
                }}
                className="group flex min-h-[100px] items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.018] p-5 transition-colors duration-300 sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] transition-colors duration-300 group-hover:border-[#b5f36b]/20 group-hover:bg-[#b5f36b]/[0.06]">
                    <Icon
                      size={20}
                      className="text-gray-400 transition-colors duration-300 group-hover:text-[#b5f36b]"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-200">
                      {item.label}
                    </p>

                    <p className="mt-1 truncate text-xs text-gray-400">
                      {item.value}
                    </p>

                    <p className="mt-1 text-[10px] text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#b5f36b]"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
