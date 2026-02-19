"use client";

import { useEffect, useState } from "react";

type Agent = {
  _id: string;
  name: string;
  role: string;
  description: string;
  status: string;
  kind: string;
};

export default function Home() {
  const [agents, setAgents] = useState<Agent[]>([]);

  useEffect(() => {
    // Placeholder data until we wire Convex client
    setAgents([
      {
        _id: "maximus",
        name: "Maximus",
        role: "COO / Operator",
        description:
          "Primary agent. Runs ops, strategy, and manages the rest of the team.",
        status: "active",
        kind: "primary",
      },
      {
        _id: "memory_ops",
        name: "Memory & Knowledge Ops",
        role: "Knowledge manager",
        description:
          "Keeps memory organized, indexed, and searchable. Usually idle; spun up when needed.",
        status: "idle",
        kind: "subagent",
      },
    ]);
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        Mission Control
      </h1>

      <section>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Team</h2>
        <p style={{ marginBottom: "0.5rem" }}>
          Core agents (defined but idle until needed).
        </p>
        <ul>
          {agents.map((a) => (
            <li key={a._id} style={{ marginBottom: "0.75rem" }}>
              <strong>{a.name}</strong> – {a.role} ({a.kind}, {a.status})
              <br />
              <span style={{ fontSize: "0.9rem", color: "#555" }}>
                {a.description}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
