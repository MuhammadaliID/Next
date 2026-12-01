"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Check, Code2, Mail, Send } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  const t = useTranslations("contact");
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
    const body = encodeURIComponent(`From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`);
    window.location.href = `mailto:hello@muhammadali.dev?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  const contacts = [
    { label: t("email"), value: "hello@muhammadali.dev", href: "mailto:hello@muhammadali.dev", icon: Mail },
    { label: t("telegram"), value: "@muhammadali", href: "https://t.me", icon: Send },
    { label: t("github"), value: "github.com/m.idrisov", href: "https://github.com", icon: Code2 },
  ];

  return (
    <section id="contact" className="section-pad scroll-mt-24 border-t border-white/[0.05] bg-[#0d0d10]">
      <div className="section-shell grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal><p className="section-eyebrow"><span className="eyebrow-line" />{t("eyebrow")}</p><h2 className="section-title mt-5 whitespace-pre-line">{t("title")}</h2><p className="mt-5 max-w-md text-sm leading-7 text-zinc-500">{t("description")}</p>
          <div className="mt-9 grid gap-3">{contacts.map(({ label, value, href, icon: Icon }) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="contact-row flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition hover:border-violet-300/20 hover:bg-violet-300/[0.035]"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300"><Icon size={17}/></span><span className="min-w-0 flex-1"><span className="block text-[10px] text-zinc-600">{label}</span><span className="mt-0.5 block text-sm text-zinc-300">{value}</span></span><ArrowUpRight size={15} className="text-zinc-600"/></a>)}</div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-2xl border border-white/[0.07] bg-[#131316] p-5 sm:p-8"><h3 className="text-lg font-medium tracking-tight text-white">{t("formTitle")}</h3>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="form-label">{t("name")}<input required name="name" autoComplete="name" placeholder={t("namePlaceholder")} className="form-input" /></label>
            <label className="form-label">{t("emailField")}<input required type="email" name="email" autoComplete="email" placeholder={t("emailPlaceholder")} className="form-input" /></label>
            <label className="form-label">{t("message")}<textarea required name="message" rows={4} placeholder={t("messagePlaceholder")} className="form-input resize-y" /></label>
            <button type="submit" className="button-primary w-full">{t("submit")}<ArrowUpRight size={16}/></button>
            <p className="min-h-5 text-center text-[11px] leading-5 text-zinc-600" role="status">{opened ? <span className="inline-flex items-center gap-1.5 text-emerald-300"><Check size={13}/>{t("success")}</span> : t("note")}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
