import type { Accent } from "./types";

export interface Exhibit {
  id: string;
  path: string;
  n: string;
  title: string;
  question: string;
  blurb: string;
  accent: Accent;
  bg: string;
  fg: string;
}

export const exhibits: Exhibit[] = [
  {
    id: "family-tree",
    path: "/family-tree",
    n: "A",
    title: "The Family Tree",
    question: "If Python runs on C, what does C run on?",
    blurb: "Eight languages, their ancestors, and four different kinds of “related”.",
    accent: "coral",
    bg: "#FF4D36",
    fg: "#171717",
  },
  {
    id: "under-the-hood",
    path: "/under-the-hood",
    n: "B",
    title: "Under the Hood",
    question: "What is VS Code actually made of?",
    blurb: "Explode an editor into its layers, then follow a single keystroke through it.",
    accent: "violet",
    bg: "#6748D7",
    fg: "#F5F0E7",
  },
  {
    id: "follow-the-code",
    path: "/follow-the-code",
    n: "C",
    title: "Follow the Code",
    question: "What happens when you run print(\"Hello World\")?",
    blurb: "Six stages inside CPython, with the real tokens, tree and bytecode.",
    accent: "yellow",
    bg: "#F3D84B",
    fg: "#171717",
  },
  {
    id: "why",
    path: "/why",
    n: "∞",
    title: "The Why Chain",
    question: "…but how was THAT made?",
    blurb: "A web of questions. Every answer opens three more.",
    accent: "mint",
    bg: "#41C9A2",
    fg: "#171717",
  },
];

export const exhibitByPath = Object.fromEntries(exhibits.map((e) => [e.path, e]));
