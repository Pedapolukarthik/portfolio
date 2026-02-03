"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import GlowCursor from "@/components/GlowCursor";
import ProjectCard from "@/components/ProjectCard";
import SkillCard from "@/components/SkillCard";
import ThemeToggle from "@/components/ThemeToggle";
import {
  certifications,
  metrics,
  profile,
  projects,
  skills,
  stats,
  storyTimeline
} from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const roles = [
  "Java Full Stack Engineer",
  "AI-Ready Developer",
  "Software Engineer"
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      <GlowCursor />

      <header className="sticky top-0 z-40 border-b border-white/5 bg-canvas/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-accent">
              <Sparkles size={18} />
            </span>
            {profile.name}
          </div>
          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 md:flex">
            <a className="hover:text-primary" href="#story">
              Story
            </a>
            <a className="hover:text-primary" href="#skills">
              Skills
            </a>
            <a className="hover:text-primary" href="#projects">
              Projects
            </a>
            <a className="hover:text-primary" href="#awards">
              Achievements
            </a>
            <a className="hover:text-primary" href="#contact">
              Contact
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="relative z-10">
        <section className="section relative flex min-h-[85vh] items-center overflow-hidden px-6">
          <div className="absolute inset-0 -z-10">
            <motion.div
              className="absolute left-10 top-12 h-32 w-32 rounded-full bg-accent/20 blur-3xl"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-10 right-20 h-40 w-40 rounded-full bg-accent2/20 blur-3xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 7, repeat: Infinity }}
            />
          </div>
          <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              className="space-y-8"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.8 }}
            >
              <p className="subtitle">Premium Developer Portfolio</p>
              <h1 className="hero-title">
                {profile.name}
                <span className="neon-text">.</span>
              </h1>
              <motion.p
                key={roles[roleIndex]}
                className="text-2xl font-semibold text-primary"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {roles[roleIndex]}
              </motion.p>
              <p className="max-w-xl text-base text-muted">
                {profile.tagline} Building fast, reliable, and elegant products
                that help teams move quicker and users feel confident.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.a
                  className="glow-ring inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                >
                  View Resume <ArrowUpRight size={16} />
                </motion.a>
                <motion.a
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-primary"
                  href="#contact"
                  whileHover={{ scale: 1.04 }}
                >
                  Let’s Talk <ArrowUpRight size={16} />
                </motion.a>
              </div>
              <div className="flex flex-wrap gap-6 pt-4 text-sm text-muted">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-lg font-semibold text-primary">
                      {stat.value}
                    </p>
                    <p>{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="glass relative rounded-3xl p-6"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <div className="absolute right-6 top-6 rounded-full bg-accent/20 px-4 py-1 text-xs font-semibold text-accent">
                Open to {profile.goal}
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-muted">Contact</p>
                  <p className="text-lg font-semibold text-primary">
                    {profile.email}
                  </p>
                </div>
                <div className="text-sm text-muted">
                  Final-year CS student specializing in Java, REST APIs, and
                  modern React interfaces.
                </div>
                <div className="flex gap-3">
                  <a
                    className="rounded-full border border-white/10 p-3 text-primary transition hover:border-accent hover:text-primary"
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    className="rounded-full border border-white/10 p-3 text-primary transition hover:border-accent hover:text-primary"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    className="rounded-full border border-white/10 p-3 text-primary transition hover:border-accent hover:text-primary"
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="story" className="section px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              className="max-w-2xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <p className="subtitle">Story</p>
              <h2 className="section-title mt-3">
                A story of consistent growth and product focus
              </h2>
              <p className="mt-4 text-base text-muted">
                I care about building software that feels premium, scales well,
                and solves real user problems with clarity.
              </p>
            </motion.div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {storyTimeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="glass rounded-2xl p-6"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <h3 className="text-lg font-semibold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              className="max-w-2xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <p className="subtitle">Skills as Experience</p>
              <h2 className="section-title mt-3">
                A toolkit built for modern full-stack delivery
              </h2>
              <p className="mt-4 text-base text-muted">
                Each skill block is a result of shipping projects, debugging
                production issues, and optimizing user experiences.
              </p>
            </motion.div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {skills.map((skill) => (
                <motion.div
                  key={skill.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                >
                  <SkillCard {...skill} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              className="max-w-2xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <p className="subtitle">Featured Projects</p>
              <h2 className="section-title mt-3">
                Showcase mode: products that solve real problems
              </h2>
              <p className="mt-4 text-base text-muted">
                Swipe through flagship work with clear problem, solution, and
                impact narratives.
              </p>
            </motion.div>
          </div>
          <div className="mt-10 overflow-x-auto pb-6">
            <div className="mx-auto flex max-w-6xl gap-6 px-6">
              {projects.map((project) => (
                <motion.div
                  key={project.name}
                  className="min-w-[280px] flex-1 snap-start sm:min-w-[360px] lg:min-w-[420px]"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="awards" className="section px-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              className="max-w-2xl"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <p className="subtitle">Achievements</p>
              <h2 className="section-title mt-3">
                Credentials, milestones, and measurable wins
              </h2>
              <p className="mt-4 text-base text-muted">
                Each badge represents deep learning and real-world execution.
              </p>
            </motion.div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="glass rounded-2xl p-6">
                  <p className="text-sm text-slate-400">{metric.label}</p>
                  <AnimatedCounter
                    value={metric.value}
                    className="mt-3 text-3xl font-semibold text-primary"
                  />
                </div>
              ))}
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {certifications.map((cert) => {
                const Card = cert.url ? "a" : "div";
                return (
                  <Card
                    key={cert.title}
                    className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-accent/60"
                    href={cert.url || undefined}
                    target={cert.url ? "_blank" : undefined}
                    rel={cert.url ? "noreferrer" : undefined}
                  >
                    <div className="flex items-center gap-3 text-accent">
                      <cert.icon size={20} />
                      <h3 className="text-lg font-semibold text-primary">
                        {cert.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-muted">
                      {cert.issuer}
                    </p>
                    {cert.url ? (
                      <span className="mt-4 inline-flex text-xs font-semibold text-accent">
                        View Certificate →
                      </span>
                    ) : null}
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section px-6">
          <div className="mx-auto max-w-6xl">
            <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
              <div className="absolute right-10 top-10 h-28 w-28 rounded-full bg-accent/20 blur-2xl" />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="subtitle">Let’s Connect</p>
                  <h2 className="section-title mt-3">
                    Let’s build something that feels premium
                  </h2>
                  <p className="mt-4 text-base text-muted">
                    Open to full-time roles, internships, and collaborations.
                    I reply fast and love building in high-impact teams.
                  </p>
                  <motion.a
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white"
                    href={`mailto:${profile.email}`}
                    whileHover={{ scale: 1.04 }}
                  >
                    Start a Conversation <ArrowUpRight size={16} />
                  </motion.a>
                </div>
                <div className="space-y-4 text-sm text-muted">
                  <p className="text-base font-semibold text-primary">
                    Reach me directly
                  </p>
                  <p>{profile.email}</p>
                  <div className="flex gap-3">
                    <a
                      className="rounded-full border border-white/10 p-3 text-primary transition hover:border-accent hover:text-primary"
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      className="rounded-full border border-white/10 p-3 text-primary transition hover:border-accent hover:text-primary"
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      className="rounded-full border border-white/10 p-3 text-primary transition hover:border-accent hover:text-primary"
                      href={`mailto:${profile.email}`}
                      aria-label="Email"
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Premium futuristic portfolio experience.</p>
        </div>
      </footer>
    </div>
  );
}

