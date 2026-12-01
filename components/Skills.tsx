"use client";

import { useTranslations } from "next-intl";
import { Braces, Code2, GitBranch, Layers3, Palette, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

const icons: LucideIcon[] = [Code2, Palette, Braces, Braces, Layers3, Layers3, Palette, Layers3, Layers3, GitBranch, GitBranch];
const colors = ["text-orange-300 bg-orange-400/10", "text-blue-300 bg-blue-400/10", "text-yellow-200 bg-yellow-400/10", "text-sky-300 bg-sky-400/10", "text-cyan-300 bg-cyan-400/10", "text-white bg-white/10", "text-sky-300 bg-sky-400/10", "text-violet-300 bg-violet-400/10", "text-rose-300 bg-rose-400/10", "text-orange-300 bg-orange-400/10", "text-zinc-200 bg-zinc-400/10"];

export default function Skills() {
  const t = useTranslations("skills");
  const items = t.raw("items") as { name: string; group: string; detail: string }[];
  return (
    <section id="skills" className="section-pad scroll-mt-24 border-y border-white/[0.04] bg-[#0d0d10]">
      <div className="section-shell">
        <Reveal className="max-w-2xl"><p className="section-eyebrow"><span className="eyebrow-line" />{t("eyebrow")}</p><h2 className="section-title mt-5 whitespace-pre-line">{t("title")}</h2><p className="mt-5 max-w-lg text-sm leading-7 text-zinc-500">{t("description")}</p></Reveal>
        <div className="mt-11 grid gap-8 md:grid-cols-3">
          {(["core", "frameworks", "tools"] as const).map((group, index) => <Reveal key={group} delay={index * .08}>
            <h3 className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500"><span className="h-px w-4 bg-violet-400/60"/>{t(`groups.${group}`)}</h3>
            <div className="grid gap-2.5">
              {items.filter((item) => item.group === group).map((item) => {
                const originalIndex = items.findIndex((entry) => entry.name === item.name);
                const Icon = icons[originalIndex] ?? Code2;
                return <div key={item.name} className="skill-card group flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-[#131316] p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/20 hover:bg-[#17171b]">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[originalIndex]}`}><Icon size={19}/></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-zinc-200">{item.name}</span><span className="mt-0.5 block text-xs text-zinc-600">{item.detail}</span></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400/50 opacity-0 transition group-hover:opacity-100" />
                </div>;
              })}
            </div>
          </Reveal>)}
        </div>
      </div>
    </section>
  );
}
