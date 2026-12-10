import type { JSX } from "react";
import {
  ChessSketch,
  SoccerSketch,
  BrainstormingSketch,
  BuildingSketch,
  WalkingSketch,
  RacketSketch,
  ListenSketch,
  HeartSketch,
  NatureSketch,
  DreamSketch,
  MirrorSketch,
  IntrovertSketch,
  SearchSketch,
  ObsessionSketch,
} from "@/app/_hobby-sketches";

type Sketch = (props: { className?: string }) => JSX.Element;

export const journey = [
  {
    heading: "Chef at tiptop",
    span: " Q4 2026 — present",
    text: "building all in one distribution os for founders",
  },
  {
    heading: "Solo builder",
    span: "2026 — 2026-Q4",
    text: "built dotschool.org, cutefol.io, tpot.cc, onedb.net and more.",
  },
  {
    heading: "Back to CS",
    span: "2025 — 2026",
    text: "building cool stuff and learning new things.",
  },
  {
    heading: "Gigs and Agency",
    span: "2023 — 2024",
    text: "built dev and marketing agency and quit.",
  },
  {
    heading: "Marketing: web3 and crypto",
    span: "2022 — 2023",
    text: "got interest off with coding and started a career in marketing, networking and executing campaigns for different projects with KOLs.",
  },
  {
    heading: "Solo dev: ButterLemonBot",
    span: "2020 — 2022",
    text: "a Telegram bot built for fun that eventually hit 10k+ users.",
  },
];

export const achievements = [
  "shipped my first product at 16. 10k+ users, $1k+ revenue.",
  "self-taught. everything here came from FAFO.",
  "chess peak 1700+. closer to 1500 now.",
];

export const hobbies: { heading: string; Sketch: Sketch }[] = [
  { heading: "Chess", Sketch: ChessSketch },
  { heading: "Soccer", Sketch: SoccerSketch },
  { heading: "Brainstorming", Sketch: BrainstormingSketch },
  { heading: "Building", Sketch: BuildingSketch },
];

export type Answer = {
  text: string;
  Sketch: Sketch;
  wide?: boolean;
  wider?: boolean;
};

export const prompts: { prompt: string; answers: Answer[] }[] = [
  {
    prompt: "ideal way to have a first time convo",
    answers: [
      { text: "walking", Sketch: WalkingSketch },
      { text: "racket sports", Sketch: RacketSketch },
    ],
  },
  {
    prompt: "me deep inside",
    answers: [
      { text: "listen more, talk less", Sketch: ListenSketch },
      { text: "i fall for kind yet smart people", Sketch: HeartSketch },
      { text: "nature lover", Sketch: NatureSketch },
      { text: "delusional", Sketch: DreamSketch },
      { text: "high self esteem", Sketch: MirrorSketch },
      { text: "introvert", Sketch: IntrovertSketch },
      { text: "driven by obsession and not discipline", Sketch: ObsessionSketch, wide: true },
    ],
  },
  {
    prompt: "relationship status",
    answers: [
      { text: "single in find of 'her' who understands my world", Sketch: SearchSketch, wide: true, wider: true },
    ],
  },
];
