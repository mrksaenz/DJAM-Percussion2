"use client";

import Image from "next/image";
import { sampleTracks, sampleScores } from "@/lib/content";

export function SamplesSection() {
  return (
    <section
      id="samples"
      className="relative overflow-hidden border-t border-black/5 bg-mist/50 px-6 py-20 lg:px-8 lg:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Image
          src="/samples/samples-backdrop.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-80"
        />
      </div>
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Samples
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
            Hear the Writing
          </h2>
          <p className="mt-6 text-lg leading-8 text-steel">
            Percussion mixes and score excerpts from recent client programs. What
            you hear is the actual book the students played.
          </p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {sampleTracks.map((track) => (
            <article
              key={track.src}
              className={`overflow-hidden rounded-[1.75rem] border border-black/5 bg-white/90 shadow-card ${
                track.wide ? "lg:col-span-2" : ""
              }`}
            >
              <Image
                src={track.cover}
                alt={`Cover art with the waveform of ${track.title}, ${track.program}`}
                width={1400}
                height={620}
                className="h-40 w-full object-cover sm:h-44"
              />
              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                  {track.detail}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {track.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-steel">
                  {track.program}
                </p>
                <audio
                  controls
                  preload="none"
                  src={track.src}
                  className="mt-5 w-full"
                  onPlay={() =>
                    (window as any).posthog?.capture("sample-play", {
                      track: track.title,
                      program: track.program,
                    })
                  }
                />
              </div>
            </article>
          ))}
        </div>
        <div className="mt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Score Excerpts
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {sampleScores.map((score) => (
              <a
                key={score.href}
                href={score.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[1.75rem] border border-black/5 bg-white/90 p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7e5a1f]">
                  {score.note}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink">
                  {score.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-steel">
                  {score.program}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {score.thumbs.map((thumb, index) => (
                    <Image
                      key={thumb}
                      src={thumb}
                      alt={`${score.title}, page ${index + 1}`}
                      width={850}
                      height={1100}
                      className="rounded-xl border border-black/10 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                  ))}
                </div>
                <span className="mt-6 inline-flex text-sm font-semibold text-ink underline decoration-[#c08c2e]/35 underline-offset-4 transition group-hover:decoration-[#c08c2e]">
                  View PDF
                </span>
              </a>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-6 text-steel">
            Demos are VDL renderings of the written book. Live performance
            recordings and additional books for every level are available on
            request.
          </p>
        </div>
      </div>
    </section>
  );
}
