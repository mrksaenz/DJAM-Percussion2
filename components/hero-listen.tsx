"use client";

export function HeroListen() {
  return (
    <div className="mt-6 max-w-xl rounded-[1.5rem] border border-white/15 bg-black/45 px-5 py-4 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#f1c97f]" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/85">
          Listen &middot; Part 1 &middot; Opener
        </p>
      </div>
      <p className="mt-1.5 pl-5 text-xs text-white/60">
        Cleveland High School &middot; 2026 program, the actual book the
        students played
      </p>
      <audio
        controls
        preload="none"
        src="/samples/cleveland-2026-opener-full-ensemble.mp3"
        className="mt-3 h-10 w-full"
        onPlay={() =>
          (window as any).posthog?.capture("sample-play", {
            track: "Part 1 · Opener",
            program: "Cleveland High School · 2026 program",
            placement: "hero",
          })
        }
      />
    </div>
  );
}
