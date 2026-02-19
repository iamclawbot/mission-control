"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";

type Memory = {
  _id: string;
  title: string;
  content: string;
  sourcePath: string;
  createdAt: number;
  tags: string[];
};

export default function MemoryPage() {
  const memories = useQuery(api.memories.listMemories);
  const upsertMemory = useMutation(api.memories.upsertMemory);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const list: Memory[] = Array.isArray(memories) ? (memories as Memory[]) : [];

  const selected =
    (list.length > 0 &&
      list.find((m: Memory) => m._id === selectedId)) ??
    (list.length > 0 ? list[0] : undefined);

  return (
    <main style={{ display: "flex", height: "100vh", fontFamily: "system-ui" }}>
      <aside
        style={{
          width: "30%",
          borderRight: "1px solid #ddd",
          padding: "1rem",
          overflowY: "auto",
        }}
      >
        <h1 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Memories</h1>
        <p style={{ fontSize: "0.9rem", marginBottom: "0.5rem" }}>
          Index of MEMORY.md + memory/*.md (coming soon).
        </p>

        <button
          style={{ marginBottom: "0.5rem" }}
          onClick={async () => {
            const now = Date.now();
            await upsertMemory({
              title: "2026-02-18 — First Boot",
              content:
                "Met Justin (CEO). I am Maximus, COO. Responsibilities: cost management, revenue generation, agent team management.",
              sourcePath: "MEMORY.md",
              createdAt: now - 24 * 60 * 60 * 1000,
              tags: ["boot", "identity"],
            });
            await upsertMemory({
              title: "2026-02-19 — Mission Control Start",
              content:
                "Started building Mission Control (NextJS + Convex) on the Pi. Team screen and Memory UI live.",
              sourcePath: "MEMORY.md",
              createdAt: now,
              tags: ["mission-control", "infrastructure"],
            });
          }}
        >
          Seed sample memories
        </button>

        {!memories && <p>Loading memories...</p>}
        {list.length === 0 && <p>No memories indexed yet.</p>}
        {list.length > 0 && (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {list.map((m: Memory) => (
              <li
                key={m._id}
                onClick={() => setSelectedId(m._id)}
                style={{
                  padding: "0.5rem",
                  marginBottom: "0.25rem",
                  cursor: "pointer",
                  background:
                    selected && selected._id === m._id ? "#eef" : "transparent",
                  borderRadius: "4px",
                }}
              >
                <div style={{ fontWeight: 600 }}>{m.title}</div>
                <div style={{ fontSize: "0.8rem", color: "#666" }}>
                  {new Date(m.createdAt).toLocaleString()}
                </div>
                {m.tags.length > 0 && (
                  <div style={{ fontSize: "0.8rem", color: "#444" }}>
                    {m.tags.join(", ")}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </aside>

      <section style={{ flex: 1, padding: "1rem", overflowY: "auto" }}>
        {selected ? (
          <>
            <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>
              {selected.title}
            </h2>
            <div
              style={{
                fontSize: "0.8rem",
                color: "#666",
                marginBottom: "0.5rem",
              }}
            >
              From: {selected.sourcePath} ·{" "}
              {new Date(selected.createdAt).toLocaleString()}
            </div>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
                fontSize: "0.95rem",
              }}
            >
              {selected.content}
            </pre>
          </>
        ) : (
          <p>No memory selected.</p>
        )}
      </section>
    </main>
  );
}
