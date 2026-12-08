import type { Metadata } from "next"

import { mailto } from "@/lib/mailto"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Pricing",
}

const sessions = [
  {
    name: "Portrait session",
    price: "¥1,200",
    duration: "About 90 minutes, one location",
    includes: [
      "A short call beforehand to talk through what you want",
      "60+ images, delivered in a private gallery within two weeks",
      "Ten retouched frames",
    ],
  },
  {
    name: "Half day",
    price: "¥2,800",
    duration: "Up to four hours, one or two locations",
    featured: true,
    includes: [
      "Planning by email or over a call",
      "Full set of usable frames in a private gallery",
      "Twenty retouched frames",
      "Print release for personal use",
    ],
  },
  {
    name: "Full day / event",
    price: "from ¥5,200",
    duration: "Up to ten hours; travel beyond Ningbo quoted separately",
    includes: [
      "Coverage of an event, shoot day, or a longer project",
      "Everything in the half-day session",
      "Two rounds of edits after delivery",
    ],
  },
]

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:px-8 sm:py-24">
      <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
        Commissions
      </p>
      <h1 className="mt-5 max-w-xl font-heading text-4xl leading-[1.15] font-light tracking-tight text-balance">
        Working together
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
        Prices below cover most requests. If your project doesn&rsquo;t fit a
        session length — a wedding, a series, something still forming — write to{" "}
        <a
          href={mailto(`Commission enquiry — ${site.name} Photography`)}
          className="underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
        >
          {site.email}
        </a>{" "}
        and we&rsquo;ll scope it.
      </p>

      <ul role="list" className="mt-14 grid list-none gap-8 md:grid-cols-3">
        {sessions.map((s) => (
          <li
            key={s.name}
            className={
              s.featured
                ? "rounded-md border bg-card p-7 shadow-sm ring-1 ring-foreground/5"
                : "rounded-md border p-7"
            }
          >
            <h2 className="font-heading text-lg font-normal tracking-tight">
              {s.name}
            </h2>
            <p className="mt-3 text-3xl font-light tabular-nums">{s.price}</p>
            <p className="mt-2 text-sm text-muted-foreground">{s.duration}</p>
            <ul role="list" className="mt-6 list-none space-y-2.5 text-sm">
              {s.includes.map((item) => (
                <li key={item} className="flex gap-2.5 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
                  />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={mailto(`Enquiry: ${s.name} — ${site.name} Photography`)}
              className="mt-8 inline-block text-sm underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
            >
              Enquire
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-16 border-t pt-8 text-sm leading-relaxed text-muted-foreground">
        <p>
          A 30% deposit holds the date. Rush delivery (under one week) adds
          ¥400. Additional retouching is ¥50 per frame.
        </p>
      </div>
    </main>
  )
}
