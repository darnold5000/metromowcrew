"use client";

import { useEffect, useRef } from "react";

export function YardQuoteEmbed({ origin, tenant }: { origin: string; tenant: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const script = document.createElement("script");
    script.src = `${origin}/embed.js`;
    script.async = true;
    script.dataset.tenant = tenant;
    script.dataset.inline = "true";
    node.appendChild(script);
    return () => {
      node.replaceChildren();
    };
  }, [origin, tenant]);

  return <div ref={ref} className="min-h-[760px]" />;
}
