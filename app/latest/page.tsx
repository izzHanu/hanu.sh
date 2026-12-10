import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { SiteLogo } from "../_site-logo";
import { projects } from "@/lib/projects";
import { domains } from "@/lib/domains";
import { journey, achievements, hobbies, prompts } from "@/lib/about";
import { INK, Landscape, Sunset, Glyph, Inked, Mark } from "./_art";

const socials = [
  { label: "email", href: "mailto:hi@hanu.sh" },
  { label: "github", href: "https://github.com/2xBuild" },
  { label: "linkedin", href: "https://www.linkedin.com/in/hanu-9958ab25b/" },
  { label: "x", href: "https://x.com/izzHanu" },
  { label: "instagram", href: "https://www.instagram.com/izz.hanu" },
  { label: "threads", href: "https://www.threads.com/@izz.hanu" },
  { label: "youtube", href: "https://www.youtube.com/@izzHanu" },
];

// Hover inks, cycled across lists of links.
const waves = [INK.pink, INK.green, INK.orange, INK.blue, INK.yellow];
const hovers = [
  "hover:text-ink-pink",
  "hover:text-ink-green",
  "hover:text-ink-orange",
  "hover:text-[#8a6d00]",
];

export default function LatestPage() {
  return (
    <>
      <div className="latest-grain" aria-hidden />

      <main className="mx-auto w-full max-w-[1040px] px-5 pb-10 text-ink-blue sm:px-10">
        {/* ── hero ───────────────────────────────────────── */}
        <section className="pt-20 sm:pt-28">
          <div className="flex items-end gap-4 sm:gap-6">
            <h1 className="relative font-serif text-[clamp(5.5rem,18vw,11.5rem)] leading-[0.8] tracking-[-0.05em]">
              <span aria-hidden className="plate absolute inset-0 block select-none text-ink-pink">
                hanu
              </span>
              <span className="relative block mix-blend-multiply">hanu</span>
            </h1>
            <span className="relative mb-[0.6em] size-14 shrink-0 sm:mb-6 sm:size-20">
              <span className="absolute inset-0 translate-x-1.5 translate-y-1 rounded-full bg-ink-yellow" />
              <Image
                src="/me.png"
                alt="hanu"
                fill
                sizes="80px"
                priority
                className="rounded-full object-cover mix-blend-multiply"
              />
            </span>
          </div>

          <p className="mt-10 max-w-[34ch] text-[clamp(1.25rem,2.6vw,1.6rem)] leading-[1.35] tracking-[-0.01em]">
            21 y.o. fullstack eng with design eyes. now probably a jack of all
            trades. currently building{" "}
            <a
              href="https://dotstore.io"
              target="_blank"
              rel="noreferrer"
              className="wavy wavy-on font-medium"
            >
              dotstore
            </a>
            , the store and launchpad for web apps, SaaS and AI agents.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-ink-blue/70">
            {socials.map((s, i) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  style={{ "--wave": waves[i % waves.length] } as CSSProperties}
                  className="wavy transition-colors duration-150 hover:text-ink-blue"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Landscape className="mt-16 block h-auto w-full sm:mt-20" />

        {/* ── projects ───────────────────────────────────── */}
        <Section index={0} title="projects">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6">
            {projects.map((p, i) => {
              const quiet = p.visibility !== "active";
              return (
                <li key={p.name}>
                  <a href={p.href} target="_blank" rel="noreferrer" className="group block">
                    <div className="grid aspect-[5/4] place-items-center rounded-[22px] bg-white/50">
                      <Glyph
                        index={i}
                        className={`h-[78%] w-auto ${quiet ? "opacity-55 saturate-50" : ""}`}
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2 px-1">
                      <SiteLogo
                        src={p.logo}
                        name={p.name}
                        className={`h-4 w-4 ${quiet ? "opacity-50 grayscale" : ""}`}
                      />
                      <span
                        className={`font-serif text-xl leading-tight ${
                          p.visibility === "closed"
                            ? "text-ink-blue/45 line-through decoration-1"
                            : quiet
                              ? "text-ink-blue/55"
                              : ""
                        }`}
                      >
                        {p.name}
                      </span>
                    </div>
                    {p.blurb && (
                      <p className="mt-1 px-1 text-sm leading-snug text-ink-blue/60">{p.blurb}</p>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </Section>

        {/* ── stack ──────────────────────────────────────── */}
        <Section index={1} title="stack">
          <p className="max-w-[40ch] font-serif text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.35]">
            Fullstack engineer, now an all-rounder. I can design, sell, and run
            GTM. Rich in taste, creativity, ambition, hunger and problem solving
            skills.
          </p>
        </Section>

        {/* ── journey ────────────────────────────────────── */}
        <Section index={2} title="journey">
          <ol className="flex max-w-[680px] flex-col gap-7">
            {journey.map((j) => (
              <li key={j.heading} className="grid gap-x-8 gap-y-1 sm:grid-cols-[150px_1fr]">
                <span className="pt-1 text-sm tabular-nums text-ink-pink">{j.span.trim()}</span>
                <div>
                  <h3 className="font-serif text-xl leading-snug">{j.heading}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-blue/65">{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── hobbies ────────────────────────────────────── */}
        <Section index={3} title="hobbies">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {hobbies.map(({ heading, Sketch }, i) => (
              <li key={heading} className="group text-center">
                <Inked index={i}>
                  <Sketch className="h-32 w-full" />
                </Inked>
                <p className="mt-3 font-serif text-lg">{heading.toLowerCase()}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── proud of ───────────────────────────────────── */}
        <Section index={4} title="small things i'm proud of">
          <ul className="flex max-w-[620px] flex-col gap-4">
            {achievements.map((a, i) => (
              <li key={a} className="flex gap-4 text-[17px] leading-relaxed">
                <Mark index={i + 1} className="mt-1.5 size-4 shrink-0" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Section>

        {/* ── a bit more ─────────────────────────────────── */}
        <Section index={5} title="a bit more of me">
          <div className="flex flex-col gap-20">
            {prompts.map(({ prompt, answers }, pi) => (
              <div key={prompt}>
                <h3 className="font-serif text-2xl">
                  <span className="text-ink-pink">{pi + 1}.</span> {prompt}
                </h3>
                <ol
                  className={`mt-8 grid max-w-[760px] gap-x-6 gap-y-10 ${
                    answers.length > 2 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 sm:max-w-[500px]"
                  }`}
                >
                  {answers.map(({ text, Sketch, wide, wider }, i) => (
                    <li
                      key={text}
                      className={`group flex flex-col items-center justify-end text-center ${
                        wide ? "col-span-2 sm:col-span-3" : ""
                      }`}
                    >
                      <Inked
                        index={i + pi}
                        className={wider ? "w-full max-w-[460px]" : wide ? "w-full max-w-[400px]" : "w-full max-w-[160px]"}
                      >
                        <Sketch className="block h-auto w-full" />
                      </Inked>
                      <p className="mt-3 text-balance font-serif text-base leading-snug">{text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Section>

        {/* ── domains ────────────────────────────────────── */}
        <Section index={6} title="domains">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-ink-blue/70">
            A small garden of domain names I&apos;ve collected. Some are for
            future projects, some are just fun. If you want one, ping me on{" "}
            <a href="https://x.com/izzHanu" target="_blank" rel="noreferrer" className="wavy wavy-on text-ink-blue">
              twitter/x
            </a>
            .
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {domains.map((d, i) => (
              <li key={d.name}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`font-serif text-lg transition-colors duration-150 ${hovers[i % hovers.length]}`}
                >
                  {d.name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      {/* ── footer ───────────────────────────────────────── */}
      <footer className="mt-24 text-ink-blue">
        <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-10">
          <a href="mailto:hi@hanu.sh" className="wavy font-serif text-[clamp(2rem,6vw,3.5rem)] tracking-[-0.03em]">
            hi@hanu.sh
          </a>
        </div>
        <Sunset className="mt-10 block h-auto w-full" />
      </footer>
    </>
  );
}

function Section({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-28 sm:mt-36">
      <h2 className="mb-10 flex items-center gap-3 font-serif text-[clamp(1.75rem,3.4vw,2.4rem)] leading-none tracking-[-0.025em]">
        <Mark index={index} className="size-6 shrink-0" />
        {title}
      </h2>
      {children}
    </section>
  );
}
