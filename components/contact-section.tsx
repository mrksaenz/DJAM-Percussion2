"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  school: string;
  email: string;
  message: string;
};

const initialFormState: FormState = {
  name: "",
  school: "",
  email: "",
  message: "",
};

const CONTACT_EMAIL = "msaenz@aspiretechdev.com";

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>(initialFormState);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `DJAM Percussion inquiry from ${formState.name || "prospective client"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${formState.name}`,
        `School / Program: ${formState.school}`,
        `Email: ${formState.email}`,
        "",
        "Needs / challenges / ideas:",
        formState.message,
      ].join("\n"),
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="border-t border-black/5 bg-[linear-gradient(145deg,#111111,#1a251d)] px-6 py-20 text-white lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
            Contact
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/72">
            Ready to elevate your percussion? Or just want to trade ideas? Let&apos;s
            talk-no pressure, just professional conversation.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 inline-flex text-sm font-semibold text-[#f1c97f] underline decoration-[#f1c97f]/30 underline-offset-4 transition hover:decoration-[#f1c97f]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/6 p-8 backdrop-blur-sm shadow-card">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-6 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/80">Name</span>
                <input
                  required
                  type="text"
                  value={formState.name}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, name: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-white/40"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/80">
                  School / Program
                </span>
                <input
                  type="text"
                  value={formState.school}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, school: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-white/40"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/80">Email</span>
              <input
                required
                type="email"
                value={formState.email}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, email: event.target.value }))
                }
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-white/40"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-white/80">
                Tell me about your needs, challenges, or ideas
              </span>
              <textarea
                required
                rows={6}
                value={formState.message}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, message: event.target.value }))
                }
                className="w-full rounded-[1.5rem] border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition placeholder:text-white/35 focus:border-white/40"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[#f1c97f] px-7 py-3 text-sm font-semibold text-ink transition hover:bg-[#e3b45b]"
            >
              Connect with Mark
            </button>
          </form>
          <p className="mt-6 max-w-2xl text-sm leading-6 text-white/60">
            Every inquiry is confidential, and I reply personally. Even if my
            schedule is full, I&apos;ll do my best to help or point you in the right
            direction.
          </p>
        </div>
      </div>
    </section>
  );
}
