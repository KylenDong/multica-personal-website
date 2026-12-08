# Placeholder images — replace before launch

Every photo on the site is currently a generated abstract gradient, not real
work. Replace the files in `public/photos/` with your own images (keep the same
file names and roughly the same aspect ratios), then update the captions.

| File | Where it appears | What to put there |
| --- | --- | --- |
| `public/photos/portrait.jpg` | Home page, intro section (right side; hidden below 768px) | A portrait of yourself, or a self-portrait |
| `public/photos/work-1.jpg` | Work grid, first (wide) tile | Your strongest landscape — this is the lead image |
| `public/photos/work-2.jpg` … `work-9.jpg` | Work grid tiles 2–9 | The eight other frames you'd show first |

## Where the text lives

- **Captions** — the `works` export in `lib/works.ts`: title / place / year for
  each tile. These are **invented examples**, not derived from any EXIF (the
  placeholder JPEGs carry no metadata). When real photos land, prefer deriving
  year/place from the file's EXIF over hand-typing.
- **`alt` text** — also in `works` in `lib/works.ts`. It currently says
  "Placeholder photo — …"; rewrite every one for the real image (describe the
  picture, not the filename).
- **Email / name** — the `site` export in `lib/site.ts`; change the `email`
  field there and it updates everywhere (header, footer, home, pricing,
  contact — all surfaces read it through `lib/mailto.ts`).
- **Year range under "Selected work"** — hardcoded in `app/page.tsx` ("2022 —
  2025"); it is NOT computed from `works`, so edit it manually to match your
  real set.

To regenerate the placeholders themselves (e.g. after changing sizes):
`python tools/gen-placeholders.py` (requires Pillow).
