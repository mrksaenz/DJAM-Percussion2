"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  school: string;
  email: string;
  message: string;
};

type SubmitStatus = "idle" | "sending" | "sent" | "error";

const initialFormState: FormState = {
  name: "",
  school: "",
  email: "",
  message: "",
};

const CONTACT_EMAIL = "mrksaenz@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          school_or_program: formState.school,
          email: formState.email,
          message: formState.message,
          _subject: `Percussion Writing inquiry from ${formState.name || "prospective client"}`,
          _replyto: formState.email,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!response.ok) {
        throw new Error(`Form service responded ${response.status}`);
      }

      setStatus("sent");
      setFormState(initialFormState);
      (window as any).posthog?.capture("quote-form-submitted", {
        has_school_or_program: Boolean(formState.school.trim()),
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-black/5 bg-[linear-gradient(145deg,rgba(255,255,255,0.82),rgba(239,244,239,0.88))] px-6 py-20 text-ink lg:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-steel">
            Contact
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
            Request a Quote
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-steel">
            Tell me about your program and what you&apos;re planning, and I&apos;ll
            come back with a quote. Just exploring or want to trade ideas? That
            works too. Either way, your message lands directly in my inbox and
            I reply personally.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-6 inline-flex text-sm font-semibold text-[#7e5a1f] underline decoration-[#f1c97f]/50 underline-offset-4 transition hover:decoration-[#c08c2e]"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
        <div className="rounded-[2rem] border border-black/5 bg-white/80 p-8 backdrop-blur-sm shadow-card">
          {status === "sent" ? (
            <div className="flex min-h-[24rem] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4f7a5a]/15 text-2xl">
                &#10003;
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink">
                Message sent
              </h3>
              <p className="mt-3 max-w-md text-base leading-7 text-steel">
                Thanks for reaching out. Your note is on its way to Mark&apos;s
                inbox, and he replies personally, usually within a day or two.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-8 inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-2.5 text-sm font-semibold text-ink transition hover:border-[#c08c2e]"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-steel">Name</span>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, name: event.target.value }))
                    }
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-steel/45 focus:border-[#c08c2e]"
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-steel">
                    School / Program
                  </span>
                  <input
                    type="text"
                    value={formState.school}
                    onChange={(event) =>
                      setFormState((current) => ({ ...current, school: event.target.value }))
                    }
                    className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-steel/45 focus:border-[#c08c2e]"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-steel">Email</span>
                <input
                  required
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, email: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-steel/45 focus:border-[#c08c2e]"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-steel">
                  Tell me about your program and what you need
                </span>
                <textarea
                  required
                  rows={6}
                  value={formState.message}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, message: event.target.value }))
                  }
                  className="w-full rounded-[1.5rem] border border-black/10 bg-white px-4 py-3 text-ink outline-none transition placeholder:text-steel/45 focus:border-[#c08c2e]"
                />
              </label>
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center rounded-full bg-[#f1c97f] px-7 py-3 text-sm font-semibold text-ink transition hover:bg-[#e3b45b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Request a Quote"}
              </button>
              {status === "error" && (
                <p className="text-sm leading-6 text-[#8a3b2e]">
                  Something went wrong sending that. Please email Mark directly
                  at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              )}
            </form>
          )}
          {status !== "sent" && (
            <p className="mt-6 max-w-2xl text-sm leading-6 text-steel">
              Every inquiry is confidential, and I reply personally. Even if my
              schedule is full, I&apos;ll do my best to help or point you in the
              right direction.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
