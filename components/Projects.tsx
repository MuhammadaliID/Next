"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";

const art = ["from-violet-950 via-indigo-950 to-slate-950", "from-slate-900 via-blue-950 to-indigo-950", "from-fuchsia-950 via-violet-950 to-slate-950"];
const visual = ["visual-luma", "visual-flow", "visual-nomad"];

export default function Projects() {
  const t = useTranslations("projects");
  const items = t.raw("items") as { title: string; category: string; description: string; stack: string[] }[];
  return (
    <section id="projects" className="section-shell section-pad scroll-mt-24">
      <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="section-eyebrow"><span className="eyebrow-line" />{t("eyebrow")}</p><h2 className="section-title mt-5 whitespace-pre-line">{t("title")}</h2></div><p className="max-w-sm text-sm leading-7 text-zinc-500">{t("description")}</p></Reveal>
      <div className="mt-11 grid gap-5 lg:grid-cols-3">
        {items.map((item, index) => <Reveal key={item.title} delay={index * .08} className="project-card group overflow-hidden rounded-2xl border border-white/[0.07] bg-[#121214] transition duration-500 hover:-translate-y-1 hover:border-violet-300/20 hover:shadow-xl hover:shadow-violet-950/15">
          <div className={`project-art relative h-[230px] overflow-hidden bg-gradient-to-br ${art[index]}`}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "22px 22px" }}/>
            <div className={`project-artwork ${visual[index]}`} aria-hidden="true">
              {index === 0 && <div className="luma-window"><div className="luma-top"><span>luma<span className="text-violet-300">.</span></span><span className="luma-menu">—</span></div><div className="luma-title">We make<br/><em>digital</em><br/>feel human.</div><div className="luma-bottom">Independent design studio <span>↗</span></div><div className="luma-shape"/></div>}
              {index === 1 && <div className="flow-window"><div className="flow-head"><span>Overview</span><span className="flow-avatar">A</span></div><div className="flow-number">$24,680<span>+12.8%</span></div><div className="flow-caption">Total balance</div><div className="flow-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="flow-dots"><i/><i/><i/><i/><i/><i/></div></div>}
              {index === 2 && <div className="nomad-window"><div className="nomad-nav">NOMAD JOURNAL <span>☰</span></div><div className="nomad-scene"><i className="nomad-sun"/><i className="nomad-mountain mountain-a"/><i className="nomad-mountain mountain-b"/><i className="nomad-water"/></div><div className="nomad-title">Find your<br/><em>elsewhere.</em></div></div>}
            </div>
            <span className="project-number">0{index + 1}</span><span className="project-open"><ArrowUpRight size={17}/></span>
          </div>
          <div className="p-5 sm:p-6"><p className="text-[10px] font-medium uppercase tracking-[0.15em] text-violet-300/80">{item.category}</p><h3 className="mt-2 text-xl font-semibold tracking-tight text-white">{item.title}</h3><p className="mt-3 min-h-[66px] text-[13px] leading-6 text-zinc-500">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{item.stack.map((tag) => <span key={tag} className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[10px] text-zinc-400">{tag}</span>)}</div>
            <div className="mt-5 flex gap-3 border-t border-white/[0.06] pt-4"><a href="https://github.com" target="_blank" rel="noreferrer" className="project-link"><Code2 size={14}/>{t("code")}</a><a href="https://example.com" target="_blank" rel="noreferrer" className="project-link">{t("demo")}<ExternalLink size={13}/></a></div>
          </div>
        </Reveal>)}
      </div>
    </section>
  );
}
