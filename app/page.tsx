"use client";

import { useState } from "react";

type Mode = "edit" | "preview" | "code";

const examplePage = {
  title: "My First AI Page",
  sections: [
    {
      type: "hero",
      heading: "Welcome to my AI-generated page",
      subheading: "Built by our future AI site builder."
    },
    {
      type: "text",
      content:
        "This is a basic text section. Later this will be generated and editable from prompts."
    }
  ]
};

export default function Home() {
  const [mode, setMode] = useState<Mode>("edit");

  const renderPage = () => (
    <div className="space-y-8">
      <header className="border-b pb-4">
        <h1 className="text-3xl font-bold">{examplePage.title}</h1>
      </header>

      {examplePage.sections.map((section, index) => {
        if (section.type === "hero") {
          return (
            <section key={index} className="rounded-xl border p-6">
              <h2 className="text-2xl font-semibold mb-2">
                {section.heading}
              </h2>
              <p className="text-gray-600">{section.subheading}</p>
            </section>
          );
        }

        if (section.type === "text") {
          return (
            <section key={index} className="rounded-xl border p-6">
              <p>{section.content}</p>
            </section>
          );
        }

        return null;
      })}
    </div>
  );

  const renderCode = () => {
    const codeString = `// Example representation of the page
const page = ${JSON.stringify(examplePage, null, 2)};`;

    return (
      <pre className="rounded-xl border bg-black text-green-300 text-sm p-4 overflow-auto">
        <code>{codeString}</code>
      </pre>
    );
  };

  const renderEditPanel = () => (
    <div className="space-y-4">
      <h2 className="font-semibold text-lg">Simple Editor (MVP)</h2>
      <p className="text-sm text-gray-600">
        For now this is read-only. Later we’ll turn this into real inputs and
        wire it to AI-generated content.
      </p>

      <pre className="rounded-xl border bg-gray-50 text-xs p-3 overflow-auto">
        {JSON.stringify(examplePage, null, 2)}
      </pre>
    </div>
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-6xl py-6 px-4 space-y-4">
        {/* Top bar */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 text-sm font-bold">
              AI
            </span>
            <div>
              <div className="font-semibold">AI Site Builder (MVP)</div>
              <div className="text-xs text-slate-400">
                Edit · Preview · Code
              </div>
            </div>
          </div>

          <nav className="inline-flex gap-1 rounded-lg bg-slate-900 p-1 text-sm">
            <button
              onClick={() => setMode("edit")}
              className={`px-3 py-1 rounded-md ${
                mode === "edit" ? "bg-sky-500 text-white" : "text-slate-300"
              }`}
            >
              Edit
            </button>
            <button
              onClick={() => setMode("preview")}
              className={`px-3 py-1 rounded-md ${
                mode === "preview" ? "bg-sky-500 text-white" : "text-slate-300"
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setMode("code")}
              className={`px-3 py-1 rounded-md ${
                mode === "code" ? "bg-sky-500 text-white" : "text-slate-300"
              }`}
            >
              Code
            </button>
          </nav>
        </header>

        {/* Content area */}
        <div className="grid gap-4 md:grid-cols-[2fr,1fr]">
          <section className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            {mode === "code" ? renderCode() : renderPage()}
          </section>

          <aside className="rounded-xl border border-slate-800 bg-slate-900 p-4">
            {mode === "edit" ? (
              renderEditPanel()
            ) : mode === "preview" ? (
              <p className="text-sm text-slate-400">
                Preview mode: This shows how your page looks. Later we’ll add
                breakpoints, device frames, etc.
              </p>
            ) : (
              <p className="text-sm text-slate-400">
                Code mode: You&apos;re currently viewing the generated code.
                Later we&apos;ll support copy/export options.
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
