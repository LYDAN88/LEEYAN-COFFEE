"use client";

import { useState } from "react";
import { useLang } from "./language-provider";
import { Reveal } from "./reveal";
import { Logo } from "./logo";
import { CONTACT, IMAGES } from "@/lib/content";
import {
  ArrowRight, Check, ShieldCheck, Globe, Beaker, Ship, Users, Sprout, Leaf, Drop,
  Recycle, MapPin, Phone, Mail, Clock, Quote, CoffeeBean,
} from "./icons";

/* -------------------------------------------------------------------------- */
/* HERO                                                                       */
/* -------------------------------------------------------------------------- */
export function Hero() {
  const { t } = useLang();
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden grain">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={IMAGES.hero}
          alt="Coffee cherries ripening on the branch in the Vietnamese highlands"
          className="h-full w-full object-cover animate-kenburns"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/85 via-espresso-950/70 to-espresso-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/70 to-transparent" />
      </div>

      <div className="container-wide flex min-h-[92vh] flex-col justify-center pt-28 pb-16">
        <Reveal className="max-w-3xl">
          <span className="eyebrow text-caramel-light">
            <span className="h-px w-8 bg-caramel-light" />
            {t.hero.eyebrow}
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
            {t.hero.titleTop}{" "}
            <span className="italic text-caramel-light">{t.hero.titleEmph}</span>{" "}
            {t.hero.titleBottom}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-200/90">
            {t.hero.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary">
              {t.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#products" className="btn-outline">
              {t.hero.ctaSecondary}
            </a>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal delay={150} className="mt-16">
          <dl className="grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 border-t border-cream/15 pt-8 sm:grid-cols-4">
            {t.hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-serif text-3xl font-bold text-caramel-light sm:text-4xl">{s.value}</dt>
                <dd className="mt-1 text-sm text-cream-200/80">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CERTIFICATION / TRUST BAR                                                  */
/* -------------------------------------------------------------------------- */
export function LogoBar() {
  const { t } = useLang();
  return (
    <section className="border-b border-espresso-900/10 bg-cream-100">
      <div className="container-wide py-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-mocha-400">
          {t.logos.title}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {t.logos.items.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 text-sm font-semibold text-espresso-800/80"
            >
              <ShieldCheck className="h-4 w-4 text-caramel-dark" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* ABOUT / ORIGINS                                                            */
/* -------------------------------------------------------------------------- */
export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="section bg-cream">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-8 bg-caramel-dark" />
            {t.about.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold text-espresso-950 sm:text-4xl">{t.about.title}</h2>
          <p className="mt-5 text-lg font-medium leading-relaxed text-mocha">{t.about.lead}</p>
          {t.about.body.map((p, i) => (
            <p key={i} className="mt-4 leading-relaxed text-espresso-800/80">{p}</p>
          ))}
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {t.about.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-sm text-espresso-900">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="overflow-hidden rounded-3xl shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGES.about}
              alt="Freshly harvested coffee cherries being sorted"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden max-w-[220px] rounded-2xl bg-espresso-900 p-5 text-cream shadow-cardHover sm:block">
            <Sprout className="h-7 w-7 text-caramel-light" />
            <p className="mt-3 font-serif text-2xl font-bold">1,200+</p>
            <p className="text-sm text-cream-200/80">
              {t.about.eyebrow === "Who we are" ? "Partner farming families" : "Hộ nông dân liên kết"}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Origins */}
      <div className="container-wide mt-20">
        <Reveal>
          <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-espresso-950">
            <MapPin className="h-5 w-5 text-caramel-dark" />
            {t.about.originsTitle}
          </h3>
        </Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {t.about.origins.map((o, i) => (
            <Reveal key={o.name} delay={i * 90}>
              <article className="card h-full p-6 hover:-translate-y-1 hover:shadow-cardHover">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-lg font-bold text-espresso-950">{o.name}</h4>
                  <span className="rounded-full bg-cream-200 px-2.5 py-1 text-xs font-semibold text-mocha">
                    {o.region}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-caramel-dark">{o.altitude}</p>
                <p className="mt-3 text-sm leading-relaxed text-espresso-800/75">{o.note}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* PRODUCTS                                                                   */
/* -------------------------------------------------------------------------- */
export function Products() {
  const { t } = useLang();
  return (
    <section id="products" className="section bg-cream-200/60">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-8 bg-caramel-dark" />
            {t.products.eyebrow}
            <span className="h-px w-8 bg-caramel-dark" />
          </span>
          <h2 className="mt-4 text-3xl font-bold text-espresso-950 sm:text-4xl">{t.products.title}</h2>
          <p className="mt-4 text-espresso-800/75">{t.products.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.products.items.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <article className="card group h-full overflow-hidden hover:-translate-y-1.5 hover:shadow-cardHover">
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={IMAGES.products[i]}
                    alt={p.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-espresso-950/85 px-3 py-1 text-xs font-semibold text-cream backdrop-blur">
                    {p.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-espresso-950">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso-800/75">{p.desc}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-espresso-900/10 pt-4">
                    {p.specs.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-xs text-espresso-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-caramel" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CAPABILITIES (dark stats)                                                  */
/* -------------------------------------------------------------------------- */
export function Capabilities() {
  const { t } = useLang();
  const icons = [Ship, Beaker, Globe, Users];
  return (
    <section className="section relative overflow-hidden bg-espresso-950 text-cream grain">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center text-caramel-light">
            <span className="h-px w-8 bg-caramel-light" />
            {t.capabilities.eyebrow}
            <span className="h-px w-8 bg-caramel-light" />
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t.capabilities.title}</h2>
          <p className="mt-4 text-cream-200/75">{t.capabilities.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.capabilities.stats.map((s, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={s.label} delay={i * 90}>
                <div className="border-t border-cream/15 pt-6">
                  <Icon className="h-8 w-8 text-caramel-light" />
                  <p className="mt-4 font-serif text-4xl font-bold text-cream">{s.value}</p>
                  <p className="mt-1 text-sm font-semibold text-caramel-light">{s.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/70">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* PROCESS TIMELINE                                                           */
/* -------------------------------------------------------------------------- */
export function Process() {
  const { t } = useLang();
  return (
    <section id="process" className="section bg-cream">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-8 bg-caramel-dark" />
            {t.process.eyebrow}
            <span className="h-px w-8 bg-caramel-dark" />
          </span>
          <h2 className="mt-4 text-3xl font-bold text-espresso-950 sm:text-4xl">{t.process.title}</h2>
          <p className="mt-4 text-espresso-800/75">{t.process.subtitle}</p>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-5">
          {t.process.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="relative">
              <div className="flex items-center gap-3 md:block">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-espresso-900 font-serif text-lg font-bold text-caramel-light">
                  {i + 1}
                </span>
                {i < t.process.steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-caramel/50 to-transparent md:absolute md:left-11 md:right-0 md:top-5 md:block" />
                )}
              </div>
              <h3 className="mt-4 font-serif text-base font-bold text-espresso-950">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-espresso-800/75">{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* QUALITY / CERTIFICATIONS                                                   */
/* -------------------------------------------------------------------------- */
export function Quality() {
  const { t } = useLang();
  const icons = [ShieldCheck, Beaker, Leaf, Recycle, Globe, CoffeeBean];
  return (
    <section id="quality" className="section bg-cream-200/60">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-8 bg-caramel-dark" />
            {t.quality.eyebrow}
            <span className="h-px w-8 bg-caramel-dark" />
          </span>
          <h2 className="mt-4 text-3xl font-bold text-espresso-950 sm:text-4xl">{t.quality.title}</h2>
          <p className="mt-4 text-espresso-800/75">{t.quality.subtitle}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.quality.items.map((c, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={c.name} delay={i * 70}>
                <article className="card flex h-full items-start gap-4 p-6 hover:-translate-y-1 hover:shadow-cardHover">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-caramel/15 text-caramel-dark">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-espresso-950">{c.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-espresso-800/75">{c.desc}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SUSTAINABILITY                                                             */
/* -------------------------------------------------------------------------- */
export function Sustainability() {
  const { t } = useLang();
  const icons = [Users, Leaf, Drop, Sprout];
  return (
    <section id="sustainability" className="section bg-forest text-cream">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <div className="overflow-hidden rounded-3xl shadow-cardHover">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGES.sustainability}
              alt="Green coffee farm landscape in the highlands"
              className="aspect-[5/4] w-full object-cover"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow text-caramel-light">
              <span className="h-px w-8 bg-caramel-light" />
              {t.sustainability.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t.sustainability.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-100/90">{t.sustainability.lead}</p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {t.sustainability.points.map((p, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="rounded-2xl bg-cream/10 p-5 ring-1 ring-cream/15">
                    <Icon className="h-6 w-6 text-caramel-light" />
                    <h3 className="mt-3 font-serif text-base font-bold">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream-100/80">{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* TESTIMONIALS                                                               */
/* -------------------------------------------------------------------------- */
export function Testimonials() {
  const { t } = useLang();
  return (
    <section className="section bg-cream">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-8 bg-caramel-dark" />
            {t.testimonials.eyebrow}
            <span className="h-px w-8 bg-caramel-dark" />
          </span>
          <h2 className="mt-4 text-3xl font-bold text-espresso-950 sm:text-4xl">{t.testimonials.title}</h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((item, i) => (
            <Reveal key={item.author} delay={i * 90}>
              <figure className="card flex h-full flex-col p-7">
                <Quote className="h-8 w-8 text-caramel/60" />
                <blockquote className="mt-4 flex-1 text-espresso-900/90">“{item.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-espresso-900/10 pt-4">
                  <p className="font-serif font-bold text-espresso-950">{item.author}</p>
                  <p className="text-sm text-espresso-800/70">
                    {item.role} · {item.country}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* CONTACT / QUOTE                                                            */
/* -------------------------------------------------------------------------- */
type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>("idle");

  // Web3Forms — free static-friendly form backend.
  // 1) Get an access key at https://web3forms.com (uses your email).
  // 2) Paste it below. Until then the form shows a friendly fallback.
  const WEB3FORMS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (WEB3FORMS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      // No backend configured yet — open the user's mail client as a fallback.
      const subject = encodeURIComponent(`Quote request — ${data.get("company") || data.get("name")}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nCompany: ${data.get("company")}\nEmail: ${data.get("email")}\n` +
          `Country: ${data.get("country")}\nProduct: ${data.get("product")}\nVolume: ${data.get("volume")}\n\n${data.get("message")}`,
      );
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      return;
    }

    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `New quote request from ${data.get("company") || data.get("name")}`);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-espresso-900/15 bg-cream-100 px-4 py-3 text-sm text-espresso-950 " +
    "placeholder:text-espresso-800/40 focus:border-caramel focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/30 transition";
  const labelCls = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-800/70";

  return (
    <section id="contact" className="section bg-cream-200/60">
      <div className="container-wide grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
        {/* Left: intro + info */}
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-8 bg-caramel-dark" />
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold text-espresso-950 sm:text-4xl">{t.contact.title}</h2>
          <p className="mt-4 max-w-md text-espresso-800/75">{t.contact.subtitle}</p>

          <div className="mt-8 space-y-5">
            <InfoRow icon={<MapPin className="h-5 w-5" />} label={t.contact.infoTitle} value={t.contact.address} />
            <InfoRow icon={<Mail className="h-5 w-5" />} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
            <InfoRow icon={<Phone className="h-5 w-5" />} label="Tel / WhatsApp" value={t.contact.phone} href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} />
            <InfoRow icon={<Clock className="h-5 w-5" />} label={t.contact.hoursLabel} value={t.contact.hours} />
            <InfoRow icon={<Ship className="h-5 w-5" />} label={t.contact.incotermsLabel} value={t.contact.incoterms} />
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="card p-6 sm:p-8" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>{t.contact.form.name} *</label>
                <input id="name" name="name" required autoComplete="name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="company" className={labelCls}>{t.contact.form.company} *</label>
                <input id="company" name="company" required autoComplete="organization" className={inputCls} />
              </div>
              <div>
                <label htmlFor="email" className={labelCls}>{t.contact.form.email} *</label>
                <input id="email" name="email" type="email" required autoComplete="email" className={inputCls} />
              </div>
              <div>
                <label htmlFor="country" className={labelCls}>{t.contact.form.country}</label>
                <input id="country" name="country" autoComplete="country-name" className={inputCls} />
              </div>
              <div>
                <label htmlFor="product" className={labelCls}>{t.contact.form.product}</label>
                <select id="product" name="product" className={inputCls}>
                  <option>Robusta Green Beans</option>
                  <option>Arabica Green Beans</option>
                  <option>Roasted Coffee (OEM)</option>
                  <option>Instant / Processed</option>
                </select>
              </div>
              <div>
                <label htmlFor="volume" className={labelCls}>{t.contact.form.volume}</label>
                <input id="volume" name="volume" placeholder="e.g. 2 x 20ft / 40 MT" className={inputCls} />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="message" className={labelCls}>{t.contact.form.message}</label>
              <textarea id="message" name="message" rows={4} className={inputCls} />
            </div>

            <button type="submit" className="btn-primary mt-6 w-full" disabled={status === "sending"}>
              {status === "sending" ? t.contact.form.sending : t.contact.form.submit}
              {status !== "sending" && <ArrowRight className="h-4 w-4" />}
            </button>

            <div aria-live="polite" className="mt-3 min-h-[1.25rem] text-center text-sm">
              {status === "success" && <span className="font-medium text-forest">{t.contact.form.success}</span>}
              {status === "error" && <span className="font-medium text-red-600">{t.contact.form.error}</span>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function InfoRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const val = href ? (
    <a href={href} className="link-underline font-medium text-espresso-950 hover:text-caramel-dark">{value}</a>
  ) : (
    <span className="font-medium text-espresso-950">{value}</span>
  );
  return (
    <div className="flex items-start gap-3.5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-caramel/15 text-caramel-dark">{icon}</span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-espresso-800/60">{label}</p>
        <p className="mt-0.5 text-sm leading-snug">{val}</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* FOOTER                                                                     */
/* -------------------------------------------------------------------------- */
export function Footer() {
  const { t } = useLang();
  const year = 2025; // static export: avoid runtime Date for deterministic output
  return (
    <footer className="bg-espresso-950 text-cream">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-200/70">{t.footer.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {t.logos.items.slice(0, 4).map((c) => (
              <span key={c} className="rounded-full border border-cream/15 px-3 py-1 text-xs text-cream-200/80">{c}</span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wide text-caramel-light">{t.footer.explore}</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-200/75">
            <li><a href="#about" className="link-underline hover:text-cream">{t.nav.about}</a></li>
            <li><a href="#products" className="link-underline hover:text-cream">{t.nav.products}</a></li>
            <li><a href="#quality" className="link-underline hover:text-cream">{t.nav.quality}</a></li>
            <li><a href="#process" className="link-underline hover:text-cream">{t.nav.process}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wide text-caramel-light">{t.footer.company}</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-200/75">
            <li><a href="#sustainability" className="link-underline hover:text-cream">{t.nav.sustainability}</a></li>
            <li><a href="#contact" className="link-underline hover:text-cream">{t.nav.contact}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wide text-caramel-light">{t.footer.contactCol}</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-200/75">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel-light" />{t.contact.address}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-caramel-light" /><a href={`mailto:${CONTACT.email}`} className="link-underline hover:text-cream">{CONTACT.email}</a></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-caramel-light" />{t.contact.phone}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream-200/60 sm:flex-row">
          <p>© {year} LEEYAN COFFEE. {t.footer.rights}</p>
          <p className="max-w-md text-center sm:text-right">{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
