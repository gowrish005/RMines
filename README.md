# RMines Services: corporate website

Single-page corporate site for **RMines Services Private Limited**, a talent acquisition, executive search and HR consulting firm in Bangalore.

**Stack:** Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion for React · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
npx tsc --noEmit
```

> Before launch, read **[CLIENT-CONFIRMATION.md](CLIENT-CONFIRMATION.md)**. It lists the figures, assets and contact details that still need the client's sign-off.

## Structure

```
app/
  layout.tsx            fonts (Manrope + Inter), metadata, JSON-LD, skip link
  page.tsx              the twelve sheets of the "drawing set", in story order
  globals.css           design tokens (@theme), type scale, drafting utilities (annot, ruler, hatch-*)
  sitemap.ts, robots.ts, icon.png, apple-icon.png, opengraph-image.jpg
components/
  layout/               Navbar (current sheet + progress), SheetIndex, Footer, Logo,
                        FloatingWhatsApp, Providers
  sections/             Hero (S-01), story/OriginSheet (S-02), story/PrinciplesSheet (S-03),
                        Services + services/Schematics (S-04), Industries, Approach,
                        WhyRMines, Leadership, CoreValues, GlobalPresence, Careers, Contact
  ui/                   Button, SheetStrip (sheet header), AnimatedCounter, FormField,
                        FormStatus, icons
lib/
  data/                 company.ts (contact, stats, leadership, presence…), services.ts,
                        industries.ts, values.ts, story.ts (narrative copy),
                        navigation.ts (the sheet list)  ← edit content here
  forms.ts              submission + validation helpers
public/images/          brand/ hero/ about/ services/ industries/ leadership/ team/
```

All copy and figures live in `lib/data/`. Components hold no business content.

### Statistics

`lib/data/company.ts → stats`: each stat has a `publish` flag. The client count is held back (`publish: false`) because the profile contradicts itself. Set it to `true` once the figure is confirmed.

## Design system

- **Colours** (Tailwind tokens): `green #159447`, `green-deep #087A3A`, `navy #102A46`, `navy-deep #091C33`, `offwhite #F7F9F7`, `mint #EAF5ED`, `gold #C9A45C`, plus `ink`, `muted`, `subtle` and `line` neutrals.
- **Type:** Manrope for display (weights 400–600, tight tracking), Inter for body. Fluid scale classes: `.display-xl`, `.display-lg`, `.display-md`.
- **Layout helpers:** `.container-x` (max 82rem, 20/32/48px gutters), `.section-y`, `.eyebrow`, `.input-field`.
- **Motion:** the hero uses CSS keyframes only, so it renders fully before JavaScript loads. Every other section uses Motion `whileInView` reveals that play once. There is no scroll-jacking. `MotionConfig reducedMotion="user"` and a `prefers-reduced-motion` CSS block turn animation off for users who ask.

## Form integration

Both forms post `multipart/form-data` to endpoints set through environment variables:

```bash
# .env.local
NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://formspree.io/f/xxxxxxx   # business enquiries
NEXT_PUBLIC_CAREERS_ENDPOINT=https://formspree.io/f/yyyyyyy   # resumes (file upload)
```

Any service that accepts multipart POST and returns 2xx will work: Formspree, Basin, Web3Forms (paid plan for attachments), or a custom route handler that emails or stores the data.

**With no endpoint set**, the UI never shows a success message. It tells the visitor their details were not sent and offers phone and WhatsApp, with the enquiry text pre-filled into the WhatsApp message.

Fields sent:

- Enquiry: `name, company, email, phone, service, message, _subject, form`
- Careers: `name, email, phone, experience, role, message, resume (PDF/DOC/DOCX ≤ 5 MB), _subject, form`

Both forms include a hidden honeypot field named `website`. If you build a custom backend, also add server-side validation, file-type sniffing, virus scanning and rate limiting, and store resumes privately.

## Images

Local JPGs served through `next/image` (AVIF/WebP, qualities `[75, 85]`). Leadership, team and logo images come from the client's company profile. All other photos are Unsplash placeholders. Replace any file at the same path to swap it.

`public/images/brand/world-dots.svg` is a generated dot-matrix map covering lon −25…165 and lat −40…72. `GlobalPresence.tsx` uses the same bounds to place its markers.
