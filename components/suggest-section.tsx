import { CONTACT_EMAIL } from "@/lib/contact";

// "Suggest someone" — the site grows by nomination. Mailto with the
// subject/body started, so suggesting takes a minute, not a form account.
function mailto(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

const options = [
  {
    title: "Suggest a writer to showcase",
    body: "Someone writing great books who more directors should know. A name and a link is enough to start.",
    href: mailto(
      "Writer suggestion for Percussion Writing",
      "Writer:\nTheir site:\nWhy directors should know them:\n",
    ),
    cta: "Suggest a writer",
  },
  {
    title: "Suggest a teacher to feature",
    body: "A percussion teacher doing it right, small schools especially. We'll ask their permission before anything runs.",
    href: mailto(
      "Teacher spotlight suggestion for Percussion Writing",
      "Teacher:\nSchool / program:\nWhat they do well:\nHow to reach them (if you know):\n",
    ),
    cta: "Suggest a teacher",
  },
  {
    title: "Help improve a page",
    body: "Wrong fact, dead link, missing writer in the directory, a better resource? Tell us. Corrections make this site.",
    href: mailto(
      "Percussion Writing — page correction or idea",
      "Page:\nWhat should change:\nSource link (if you have one):\n",
    ),
    cta: "Send a correction",
  },
];

export function SuggestSection() {
  return (
    <section id="suggest" className="px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-rosewood">
          No. 06 — Your turn
        </p>
        <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          Who are we missing?
        </h2>
        <p className="mt-4 max-w-2xl font-serif text-xl italic leading-8 text-steel">
          This site is a list of people worth knowing. Help us make the list
          better.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {options.map((option, index) => (
            <article
              key={option.title}
              className={`border-[1.5px] border-ink bg-tape p-6 ${
                index === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <h3 className="font-serif text-2xl font-medium leading-tight text-ink">
                {option.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-7 text-steel">
                {option.body}
              </p>
              <a
                href={option.href}
                className="mt-5 inline-flex py-1 font-mono text-[0.8rem] font-medium uppercase tracking-[0.14em] text-rosewood underline decoration-brass/60 underline-offset-4 transition hover:decoration-rosewood"
              >
                {option.cta} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
