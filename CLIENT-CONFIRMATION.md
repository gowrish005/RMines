# RMines website: items for client confirmation

Everything below is either inconsistent in the company profile PDF or not in it at all.
All values live in `lib/data/*.ts`, so each fix is a one-line change.

## 1. Figures that conflict in the profile

| Item | What the profile says | Current website behaviour | File |
|---|---|---|---|
| Clients served | Text layer says **40+**; artwork (About page) says **80+** | **Hidden** (`publish: false`) | `lib/data/company.ts` → `stats` |
| Team size | Cover: **10+ Team Size**; About page: **15+ Talent Acquisition Specialists** | Shows **15+ specialists** (per brief) | `stats` |
| "15+ Years of Experience" (cover) | Company was established in 2016, so this can only mean leadership experience | Not shown as a company stat. Used only in the co-founder bio, as the profile states it | `stats`, `leadership` |
| Logo tagline | "Delivering Rich Resources" on most pages; "Partnering Rich Resources" on the Core Values page | Uses "Delivering Rich Resources" | `company.logoTagline` |

Please also confirm **3,000+ candidates placed** and **1,15,000+ in-house database**. Each appears only once in the profile (on the cover).

## 2. Contact and conversion

- **WhatsApp:** is +91 99452 59466 active on WhatsApp? WhatsApp buttons appear in the nav menu, contact panel, footer and a floating button. To turn them all off, set `company.whatsapp.enabled = false`.
- **Email address:** none is published in the profile, so none is shown. Add it to `company.email` when you have one.
- **LinkedIn / social URLs:** none are verified. Social links render only when `company.social.linkedin` is set.
- **"Respond within 24 hours":** comes from the profile's closing page. It is shown in the contact panel. Turn it off with `company.responseCommitment.enabled = false`.
- **Website:** the profile footer shows `www.reallygreatsite.com` (template leftover). The site uses `www.rmines.com`.

## 3. Global presence

- The profile lists *PAN India | Dubai | Kuwait | Japan*. The site describes these as markets with "business presence". It does **not** claim physical offices.
- For Japan the map marker sits at the country centre, not a city. Tell us if there is a specific city or office address.

## 4. Brand and photography

- **Logo:** the only logo available is a raster copy taken from the PDF artwork, processed into `public/images/brand/rmines-logo.png`. Please supply the **vector master (SVG/AI/EPS)** for a sharp logo on every screen.
- **Founder photo (Ramya Rajesh):** cropped from the profile page. The profile's green artwork shows at the top edge. Please send the original high-resolution portrait.
- **Co-founder photo (Rajesh Ramanna):** cropped from the profile. It is a low-resolution event photo with a car in the background. A professional portrait is strongly recommended.
- **Team photos** (About section): taken from the profile's "Our Team" page at low resolution (1024px wide). Please send the originals if you have them.
- **Stock photography** (hero, services, industries, architecture) is licensed from Unsplash (free commercial use). It is placeholder art direction and can be swapped for RMines' own photos at the same paths in `public/images/`.

## 5. Copy drafted for the website (please review)

- **Industry descriptions** (`lib/data/industries.ts`): one line per industry, written from the profile's functional-expertise list.
- **"Why RMines" points** (`company.whyRMines`): built from the brief's list, with one supporting sentence each.
- **Leadership focus tags** (`company.leadership[].focus`): short tags drawn from each bio.
- **Core value statements** are the profile's own wording, lightly copy-edited (e.g. "committment" → "commitments").
- **Vision statement** (it mentions Sanatan Dharma) is stored in config but **not displayed**. Only the mission is shown. Tell us if you want the vision on the site.

## 6. Forms (backend needed)

No backend exists yet. Until you configure an endpoint, both forms validate input, then tell the visitor that **nothing was sent** and offer call and WhatsApp instead. See README → *Form integration*.
