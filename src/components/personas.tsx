"use client";

import { motion } from "framer-motion";
import { User, Users, Workflow, Rocket } from "lucide-react";

const PERSONAS = [
  {
    icon: User,
    title: "Solo Builders",
    description: "Close deals with live agent demos — no Zoom needed.",
    gradient: "from-accent/10 to-accent/5",
    border: "hover:border-accent/30",
  },
  {
    icon: Users,
    title: "AI Agencies",
    description: "Give every prospect their own sandbox environment.",
    gradient: "from-purple-500/10 to-purple-500/5",
    border: "hover:border-purple-500/30",
  },
  {
    icon: Workflow,
    title: "Automation Builders",
    description: "Let stakeholders test safely before you deploy.",
    gradient: "from-pink-500/10 to-pink-500/5",
    border: "hover:border-pink-500/30",
  },
  {
    icon: Rocket,
    title: "SaaS Founders",
    description: "Offer agent previews without exposing backend systems.",
    gradient: "from-orange-500/10 to-orange-500/5",
    border: "hover:border-orange-500/30",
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

const Personas = () => {
  return (
    <section id="features" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-surface-border bg-surface-raised px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted">
            Built for you
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            For people selling AI agents
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
            Secure preview sandboxes to close deals faster.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PERSONAS.map((persona) => (
            <motion.div
              key={persona.title}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-2xl border border-surface-border bg-surface-raised/50 p-6 transition-all ${persona.border} hover:bg-surface-raised`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${persona.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
              />
              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-surface transition-colors group-hover:border-surface-border-hover">
                  <persona.icon
                    size={22}
                    className="text-muted transition-colors group-hover:text-foreground"
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{persona.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {persona.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Personas;
