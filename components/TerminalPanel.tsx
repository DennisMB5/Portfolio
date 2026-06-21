"use client";

import { useEffect, useState } from "react";

const lines = [
  "$ initializing portfolio.engine",
  "$ loading projects... [4 found]",
  "$ rag_pipeline.status() → live",
  "$ sentiment_model.accuracy → 0.89",
  "$ stock_pipeline.run() → ok",
  "$ rydora.backend → deployed",
  "$ ready. say hello ↓",
];

export default function TerminalPanel() {
  const [visible, setVisible] = useState<number>(0);

  useEffect(() => {
    if (visible >= lines.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), 480);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div className="w-full rounded-lg border border-line bg-surface/80 shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E8635C]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E8C25C]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5CE8A0]" />
        <span className="ml-3 font-mono text-[11px] text-muted">
          dennis@portfolio:~
        </span>
      </div>
      <div className="min-h-[200px] space-y-2 p-5 font-mono text-[13px] leading-relaxed">
        {lines.slice(0, visible).map((line, i) => (
          <p
            key={i}
            className={
              line.includes("0.89") || line.includes("deployed") || line.includes("live") || line.includes("ok")
                ? "text-teal"
                : "text-ivory/90"
            }
          >
            {line}
          </p>
        ))}
        {visible < lines.length && (
          <span className="inline-block h-3.5 w-2 translate-y-0.5 bg-signal blink" />
        )}
      </div>
    </div>
  );
}
