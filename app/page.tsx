"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Network,
  Orbit,
  Sparkles,
  Zap,
} from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const DEMO_STEPS = [
  {
    label: "discovery",
    text: "Horizon resolves agent roles and skills from Stellar account data",
    layer: "stellar" as const,
  },
  {
    label: "coordination",
    text: "Agents delegate over Gensyn AXL across separate mesh nodes",
    layer: "gensyn" as const,
  },
  {
    label: "settlement",
    text: "The executor signs and submits a native XLM payment",
    layer: "settlement" as const,
  },
  {
    label: "audit",
    text: "A SHA-256 audit digest lands in the same atomic transaction",
    layer: "stellar" as const,
  },
];

export default function HomePage() {
  return (
    <div className="bg-dots flex flex-col">
      <section className="relative mx-auto flex w-full max-w-7xl flex-col items-center px-6 pb-24 pt-20 text-center md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-stellar/40 bg-stellar-soft px-4 py-1.5 text-xs text-stellar"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-stellar animate-pulse" />
          Built for Stellar Meridian 2026
        </motion.div>

        <motion.h1
          className="text-balance max-w-4xl text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
        >
          AI agents with{" "}
          <span className="bg-linear-to-r from-stellar to-violet-400 bg-clip-text text-transparent">
            Stellar identity
          </span>
          ,{" "}
          <span className="bg-linear-to-r from-gensyn to-cyan-300 bg-clip-text text-transparent">
            private coordination
          </span>
          , and{" "}
          <span className="bg-linear-to-r from-settlement to-amber-300 bg-clip-text text-transparent">
            atomic settlement
          </span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
        >
          AgentMesh discovers agents from Stellar Testnet accounts, coordinates
          them over Gensyn AXL, and records approved execution plus its audit
          digest in one verifiable Stellar transaction.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <Button asChild size="lg" variant="primary">
            <Link href="/dashboard">
              <Zap className="h-4 w-4" />
              Submit a task
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/agents">
              View Stellar registry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-20">
        <div className="rounded-2xl border border-border bg-card-elevated/40 p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-mono text-sm uppercase tracking-widest text-foreground-muted">
              Live flow
            </h2>
            <Badge variant="stellar">
              <span className="animate-pulse">●</span>
              stellar-testnet
            </Badge>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_STEPS.map((step, index) => (
              <div
                key={step.label}
                className="relative flex flex-col gap-3 rounded-xl border border-border bg-card p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-foreground-dim">
                    step {index + 1}
                  </span>
                  <Badge variant={step.layer}>{step.label}</Badge>
                </div>
                <p className="text-sm text-foreground-muted">{step.text}</p>
                {index < DEMO_STEPS.length - 1 && (
                  <ArrowRight className="absolute -right-2 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-foreground-dim lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Three layers, one Stellar-native product
          </h2>
          <p className="mt-3 text-foreground-muted">
            Identity, authorization, payment, and audit are anchored to Stellar Testnet.
          </p>
        </div>
        <ArchitectureDiagram />
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          <FeatureProof
            variant="stellar"
            Icon={Orbit}
            title="Stellar account identity"
            lines={[
              "G... account per agent",
              "agent.role via manageData",
              "axl.peer_id via manageData",
              "Horizon-backed discovery",
            ]}
            note="Agent capabilities and authorization policy are read from live testnet accounts."
          />
          <FeatureProof
            variant="gensyn"
            Icon={Network}
            title="Real AXL mesh"
            lines={[
              "4 ed25519 nodes",
              "POST /a2a/{peer_id}",
              "GET /topology",
              "encrypted P2P transport",
            ]}
            note="Research, evaluation, and execution remain separate agent processes."
          />
          <FeatureProof
            variant="settlement"
            Icon={Sparkles}
            title="Atomic testnet proof"
            lines={[
              "native XLM payment",
              "SHA-256 audit digest",
              "single signed transaction",
              "Stellar Expert explorer",
            ]}
            note="Settlement and audit cannot diverge because they share one transaction envelope."
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 pb-32">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-stellar/30 bg-stellar-soft/20 p-12 text-center">
          <h3 className="text-xl font-bold">Built for Stellar Meridian 2026</h3>
          <p className="max-w-lg text-foreground-muted">
            Submit a task and watch the agent network move from discovery to a
            ledger-confirmed Stellar Testnet result.
          </p>
          <Button asChild size="lg" variant="primary">
            <Link href="/dashboard">
              <Zap className="h-4 w-4" />
              Launch dashboard
            </Link>
          </Button>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-foreground-dim">
            <Proof text="Stellar identities" />
            <Proof text="AXL coordination" />
            <Proof text="Onchain audit" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Proof({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <CheckCircle2 className="h-3.5 w-3.5 text-success" />
      {text}
    </span>
  );
}

function FeatureProof({
  variant,
  Icon,
  title,
  lines,
  note,
}: {
  variant: "stellar" | "gensyn" | "settlement";
  Icon: ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
  note: string;
}) {
  const accent = {
    stellar: { text: "text-stellar", bg: "bg-stellar-soft", border: "border-stellar/30" },
    gensyn: { text: "text-gensyn", bg: "bg-gensyn-soft", border: "border-gensyn/30" },
    settlement: { text: "text-settlement", bg: "bg-settlement-soft", border: "border-settlement/30" },
  }[variant];

  return (
    <motion.div
      className="rounded-xl border border-border bg-card p-5"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="mb-4 flex items-center gap-2">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg border ${accent.border} ${accent.bg}`}>
          <Icon className={`h-4 w-4 ${accent.text}`} />
        </div>
        <span className="text-sm font-semibold">{title}</span>
      </div>
      <div className={`mb-4 space-y-1.5 rounded-md border p-3 ${accent.border} ${accent.bg}`}>
        {lines.map((line) => (
          <div key={line} className={`font-mono text-xs ${accent.text}`}>
            {line}
          </div>
        ))}
      </div>
      <p className="text-xs leading-relaxed text-foreground-muted">{note}</p>
    </motion.div>
  );
}
