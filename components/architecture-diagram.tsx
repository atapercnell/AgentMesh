"use client";

import { motion } from "framer-motion";
import { Fingerprint, Network, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

type Layer = {
  key: "stellar" | "gensyn" | "settlement";
  title: string;
  protocol: string;
  description: string;
  bullets: string[];
  Icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  glowClass: string;
  borderClass: string;
};

const LAYERS: Layer[] = [
  {
    key: "stellar",
    title: "Identity & Discovery",
    protocol: "Stellar",
    description:
      "Every agent is a Stellar Testnet account. Capabilities, prices, peer IDs and roles live in account data entries.",
    bullets: [
      "G-address identity",
      "manageData capabilities",
      "account-based authorization",
    ],
    Icon: Fingerprint,
    accentClass: "text-stellar",
    glowClass: "shadow-[0_0_48px_var(--stellar-glow)]",
    borderClass: "border-stellar/40",
  },
  {
    key: "gensyn",
    title: "Coordination & Transport",
    protocol: "Gensyn AXL",
    description:
      "Agents run as separate AXL nodes on a real encrypted P2P mesh. They negotiate and delegate via A2A — no central broker.",
    bullets: [
      "ed25519 peer identities",
      "A2A skill invocation",
      "live mesh topology",
    ],
    Icon: Network,
    accentClass: "text-gensyn",
    glowClass: "shadow-[0_0_48px_var(--gensyn-glow)]",
    borderClass: "border-gensyn/40",
  },
  {
    key: "settlement",
    title: "Execution & Settlement",
    protocol: "Stellar Testnet",
    description:
      "Approved intents submit a signed XLM payment and SHA-256 audit digest in one atomic Stellar transaction.",
    bullets: [
      "native XLM payment",
      "atomic manageData audit",
      "Horizon-confirmed ledger",
    ],
    Icon: Wrench,
    accentClass: "text-settlement",
    glowClass: "shadow-[0_0_48px_var(--settlement-glow)]",
    borderClass: "border-settlement/40",
  },
];

export function ArchitectureDiagram() {
  return (
    <div className="relative">
      <div className="grid gap-4 md:grid-cols-3">
        {LAYERS.map((layer, i) => (
          <motion.div
            key={layer.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: i * 0.12 }}
            className={cn(
              "group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-card p-6 transition",
              "hover:border-border-strong",
              layer.borderClass
            )}
          >
            <div
              className={cn(
                "absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl opacity-30 transition group-hover:opacity-60",
                layer.glowClass
              )}
            />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground-dim">
                Layer {i + 1}
              </span>
              <span
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.18em]",
                  layer.accentClass
                )}
              >
                {layer.protocol}
              </span>
            </div>
            <div className="relative flex items-start gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-card-elevated",
                  layer.borderClass
                )}
              >
                <layer.Icon className={cn("h-5 w-5", layer.accentClass)} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {layer.title}
                </h3>
              </div>
            </div>
            <p className="relative text-sm leading-relaxed text-foreground-muted">
              {layer.description}
            </p>
            <ul className="relative mt-auto space-y-1.5 text-xs text-foreground-dim">
              {layer.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 font-mono">
                  <span
                    className={cn(
                      "h-1 w-1 rounded-full",
                      layer.accentClass.replace("text-", "bg-")
                    )}
                  />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
