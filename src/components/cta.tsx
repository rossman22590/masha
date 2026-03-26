"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="relative px-6 py-32">
      <div className="absolute inset-0 hero-gradient opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <div className="rounded-3xl border border-surface-border bg-surface-raised/50 p-12 backdrop-blur-sm sm:p-16">
          <div className="absolute -top-px left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to close more deals?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted">
            Create your first sandbox in under a minute. Free during beta.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="#"
              className="group relative flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/25"
              aria-label="Get started free"
              tabIndex={0}
            >
              Get started free
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <p className="mt-6 text-xs text-muted">
            No credit card required &middot; Setup in 60 seconds
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
