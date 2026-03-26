"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock, Video } from "lucide-react";

const PAIN_POINTS = [
  {
    icon: AlertTriangle,
    step: "01",
    title: "Share your API keys",
    tag: "risky",
    tagColor: "text-danger bg-danger/10",
    description: "One leak and your infrastructure is compromised.",
  },
  {
    icon: Clock,
    step: "02",
    title: "Build a temporary UI",
    tag: "time-consuming",
    tagColor: "text-warning bg-warning/10",
    description: "Days of work for a demo that might not close.",
  },
  {
    icon: Video,
    step: "03",
    title: "Live demo on Zoom",
    tag: "doesn't scale",
    tagColor: "text-muted bg-white/5",
    description: "You can't be on every call when demand picks up.",
  },
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Problem = () => {
  return (
    <section className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-surface-border bg-surface-raised px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted">
            The problem
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            The moment every AI builder hits
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
            Your agent is ready. A prospect asks:{" "}
            <span className="italic text-foreground">
              &ldquo;Can I try it?&rdquo;
            </span>
          </p>
          <p className="mt-2 text-lg text-muted">
            Now you have to choose:
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-4 md:grid-cols-3"
        >
          {PAIN_POINTS.map((point) => (
            <motion.div
              key={point.step}
              variants={itemVariants}
              className="group relative rounded-2xl border border-surface-border bg-surface-raised/50 p-6 transition-all hover:border-surface-border-hover hover:bg-surface-raised"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted">
                  {point.step}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${point.tagColor}`}
                >
                  {point.tag}
                </span>
              </div>
              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-surface transition-colors group-hover:border-surface-border-hover">
                <point.icon size={22} className="text-muted" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {point.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="mx-auto max-w-md rounded-2xl border border-accent/20 bg-accent/5 p-6">
            <p className="text-muted">
              None of this works when you&rsquo;re selling multiple agents.
            </p>
            <p className="mt-3 text-lg font-semibold text-foreground">
              Sandbex replaces all of this with{" "}
              <span className="text-accent-light">one link</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Problem;
