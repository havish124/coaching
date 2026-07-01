"use client";

import { useState } from "react";

export function NotionEmbed({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="size-8 animate-spin rounded-full border-2 border-border border-t-primary" />
          <p className="text-sm text-muted-foreground">Loading form…</p>
        </div>
      )}
      <iframe
        src={src}
        title={title}
        onLoad={() => setLoaded(true)}
        className="h-[640px] w-full sm:h-[720px]"
        style={{ border: 0 }}
        allowFullScreen
      />
    </div>
  );
}
