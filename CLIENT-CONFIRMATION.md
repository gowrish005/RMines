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

## 6. The storytelling site ("drawing set")

The whole site is now one drawing set of twelve sheets (cover, site plan, section, details, key plan and so on), drawn in the visual language of the construction and infrastructure work RMines recruits for. Narrative copy lives in `lib/data/story.ts` and the sheet list in `lib/data/navigation.ts`. Everything uses confirmed facts and copy already approved for the site. Please confirm:

- **Approach vs "Attract, Engage, Develop & Inspire" (conflict).** The site's published four-stage approach is **Understand, Identify, Evaluate, Connect**, each with its own description. "Attract, Engage, Develop & Inspire" appears only in the Core Values introduction, as the aim of the values. S-06 shows the published four stages. Tell us if the approach should be Attract/Engage/Develop/Inspire instead, and send a description for each stage. We have not written any.
- **City name.** The whole site now uses one setting, `company.city` ("Bangalore", as in the profile). The earlier Roots section said "Bengaluru". Change that one value to switch everywhere.
- **Cover (S-01).** The cover keeps the approved headline and introduction, and adds two short routes: "For employers", which lists the six services, and "For candidates", which uses the existing careers line. The figures row shows the published stats.
- **Title block (S-02).** Lists the legal name, 2016, Bangalore, both founders with their roles, "Scale: NTS" (not to scale) and the tagline.
- **Contour plan.** The contours are generated, illustrative line art, labelled "Illustrative contours · not to scale". They are not a survey. Only the coordinates (12.97° N, 77.59° E) are real.
- **Team photos.** S-01 shows `rmines-team-1.jpg` inside the logo's lens. S-08 shows `rmines-team-2.jpg` and `rmines-team-3.jpg`. No date or event is claimed.
- **Four principles (S-03).** Integrity, Excellence, Purpose and Seva are taken from the vision's wording. Confirm these are the principles you want named.
- **Principle → practice pairings.** Each layer is paired with an existing core value, approach step or mission line (e.g. Seva → "We listen. We care deeply."). The lines are yours; the pairings are ours. Please review.
- **Service schematics (S-04).** Each service has a small line diagram drawn only from its own published highlights (e.g. short, medium and long-term for Contract Staffing). They add no new claims.
- **Why RMines as clauses (S-07).** The seven points are numbered 7.1 to 7.7 as a specification. The wording is unchanged.
- **Vision statement.** S-09 can show the full vision (which names Sanatan Dharma). It is **off** until you approve it: `foundations.vision.publish`.
- **Sanskrit gloss.** S-09 can add "Avatāra is often translated as 'descent'." (ava- "down" + tṛ "to cross"; cited on Wikipedia "Avatar" to Sheth 2002, p. 98). It is **off** until you approve it: `foundations.gloss.publish`.
- **Core values as the Dashavatara (S-09).** The section is presented in a temple-maroon palette. Each value has a yantra-style medallion: a square enclosure with four gates, a lotus ring, and the avatar's traditional emblem at the centre:
  - Matsya: the fish
  - Kurma: the tortoise
  - Varaha: the earth raised on the tusk
  - Narasimha: the pillar
  - Vamana: the three strides
  - Parashurama: the axe
  - Rama: the bow
  - Krishna: the flute
  - Buddha: the Bodhi leaf
  - Kalki: the sword

  There are no figures of deities. The selected value shows the avatar's name in Devanagari and in IAST transliteration (e.g. वराह, Varāha), a Devanagari numeral, and a one-line emblem caption.
  - **Spellings and emblems to confirm:** these use standard forms. Narasimha is given as नरसिंह / Narasiṃha, matching the site's "Narasimha"; the alternative form is नृसिंह / Nṛsiṃha. Please have someone you trust check them before launch. The data is in `lib/data/dashavatara.ts`.
- **Hatching.** The drafting hatches (bedding, cross, diagonal, stipple) are a drawing convention and carry no stated meaning.
- **Kannada and Sanskrit script.** None is shown. Proposed for later, once a native speaker verifies spelling and usage: ಬೆಂಗಳೂರು (Bengaluru), सेवा (sevā, "service").
- **Karnataka cultural elements.** None are claimed. If RMines identifies with particular traditions, festivals or art forms, tell us and we can add them.
- **Artwork.** All drawings are original placeholder line art in a survey-drawing style. They are not commissioned work and not a traditional art form, and can be replaced by commissioned illustration in the same system.
- **Unused photography.** The redesign no longer uses `public/hero.png`, the service photos, `about-architecture.jpg`, `why-architecture.jpg`, `contact-towers.jpg` or the `hero-*.jpg` files. They are left in place. Delete them or supply replacements as you prefer.

## 7. Forms (backend needed)

No backend exists yet. Until you configure an endpoint, both forms validate input, then tell the visitor that **nothing was sent** and offer call and WhatsApp instead. See README → *Form integration*.
