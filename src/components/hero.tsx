"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 hero-gradient">
      <div className="absolute inset-0 grid-bg" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="#"
            className="group mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm text-accent-light transition-all hover:border-accent/40 hover:bg-accent/10"
          >
            <Sparkles size={14} />
            <span>Now in beta — free during beta</span>
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block">Ship demos,</span>
          <span className="block bg-gradient-to-r from-accent via-accent-light to-purple-400 bg-clip-text text-transparent animate-gradient glow-text">
            not credentials.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          When a prospect asks &ldquo;can I try it?&rdquo;, send a live agent
          preview. Not your API keys, staging links, or a Zoom call.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#"
            className="group relative flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/25"
            aria-label="Create a sandbox"
            tabIndex={0}
          >
            Create a sandbox
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#"
            className="flex items-center gap-2 rounded-xl border border-surface-border px-6 py-3.5 text-sm font-medium text-muted transition-all hover:border-surface-border-hover hover:text-foreground"
            aria-label="Try a live demo"
            tabIndex={0}
          >
            Try a live demo
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted"
        >
          {[
            "No backend exposure",
            "Auto-expiring access",
            "Real usage analytics",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 mt-20 w-full max-w-4xl"
      >
        <div className="glow rounded-2xl border border-surface-border bg-surface-raised/80 p-1 backdrop-blur-sm">
          <div className="rounded-xl bg-surface p-4">
            <DashboardPreviewHero />
          </div>
        </div>
        <div className="absolute -bottom-px left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

const DashboardPreviewHero = () => {
  const sandboxes = [
    {
      name: "GPT-4 Support Agent",
      endpoint: "api.acme.ai/v1/support",
      usage: 12,
      limit: 50,
      status: "active" as const,
    },
    {
      name: "Lead Qualifier Bot",
      endpoint: "api.acme.ai/v1/qualify",
      usage: 25,
      limit: 25,
      status: "expired" as const,
    },
    {
      name: "Onboarding Wizard",
      endpoint: "api.acme.ai/v1/onboard",
      usage: 3,
      limit: 30,
      status: "active" as const,
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-danger/60" />
          <div className="h-3 w-3 rounded-full bg-warning/60" />
          <div className="h-3 w-3 rounded-full bg-success/60" />
        </div>
        <span className="font-mono text-xs text-muted">
          app.sandbex.com/dashboard
        </span>
        <div className="w-16" />
      </div>

      <div className="space-y-2">
        {sandboxes.map((sb) => (
          <div
            key={sb.name}
            className="flex items-center justify-between rounded-lg border border-surface-border bg-background/50 px-4 py-3"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">
                {sb.name}
              </span>
              <span className="font-mono text-xs text-muted">
                {sb.endpoint}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden items-center gap-2 sm:flex">
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-border">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(sb.usage / sb.limit) * 100}%`,
                      backgroundColor:
                        sb.usage >= sb.limit
                          ? "var(--color-warning)"
                          : "var(--color-accent)",
                    }}
                  />
                </div>
                <span className="font-mono text-xs text-muted">
                  {sb.usage}/{sb.limit}
                </span>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  sb.status === "active"
                    ? "bg-success/10 text-success"
                    : "bg-warning/10 text-warning"
                }`}
              >
                {sb.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
