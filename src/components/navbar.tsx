"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
] as const;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleMenu = () => setIsMobileMenuOpen((prev) => !prev);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
          aria-label="Sandbex home"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 border border-accent/20">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="text-accent"
            >
              <rect
                x="1"
                y="1"
                width="14"
                height="14"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <rect
                x="4"
                y="4"
                width="8"
                height="8"
                rx="1.5"
                fill="currentColor"
                opacity="0.4"
              />
              <rect x="6" y="6" width="4" height="4" rx="1" fill="currentColor" />
            </svg>
          </div>
          Sandbex
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            Log in
          </a>
          <a
            href="#"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/20"
          >
            Get started
          </a>
        </div>

        <button
          onClick={handleToggleMenu}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border text-muted transition-colors hover:text-foreground md:hidden"
          aria-label="Toggle navigation menu"
          tabIndex={0}
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/5 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <hr className="my-2 border-white/5" />
              <a
                href="#"
                className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:text-foreground"
              >
                Log in
              </a>
              <a
                href="#"
                className="mt-1 rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-medium text-white"
              >
                Get started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
