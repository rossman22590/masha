"use client";

import { motion } from "framer-motion";
import { Plug, Sliders, Share2, BarChart3, TimerOff } from "lucide-react";

const STEPS = [
  {
    icon: Plug,
    step: "01",
    title: "Connect your agent",
    description: "Paste your API endpoint. We handle the rest.",
    accent: "from-accent to-accent-light",
  },
  {
    icon: Sliders,
    step: "02",
    title: "Define limits",
    description: "Set runs, expiration dates, and access controls.",
    accent: "from-accent-light to-purple-400",
  },
  {
    icon: Share2,
    step: "03",
    title: "Share the environment",
    description: "Send a link with a live, interactive agent interface.",
    accent: "from-purple-400 to-pink-400",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "Track usage",
    description: "See who used it, how much, and what they asked.",
    accent: "from-pink-400 to-orange-400",
  },
  {
    icon: TimerOff,
    step: "05",
    title: "It expires automatically",
    description: "No cleanup. No risk. Just close deals.",
    accent: "from-orange-400 to-success",
  },
] as const;

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block rounded-full border border-surface-border bg-surface-raised px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted">
            How it works
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Agent to client in{" "}
            <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              60 seconds
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
            Secure. Temporary. Effortless.
          </p>
        </motion.div>

        <div className="relative mt-20">
          <div className="absolute left-[28px] top-0 hidden h-full w-px bg-gradient-to-b from-accent/40 via-purple-400/40 to-success/40 md:block" />

          <div className="space-y-6">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex gap-6"
              >
                <div className="relative z-10 hidden flex-shrink-0 md:block">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-surface-border bg-surface-raised transition-all group-hover:border-surface-border-hover group-hover:shadow-lg group-hover:shadow-accent/5">
                    <step.icon size={22} className="text-muted transition-colors group-hover:text-accent-light" />
                  </div>
                </div>

                <div className="flex-1 rounded-2xl border border-surface-border bg-surface-raised/50 p-6 transition-all group-hover:border-surface-border-hover group-hover:bg-surface-raised">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border bg-surface md:hidden">
                      <step.icon size={18} className="text-muted" />
                    </div>
                    <div>
                      <span
                        className={`bg-gradient-to-r ${step.accent} bg-clip-text font-mono text-xs font-medium text-transparent`}
                      >
                        Step {step.step}
                      </span>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:ml-13">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
