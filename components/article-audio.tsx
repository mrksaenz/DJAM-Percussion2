"use client";

type Props = {
  src: string;
  label: string;
  caption: string;
  track: string;
  program: string;
};

export function ArticleAudio({ src, label, caption, track, program }: Props) {
  return (
    <div className="rounded-[1.5rem] border border-black/5 bg-white/90 px-5 py-4 shadow-card">
      <div className="flex items-center gap-3">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#c08c2e]" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
          {label}
        </p>
      </div>
      <p className="mt-1.5 pl-5 text-xs text-steel">{caption}</p>
      <audio
        controls
        preload="none"
        src={src}
        className="mt-3 h-10 w-full"
        onPlay={() =>
          (window as any).posthog?.capture("sample-play", {
            track,
            program,
            placement: "article",
          })
        }
      />
    </div>
  );
}
