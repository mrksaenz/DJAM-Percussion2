// Resources — other people doing this work well. Light links, short
// descriptions, no affiliation implied. We point directors at good
// teaching wherever it lives.

export interface Resource {
  name: string;
  url: string;
  label: string;
  description: string;
}

export const resources: Resource[] = [
  {
    name: "Marching Arts Education",
    url: "https://marchingartseducation.com/",
    label: "marchingartseducation.com",
    description:
      "Podcasts, webinars, and courses where working designers, directors, and judges teach one thing at a time.",
  },
  {
    name: "Halftime Magazine",
    url: "https://halftimemag.com/",
    label: "halftimemag.com",
    description:
      "Features and advice from working directors — programs and teachers are the story.",
  },
  {
    name: "Vic Firth / Zildjian Education",
    url: "https://ae.vicfirth.com/category/education/",
    label: "ae.vicfirth.com",
    description:
      "Free, leveled basics: Marching Percussion 101, the 40 rudiments with play-alongs, educator interviews.",
  },
  {
    name: "Percussive Arts Society",
    url: "https://pas.org/",
    label: "pas.org",
    description:
      "The association. Educators' Companion and PAS Classroom are written for the non-percussionist band teacher.",
  },
  {
    name: "Music for All",
    url: "https://musicforall.org/",
    label: "musicforall.org",
    description:
      "Celebrating teachers and teaching — Advocacy in Action collects effective practices directors can borrow.",
  },
  {
    name: "Tapspace",
    url: "https://tapspace.com/",
    label: "tapspace.com",
    description:
      "Publisher with a teaching habit: news, classroom articles by working educators, free downloads.",
  },
  {
    name: "WGI",
    url: "https://www.wgi.org/",
    label: "wgi.org",
    description:
      "Indoor percussion's home — WGIcon sessions, judging philosophy, and how to start a group.",
  },
  {
    name: "DCI",
    url: "https://www.dci.org/",
    label: "dci.org",
    description:
      "Drum corps, plus event-day clinics for students and educators through the summer.",
  },
];
