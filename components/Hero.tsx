"use client";

import { useTranslations } from "next-intl";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Send, Sparkles, Terminal } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Reveal from "./Reveal";

export default function Hero() {
  const t = useTranslations("hero");
  return (
    <section id="home" className="hero-section relative flex min-h-[760px] items-center overflow-hidden pt-24 sm:min-h-[820px]">
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="hero-glow pointer-events-none absolute -left-48 top-20 h-[560px] w-[560px] rounded-full bg-violet-700/15 blur-[130px]" />
      <div className="hero-glow-blue pointer-events-none absolute right-0 top-32 h-[460px] w-[460px] rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="section-shell relative z-10 grid w-full items-center gap-14 py-20 lg:grid-cols-[1.04fr_.96fr] lg:gap-8 lg:py-24">
        <Reveal className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/[0.07] px-3.5 py-2 text-xs text-violet-200/90">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
            {t("available")}
          </div>
          <p className="mb-3 text-sm font-medium tracking-wide text-zinc-400">{t("eyebrow")}</p>
          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">{t("name")}<span className="text-violet-400">.</span></h1>
          <p className="mt-5 bg-gradient-to-r from-violet-300 via-indigo-300 to-blue-300 bg-clip-text text-2xl font-medium tracking-tight text-transparent sm:text-3xl">{t("role")}</p>
          <p className="mt-6 max-w-lg text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8">{t("description")}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/#projects" className="button-primary">{t("projects")}<ArrowRight size={16} /></Link>
            <Link href="/#contact" className="button-secondary">{t("contact")}<ArrowUpRight size={16} /></Link>
          </div>
          <div className="mt-9 flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub"><Code2 size={18} /></a>
            <a href="https://t.me" target="_blank" rel="noreferrer" className="social-icon" aria-label="Telegram"><Send size={17} /></a>
            <span className="h-px w-10 bg-white/10" /><span className="text-xs text-zinc-500">{t("code")}</span>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="relative mx-auto w-full max-w-[510px]">
          <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          <div className="float-chip chip-top"><Sparkles size={15} className="text-violet-300" /><span className="text-xs text-zinc-300">{t("visual")}</span></div>
          <div className="code-window relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/90 shadow-2xl shadow-violet-950/30 backdrop-blur-xl">
            <div className="flex h-12 items-center justify-between border-b border-white/[0.07] px-4">
              <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"/><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"/><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]"/></div>
              <span className="text-[10px] tracking-wide text-zinc-500">developer.tsx</span><Terminal size={14} className="text-zinc-600" />
            </div>
            <div className="p-5 font-mono text-[11px] leading-[2.15] sm:p-7 sm:text-[13px]">
              <div><span className="text-violet-400">const</span> <span className="text-sky-300">developer</span> <span className="text-zinc-500">=</span> <span className="text-yellow-200">&#123;</span></div>
              <div className="pl-5"><span className="text-sky-200">name</span><span className="text-zinc-500">:</span> <span className="text-emerald-300">&quot;{t("name")}&quot;</span><span className="text-zinc-500">,</span></div>
              <div className="pl-5"><span className="text-sky-200">role</span><span className="text-zinc-500">:</span> <span className="text-emerald-300">&quot;{t("roleCode")}&quot;</span><span className="text-zinc-500">,</span></div>
              <div className="pl-5"><span className="text-sky-200">craft</span><span className="text-zinc-500">:</span> <span className="text-violet-300">[</span></div>
              <div className="pl-10"><span className="text-emerald-300">&quot;React&quot;</span><span className="text-zinc-500">,</span> <span className="text-emerald-300">&quot;Next.js&quot;</span><span className="text-zinc-500">,</span></div>
              <div className="pl-10"><span className="text-emerald-300">&quot;TypeScript&quot;</span><span className="text-zinc-500">,</span> <span className="text-emerald-300">&quot;UI/UX&quot;</span></div>
              <div className="pl-5"><span className="text-violet-300">]</span><span className="text-zinc-500">,</span></div>
              <div className="pl-5"><span className="text-sky-200">focus</span><span className="text-zinc-500">:</span> <span className="text-emerald-300">&quot;{t("focus")}&quot;</span></div>
              <div><span className="text-yellow-200">&#125;</span><span className="text-zinc-500">;</span><span className="ml-1 inline-block h-4 w-[2px] translate-y-1 animate-pulse bg-violet-400" /></div>
              <div className="mt-5 border-t border-white/[0.07] pt-4 text-zinc-500"><span className="text-violet-400">{"//"}</span> {t("card")}</div>
            </div>
          </div>
          <div className="float-chip chip-bottom"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">✓</span><div><p className="text-xs font-medium text-zinc-200">{t("pixelTitle")}</p><p className="text-[10px] text-zinc-500">{t("pixelText")}</p></div></div>
        </Reveal>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-zinc-600 transition hover:text-zinc-300 md:flex">{t("scroll")}<ArrowDown size={13}/></a>
    </section>
  );
}
