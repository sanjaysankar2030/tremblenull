"use client";

import { useEffect, useRef } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  securityLevel: "strict",
});

export default function MermaidRenderer({
  html,
}: {
  html: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

const nodes = container.querySelectorAll<HTMLElement>("pre.mermaid");

    mermaid.run({
      nodes: Array.from(nodes),
    }).catch((error) => {
      console.error("Mermaid rendering failed:", error);
    });
  }, [html]);

  return (
    <div
      ref={containerRef}
      className="article-content"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
