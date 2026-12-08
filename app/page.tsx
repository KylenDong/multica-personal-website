import Image from "next/image"

import { site } from "@/lib/site"
import { mailto } from "@/lib/mailto"
import { works } from "@/lib/works"

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 sm:px-8">
      {/* Introduction */}
      <section
        id="about"
        aria-labelledby="intro-heading"
        className="grid scroll-pt-20 gap-10 py-20 sm:py-28 md:grid-cols-[1fr_auto] md:items-end"
      >
        <div className="max-w-xl">
          <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
            Landscape · Portrait · Street
          </p>
          <h1
            id="intro-heading"
            className="mt-5 font-heading text-4xl leading-[1.15] font-light tracking-tight text-balance sm:text-5xl"
          >
            I photograph the quiet hours — the light before a place wakes up,
            and after it goes to sleep.
          </h1>
          <p className="mt-7 text-base leading-relaxed text-muted-foreground">
            My name is {site.name}. I work along the east coast of China, mostly
            on foot, mostly in available light. A frame earns its place when it
            says something plainly; everything else gets left on the card.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Selected prints and commissions are open — see{" "}
            <a
              href="/pricing"
              className="underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
            >
              pricing
            </a>{" "}
            or write to me directly.
          </p>
        </div>
        <Image
          src="/photos/portrait.jpg"
          alt="Placeholder portrait of the photographer — replace with your own"
          width={320}
          height={400}
          className="hidden h-auto w-56 rounded-sm border object-cover md:block"
        />
      </section>

      {/* My work */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="scroll-pt-20 pb-24"
      >
        <div className="flex items-baseline justify-between border-t pt-10">
          <h2
            id="work-heading"
            className="font-heading text-2xl font-light tracking-tight"
          >
            Selected work
          </h2>
          <p className="text-sm text-muted-foreground">
            2022 — 2025 {/* edit manually when you swap in real work */}
          </p>
        </div>

        <ul
          role="list"
          className="mt-10 grid list-none grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2"
        >
          {works.map((work, i) => (
            <li
              key={work.src}
              className={i === 0 ? "sm:col-span-2" : undefined}
            >
              <figure>
                <Image
                  src={work.src}
                  alt={work.alt}
                  width={work.width}
                  height={work.height}
                  quality={70}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  sizes={
                    i === 0
                      ? "(min-width: 640px) 960px, 94vw"
                      : "(min-width: 640px) 470px, 94vw"
                  }
                  className="h-auto w-full rounded-sm border object-cover transition-opacity duration-300 hover:opacity-90"
                />
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                  <span>
                    <span className="font-heading text-base italic">
                      {work.title}
                    </span>
                    <span className="ml-2 text-muted-foreground">
                      {work.place}
                    </span>
                  </span>
                  <span className="shrink-0 text-muted-foreground tabular-nums">
                    {work.year}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-pt-20 border-t py-20"
      >
        <h2
          id="contact-heading"
          className="font-heading text-2xl font-light tracking-tight"
        >
          Get in touch
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          Commissions, print requests, or a project you want to talk through —
          email is the fastest way to reach me.
        </p>
        <a
          href={mailto(`Commission enquiry — ${site.name} Photography`)}
          className="mt-8 inline-block font-heading text-2xl underline decoration-1 underline-offset-8 transition-colors hover:decoration-2 sm:text-3xl"
        >
          {site.email}
        </a>
      </section>
    </main>
  )
}
