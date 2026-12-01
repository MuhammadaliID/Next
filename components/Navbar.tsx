"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const links = [
  ["home", "#home"], ["about", "#about"], ["skills", "#skills"],
  ["projects", "#projects"], ["contact", "#contact"],
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-xl">
      <nav className="section-shell flex h-[72px] items-center justify-between" aria-label={t("aria")}>
        <Link href="/#home" onClick={() => setOpen(false)} className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-500/20">M</span>
          <span className="text-sm">m.idrisov<span className="text-zinc-500">.dev</span></span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([key, href]) => <Link key={key} href={`/${href}`} className="nav-link">{t(key)}</Link>)}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link href="/#contact" className="button-primary !min-h-10 !px-4 !text-xs">{t("contact")} <ArrowUpRight size={14} /></Link>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button type="button" className="icon-button" aria-label={open ? t("close") : t("menu")} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && <div className="mobile-menu section-shell border-t border-white/[0.07] pb-5 pt-3 lg:hidden">
        {links.map(([key, href]) => <Link key={key} href={`/${href}`} onClick={() => setOpen(false)} className="block border-b border-white/[0.06] py-3.5 text-sm text-zinc-300">{t(key)}</Link>)}
      </div>}
    </header>
  );
}
