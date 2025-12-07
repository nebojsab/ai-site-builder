"use client";

import { useState } from "react";

type ViewMode = "edit" | "preview" | "code";

// Shape of the AI-generated layout
interface AIGeneratedLayout {
  pageTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  sections: { id: string; title: string; body: string }[];
}

export default function Home() {
  const [mode, setMode] = useState<ViewMode>("edit");

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  // Store AI layout output here
  const [layout, setLayout] = useState<AIGeneratedLayout | null>(null);

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setLoading(true);

    try {
      const res = await fetch("/api/generate-layout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const json = await res.json();

      if (json.error) {
        alert("AI Error: " + json.error);
        console.error(json);
      } else {
        console.log("AI Layout:", json);
        setLayout(json); // ← save JSON to state
      }
    } catch (err) {
      console.error(err);
      alert("Failed to generate. Check console.");
    }

    setLoading(false);
  }

  // If no AI layout yet, fallback to static starter content
  const pageTitle = layout?.pageTitle ?? "My First AI Page";
  const heroTitle =
    layout?.heroTitle ?? "Welcome to my AI-generated page";
  const heroSubtitle =
    layout?.heroSubtitle ?? "Built by our future AI site builder.";
  const sections = layout?.sections ?? [
    {
      id: "0",
      title: "Starter Section",
      body: "This is a placeholder. When AI generates the layout, this becomes dynamic.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 px-6 py-6">
      {/* Top bar */}
      <header className="mx-auto max-w-5xl flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500 text-xs font-semibold">
            AI
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">AI Site Builder (MVP)</span>
            <span className="text-[11px] text-slate-400">
              Edit · Preview · Code
            </span>
          </div>
        </div>

        {/* Mode Switcher */}
        <nav className="inline-flex items-center gap-1 rounded-full bg-slate-800/80 p-1 text-xs">
          {(["edit", "preview", "code"] as ViewMode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1 transition ${
                mode === m
                  ? "bg-sky-500 text-slate-950 shadow-sm"
                  : "text-slate-300 hover:bg-slate-700/80"
              }`}
            >
              {m[0].toUpperCase() + m.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      <section className="mx-auto max-w-5xl space-y-6">

        {/* AI Prompt Input (Edit mode only) */}
        {mode === "edit" && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/50 space-y-3">
            <h2 className="text-sm font-semibold">Generate Layout with AI</h2>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the page you want (e.g., 'Landing page with hero, features grid and CTA')"
              className="w-full h-28 rounded-xl border border-slate-700 bg-slate-950/40 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-sky-500"
            />

            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                loading
                  ? "bg-slate-700 text-slate-400"
                  : "bg-sky-500 text-slate-950 hover:bg-sky-400"
              }`}
            >
              {loading ? "Generating..." : "Generate with AI"}
            </button>
          </div>
        )}

        {/* Page Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/40 space-y-4">
          <h1 className="text-2xl font-semibold tracking-tight">{pageTitle}</h1>

          {/* Hero block */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 px-6 py-4">
            <h2 className="text-lg font-semibold">{heroTitle}</h2>
            <p className="mt-1 text-xs text-slate-400">{heroSubtitle}</p>
          </div>

          {/* Dynamic sections */}
          {sections.map((section) => (
            <div
              key={section.id}
              className="rounded-xl border border-slate-800 bg-slate-950/40 px-6 py-4"
            >
              <h3 className="text-sm font-semibold">{section.title}</h3>
              <p className="mt-1 text-xs text-slate-300">{section.body}</p>
            </div>
          ))}
        </div>

        {/* Mode Panels */}
        {mode === "edit" && <EditorPanel />}
        {mode === "preview" && <PreviewPanel layout={{ pageTitle, heroTitle, heroSubtitle, sections }} />}
        {mode === "code" && <CodePanel layout={{ pageTitle, heroTitle, heroSubtitle, sections }} />}
      </section>
    </main>
  );
}

/* ----- Sub Panels ----- */

function EditorPanel() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/40">
      <h2 className="text-sm font-semibold mb-1">Simple Editor (MVP)</h2>
      <p className="mb-4 text-[11px] text-slate-400">
        This will later become draggable blocks, inline editing, etc.
      </p>
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 h-40" />
    </div>
  );
}

function PreviewPanel({ layout }: { layout: AIGeneratedLayout }) {
  return (
    <div className="rounded-2xl border border-emerald-700/70 bg-slate-900/70 p-6 shadow-lg shadow-black/40">
      <h2 className="text-sm font-semibold mb-2 text-emerald-300">
        Preview Mode
      </h2>
      <p className="text-[11px] text-slate-400">
        This is how visitors will see your AI-generated layout.
      </p>
    </div>
  );
}

function CodePanel({ layout }: { layout: AIGeneratedLayout }) {
  const reactCode = `
export default function Page() {
  return (
    <main>
      <h1>${layout.pageTitle}</h1>
      <h2>${layout.heroTitle}</h2>
      <p>${layout.heroSubtitle}</p>

      ${layout.sections
        .map(
          (s) => `
      <section>
        <h3>${s.title}</h3>
        <p>${s.body}</p>
      </section>`
        )
        .join("")}
    </main>
  );
}`;

  return (
    <div className="rounded-2xl border border-indigo-700/70 bg-slate-950 p-6 shadow-lg shadow-black/60">
      <h2 className="text-sm font-semibold mb-2 text-indigo-300">Code View</h2>
      <pre className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs overflow-x-auto">
        <code>{reactCode}</code>
      </pre>
    </div>
  );
}
