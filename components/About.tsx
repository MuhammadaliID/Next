"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, Code2, MapPin } from "lucide-react";
import Reveal from "./Reveal";

export default function About() {
  const t = useTranslations("about");
  const cards = t.raw("cards") as { value: string; label: string }[];
  return (
    <section id="about" className="section-shell section-pad scroll-mt-24">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="section-eyebrow"><span className="eyebrow-line" />{t("eyebrow")}</p>
          <h2 className="section-title mt-5 whitespace-pre-line">{t("title")}</h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-end">
          <p className="max-w-2xl text-[15px] leading-7 text-zinc-400">{t("description")}</p>
          <p className="mt-5 flex items-center gap-2 text-xs text-zinc-500"><MapPin size={14} className="text-violet-400"/>{t("location")}</p>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {cards.map((card, i) => <Reveal key={card.label} delay={i * .08} className="stat-card rounded-2xl border border-white/[0.07] bg-[#121214] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/20 sm:p-7">
          <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{card.value}<span className="text-violet-400">{i === 0 ? "" : ""}</span></p>
          <p className="mt-2 text-sm text-zinc-500">{card.label}</p>
        </Reveal>)}
      </div>
      <Reveal delay={0.1} className="mt-5 flex flex-col justify-between gap-5 rounded-2xl border border-violet-300/10 bg-gradient-to-r from-violet-500/[0.08] via-[#15131b] to-blue-500/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300"><Code2 size={19}/></span><p className="max-w-2xl text-lg font-medium leading-7 tracking-tight text-zinc-200">{t("quote")}</p></div>
        <a href="#projects" className="inline-flex shrink-0 items-center gap-2 text-sm text-violet-300 transition hover:text-violet-200">{t("link")} <ArrowUpRight size={15}/></a>
      </Reveal>
    </section>
  );
}
