import type { Metadata } from "next"

import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
}

const mailto = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>
}) {
  return searchParams.then(({ project }) => (
    <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:px-8 sm:py-24">
      <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
        Contact
      </p>
      <h1 className="mt-5 max-w-xl font-heading text-4xl leading-[1.15] font-light tracking-tight text-balance">
        The quickest way to reach me is email
      </h1>

      <a
        href={mailto(
          project
            ? `Enquiry: ${project} — Dong Kai Photography`
            : "Commission enquiry — Dong Kai Photography"
        )}
        className="mt-10 inline-block font-heading text-3xl underline decoration-1 underline-offset-8 transition-colors hover:decoration-2 sm:text-4xl"
      >
        {site.email}
      </a>

      <div className="mt-14 grid max-w-3xl gap-10 border-t pt-10 text-base leading-relaxed text-muted-foreground sm:grid-cols-2">
        <section aria-labelledby="before-writing">
          <h2
            id="before-writing"
            className="font-heading text-lg text-foreground"
          >
            Before you write
          </h2>
          <ul role="list" className="mt-3 list-none space-y-2">
            <li>What you want photographed, and why now.</li>
            <li>Where and when — a rough date is fine.</li>
            <li>How the images will be used.</li>
          </ul>
        </section>
        <section aria-labelledby="response-time">
          <h2
            id="response-time"
            className="font-heading text-lg text-foreground"
          >
            What to expect
          </h2>
          <ul role="list" className="mt-3 list-none space-y-2">
            <li>A reply within two days.</li>
            <li>
              Session details and pricing on the{" "}
              <a
                href="/pricing"
                className="underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
              >
                pricing page
              </a>
              .
            </li>
            <li>Based in {site.location}; travel by arrangement.</li>
          </ul>
        </section>
      </div>
    </main>
  ))
}
