"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale = locale === "ru" ? "en" : "ru";

  function switchLocale() {
    const hash = typeof window === "undefined" ? "" : window.location.hash;
    const query = typeof window === "undefined" ? "" : window.location.search;
    router.replace(`${pathname}${query}${hash}`, { locale: nextLocale });
  }

  return (
    <button
      type="button"
      onClick={switchLocale}
      aria-label={locale === "ru" ? "Switch language to English" : "Переключить язык на русский"}
      className="language-switch group inline-flex h-10 items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] px-1.5 text-xs font-semibold"
    >
      <span className={`rounded-full px-2.5 py-1.5 transition ${locale === "ru" ? "bg-white/10 text-white" : "text-zinc-500 group-hover:text-zinc-300"}`}>RU</span>
      <span className={`rounded-full px-2.5 py-1.5 transition ${locale === "en" ? "bg-white/10 text-white" : "text-zinc-500 group-hover:text-zinc-300"}`}>EN</span>
    </button>
  );
}
