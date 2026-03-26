"use client";

import { motion } from "framer-motion";
import { ShieldCheck, SlidersHorizontal, Eye, Timer } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Your backend stays private",
    description: "Clients never see your API keys or infrastructure.",
  },
  {
    icon: SlidersHorizontal,
    title: "Control exactly what they can do",
    description: "Limit runs, set expiration, disable anytime.",
  },
  {
    icon: Eye,
    title: "Know how they engage",
    description: "Track usage, messages, and activity per client.",
  },
  {
    icon: Timer,
    title: "No cleanup required",
    description: "Every sandbox expires automatically. Zero maintenance.",
  },
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Security = () => {
  return (
    <section id="security" className="relative px-6 py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-surface-border bg-surface-raised px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted">
            Security
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Everything stays under{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              your control
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
            Secure previews that build trust — not risk.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-4 sm:grid-cols-2"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-surface-border bg-surface-raised/50 p-8 transition-all hover:border-surface-border-hover hover:bg-surface-raised"
            >
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/5 blur-2xl transition-all group-hover:bg-accent/10" />
              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-surface transition-colors group-hover:border-accent/20 group-hover:bg-accent/5">
                  <feature.icon
                    size={22}
                    className="text-muted transition-colors group-hover:text-accent-light"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Security;
