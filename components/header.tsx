"use client";

import { useEffect, useState } from "react";
import { useLang } from "./language-provider";
import { Logo } from "./logo";
import { Menu, X, ArrowRight } from "./icons";

export function Header() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#products", label: t.nav.products },
    { href: "#quality", label: t.nav.quality },
    { href: "#process", label: t.nav.process },
    { href: "#sustainability", label: t.nav.sustainability },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream/95 shadow-[0_1px_0_rgba(42,28,18,0.08)] backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between sm:h-20">
        <a href="#home" className="shrink-0" aria-label="LEEYAN COFFEE — home">
          <Logo variant={scrolled || open ? "dark" : "dark"} />
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-sm font-medium text-espresso-800 hover:text-espresso-950"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <div
            className="hidden items-center rounded-full border border-espresso-900/15 p-0.5 text-xs font-semibold sm:flex"
            role="group"
            aria-label="Language"
          >
            {(["en", "vi"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
                  lang === l ? "bg-espresso-900 text-cream" : "text-espresso-700 hover:text-espresso-950"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <a href="#contact" className="btn-primary hidden sm:inline-flex">
            {t.nav.quote}
            <ArrowRight className="h-4 w-4" />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg text-espresso-900 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <Menu className="hidden" /> : null}
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-espresso-900/10 bg-cream lg:hidden">
          <nav className="container-wide flex flex-col gap-1 py-4" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-espresso-800 hover:bg-cream-200"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between gap-3 px-3">
              <div className="flex items-center rounded-full border border-espresso-900/15 p-0.5 text-xs font-semibold">
                {(["en", "vi"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`rounded-full px-3 py-1 uppercase ${
                      lang === l ? "bg-espresso-900 text-cream" : "text-espresso-700"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary flex-1">
                {t.nav.quote}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
