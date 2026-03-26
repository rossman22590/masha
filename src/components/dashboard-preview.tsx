"use client";

import { motion } from "framer-motion";
import {
  Plus,
  Search,
  MoreHorizontal,
  Copy,
  ExternalLink,
  Activity,
} from "lucide-react";

const DashboardPreview = () => {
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
            Dashboard
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            See it in action
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
            A quick look at the dashboard you&rsquo;ll use to manage preview
            environments.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16"
        >
          <div className="glow rounded-2xl border border-surface-border bg-surface-raised/80 p-1 backdrop-blur-sm">
            <div className="rounded-xl bg-surface overflow-hidden">
              <div className="flex items-center justify-between border-b border-surface-border px-5 py-3">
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

              <div className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">Your Sandboxes</h3>
                    <p className="text-sm text-muted">
                      3 active &middot; 1 expired
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-surface-border bg-background/50 px-3 py-2">
                      <Search size={14} className="text-muted" />
                      <span className="text-sm text-muted">Search...</span>
                    </div>
                    <button
                      className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white"
                      tabIndex={0}
                      aria-label="New sandbox"
                    >
                      <Plus size={14} />
                      New
                    </button>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <SandboxRow
                    name="GPT-4 Support Agent"
                    client="Acme Corp"
                    endpoint="api.acme.ai/v1/support"
                    usage={12}
                    limit={50}
                    status="active"
                    expires="4 days"
                  />
                  <SandboxRow
                    name="Lead Qualifier Bot"
                    client="TechStart Inc"
                    endpoint="api.acme.ai/v1/qualify"
                    usage={25}
                    limit={25}
                    status="expired"
                    expires="Expired"
                  />
                  <SandboxRow
                    name="Onboarding Wizard"
                    client="DataFlow"
                    endpoint="api.acme.ai/v1/onboard"
                    usage={3}
                    limit={30}
                    status="active"
                    expires="12 days"
                  />
                  <SandboxRow
                    name="Sales Copilot"
                    client="NextGen AI"
                    endpoint="api.acme.ai/v1/sales"
                    usage={0}
                    limit={20}
                    status="active"
                    expires="29 days"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-accent-light transition-colors hover:text-accent"
            aria-label="Try the interactive demo"
            tabIndex={0}
          >
            Try the interactive demo
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

type SandboxRowProps = {
  name: string;
  client: string;
  endpoint: string;
  usage: number;
  limit: number;
  status: "active" | "expired";
  expires: string;
};

const SandboxRow = ({
  name,
  client,
  endpoint,
  usage,
  limit,
  status,
  expires,
}: SandboxRowProps) => {
  const percentage = (usage / limit) * 100;
  const isAtLimit = usage >= limit;

  return (
    <div className="group flex flex-col gap-3 rounded-xl border border-surface-border bg-background/30 p-4 transition-all hover:border-surface-border-hover hover:bg-background/50 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-surface-border bg-surface">
          <Activity size={16} className="text-muted" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{name}</span>
            <span className="hidden rounded bg-surface-raised px-1.5 py-0.5 text-xs text-muted sm:inline">
              {client}
            </span>
          </div>
          <span className="font-mono text-xs text-muted">{endpoint}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-surface-border">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${percentage}%`,
                backgroundColor: isAtLimit
                  ? "var(--color-warning)"
                  : "var(--color-accent)",
              }}
            />
          </div>
          <span className="font-mono text-xs text-muted w-12 text-right">
            {usage}/{limit}
          </span>
        </div>

        <span className="hidden text-xs text-muted sm:inline">{expires}</span>

        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            status === "active"
              ? "bg-success/10 text-success"
              : "bg-warning/10 text-warning"
          }`}
        >
          {status}
        </span>

        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
            aria-label="Copy sandbox link"
            tabIndex={0}
          >
            <Copy size={14} />
          </button>
          <button
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-raised hover:text-foreground"
            aria-label="More options"
            tabIndex={0}
          >
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;
