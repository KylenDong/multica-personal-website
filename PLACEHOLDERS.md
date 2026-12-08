# Placeholder images — replace before launch

Every photo on the site is currently a generated abstract gradient, not real
work. Replace the files in `public/photos/` with your own images (keep the same
file names and roughly the same aspect ratios), and update captions in
`lib/works.ts`.

| File | Where it appears | What to put there |
| --- | --- | --- |
| `public/photos/portrait.jpg` | Home page, intro section (right side) | A portrait of yourself, or a self-portrait |
| `public/photos/work-1.jpg` | Work grid, first (wide) tile | Your strongest landscape — this is the lead image |
| `public/photos/work-2.jpg` … `work-9.jpg` | Work grid tiles 2–9 | The eight other frames you'd show first |

Captions (title / place / year) live in `lib/works.ts:6` — edit them alongside
the images. Contact email lives in `lib/site.ts:4`; change `hello@example.com`
there and it updates everywhere (header, footer, home, pricing, contact).

To regenerate the placeholders themselves (e.g. after changing sizes):
`python tools/gen-placeholders.py` (requires Pillow).
