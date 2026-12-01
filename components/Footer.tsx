"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRight, Code2, Send } from "lucide-react";
import { Link } from "@/i18n/navigation";

const links = [["home", "#home"], ["about", "#about"], ["skills", "#skills"], ["projects", "#projects"], ["contact", "#contact"]] as const;

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const hero = useTranslations("hero");
  return <footer className="border-t border-white/[0.06] bg-[#09090b]"><div className="section-shell py-9">
    <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
      <Link href="/#home" className="flex w-fit items-center gap-2.5 font-semibold tracking-tight"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white">M</span><span className="text-sm text-zinc-200">m.idrisov<span className="text-zinc-600">.dev</span></span></Link>
      <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label={t("aria")}>{links.map(([key, href]) => <Link key={key} href={`/${href}`} className="text-xs text-zinc-500 transition hover:text-zinc-200">{nav(key)}</Link>)}</nav>
      <div className="flex items-center gap-2"><a className="social-icon !h-9 !w-9" href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 size={16}/></a><a className="social-icon !h-9 !w-9" href="https://t.me" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={15}/></a><a href="#home" className="ml-2 inline-flex items-center gap-1 text-xs text-zinc-500 transition hover:text-zinc-200">{t("back")}<ArrowUpRight size={13}/></a></div>
    </div>
    <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.05] pt-5 text-[10px] text-zinc-600 sm:flex-row"><p>© 2026 {hero("name")}. {t("rights")}</p><p>{t("made")}</p></div>
  </div></footer>;
}
