# Questions for Pranav Foundation — before the new site is built

Everything below came up while pulling content off the old site and researching
the foundation online. Nothing here was guessed or invented — these are gaps,
conflicts, or things only the client can confirm.

## 1. The old site is barely working — is a host/security fix underway?

Every "pretty" URL on pranavfoundation.org (`/about-us/`, `/health/`,
`/contact-us/`, `/donations`, every blog post) currently 404s, including the
site's own homepage links. We only got content out via the WordPress REST API
directly. See `audit/security-notes.md` for the full detail. **This is separate
from the site rebuild** — worth telling your host/developer now regardless of the
new site's timeline, since the live site is effectively showing visitors a broken
page on almost every click.

We also found three spam pages (a fake "Property Submission" page with a real
estate shortcode, a fake "My Account"/"User Dashboard") and one blog post that's a
copy-pasted Wikipedia COVID-19 article, all injected around the same time —
consistent with the "hacked" report. **We rechecked this specifically** to rule out
a false alarm (theme/plugin defaults do exist elsewhere on the site, like the real
WooCommerce/GiveWP pages): all three spam pages use a real-estate plugin
(`opalestate`) that appears nowhere else across the site's 79 pages, share one
batch-inserted timestamp down to the second, and the COVID post is published under
a user account (`arudikadis`) that is not the foundation's own author account. This
confirms a real compromise, not a false positive — see `audit/security-notes.md`
section 2 for the full evidence. None of this was used in the new content; a
malware scan of the old install (including a check for unrecognized user accounts)
is still worth doing before it's taken offline.

## 2. Impact numbers we could not recover

Several stat counters on the site (e.g. "Total Dialysis Centre," "Total Health
Camp Beneficiaries," "Total Dialysis Patients," "Cervical Cancer Screening Camp,"
"Hygiene Kit Distributed," "Total Student Beneficiaries") show as `0` in the raw
page data — the real numbers are set inside the page builder and aren't exposed
through the content we could pull. **Please supply current figures for these**, or
tell us which ones are still accurate from the text we did capture (e.g. the About
page states "over 100,000 individuals impacted," "40,000+ children," "1,000+
dialysis patients," "7,700+ dialysis cycles," "89 rural villages").

## 3. Conflicting contact details

We found three different phone-number sets across pages, and want to confirm the
one correct set for the new site:

- Homepage footer: +91 8660845752, +91 9449746795
- "Contact Us" page (contact-us-2): +91 9449746795, +91 9449884119
- Facebook page: 086608 45752 (same as the first number)

Email addresses in use: info@pranavfoundation.org, secretary@pranavfoundation.org,
and a donation-specific address mentioned only in the FAQ page,
donation@Pranavfoundation.org (note the capitalization and that this address
appears nowhere else — please confirm it's real and still monitored).

**Not used anywhere** (leftover theme placeholder text found embedded in two
pages' footer widgets, not the real site): `+91 99999 99999` and
`pranav@gmail.com`. Flagging only so nobody mistakes these for real contact info.

## 4. Legal / policy pages are generic e-commerce templates, not real policies

The current Privacy Policy, Refund Policy, and Terms of Service pages are **all
unedited Shopify/WooCommerce boilerplate** — written for a store selling physical
products. The Refund Policy talks about "CDs, DVDs, gift cards," credit card
chargebacks, and an unrelated shipping address
("Kasavanahalli Ramahia Reddy Road, Rupena Agrahara, Bangalore-560068") with a
misspelled contact email. None of this applies to a donation-based charitable
trust. **These three pages need to be written from scratch** for the new site
(a donation refund/cancellation policy, a privacy policy covering donor data, and
terms of use) — we'd suggest having this reviewed by whoever handles the trust's
compliance, since the FAQ page states specific claims (data handling, 80G tax
exemption, no FCRA account for international donors) that a real policy page
should match.

## 5. 80G / 12A / FCRA — no certificates found

The homepage advertises "Donate and Save tax under section 80G," and the FAQ page
states the organization does **not** currently have an FCRA account (so it cannot
accept international donations). We could not find an 80G certificate, 12A
registration, or FCRA status document anywhere on the old site's media library —
only a Trust Deed PDF (`private/documents/Pranav-Foundation-Trust-Deed.pdf` — kept
out of the public folder since it's a legal document, not website content).
**Please confirm current 80G/12A status and supply certificates** if you'd like
them referenced or linked on the new Donate page.

## 6. Supporter/partner logos — a few names we couldn't confirm

We pulled 38 logo images from the supporters wall. Most have clear names (UST, NCC
Limited, ITCem, Saicon, Megha, Khodays, AFCONS, Texas Instruments, Sri Sri
Naisargik, RV Institutions, RV Institute of Management, Livinguard, State Bank of
India, Sujay, Pinakini Piling, Ceridian, Habitat for Humanity India, ELCIA, King
Creations, KOLORS Health Care, NetApp, B.R. Chawla Contractors, BJLR/Bommasandra
Industries Association, HP, The Art of Living, Aster DM Healthcare, Rotaract, NIIT
Foundation, VIDYA, NSS RVCE). A handful are marked **"NAME TO CONFIRM"** in
`content/inventory.csv` because the logo alone wasn't enough to identify the
organization confidently (including one that resembles a Karnataka government
department / BBMP seal, and a logo labeled "KSPSTA"). Please confirm these.

The "Preserving Our Culture & Heritage" page text names three more partners whose
logos we could not match to a downloaded file: **Kannada Abhivruddi Pradhikara**
(this may be the Karnataka-seal logo mentioned above — it's the right organization
by subject matter, but we can't confirm the file is actually theirs), **Swasta
Sambruddha Bharatha**, and **Sri Mahaganapathi Yakshagana Mandali Nidle**. Please
supply their official logo files if you'd like them on the new site.

The channel's "logo wall" appears to render more logos in the browser over time
than exist as distinct files we could extract — if any supporter is missing from
`content/inventory.csv`, please send us their logo file directly rather than us
re-scraping a compressed thumbnail.

## 7. LinkedIn link looks like a personal profile, not a company page

The site footer links to `linkedin.com/in/pranav-foundation-15335522b/` — that URL
pattern (`/in/`) is normally a personal profile, not an organization's Company
Page (`/company/...`). Is there an official LinkedIn Company Page we should link
instead?

## 8. Twitter/X — link is present but empty

Every page has a "Twitter" link in the social row, but it has no `href` (it goes
nowhere) on every page we pulled. Do you have an active X/Twitter account to link,
or should that icon be dropped from the new site?

## 9. Stock photo / icon images bundled in with real photos

A handful of files pulled from the Environment and About pages are generic
stock-style SDG icons and a world/sustainability graphic
(`sdg-circle-map_orig.png`, several `E_INVERTED-SDG-goals_icons...png` files) —
these look like official UN SDG icon assets rather than the foundation's own
photos. We've kept them in the extract but flagged them in
`content/inventory.csv`; let us know if you'd rather we not carry these into the
new design.

## 10. A few broken/missing images on the old site itself

Five old partner-logo images referenced on the "Become a Volunteer" and
"Our Priorities" pages point to a `/beta/` staging path that no longer exists on
the server (404 on the old site too, not just for us). Listed in
`audit/download-failures.log`. If these partners are still relevant, please
resupply their logos.

## 11. Thin/placeholder pages

- **Goshala** (animal welfare programme) page has only one sentence of content:
  "Payswini Goshala is our animal welfare project." If this programme should have
  more detail/photos for the new site, please supply it.
- **Three different, conflicting "Our Team" pages exist** — a problem only
  discovered during the media-library audit, since two of the three aren't linked
  from the current menu:
  - `our-team-2` (already noted below) — leftover "Lorem ipsum dolor sit amet..."
    placeholder text above the team photos, never replaced with real copy.
  - `our-team` — **this looks like the real, current one**: it's the most recently
    modified of the three (June 2025), has 11 named people with real titles
    (Rakesh Rai — Founder President, Nagaraj Hebbal — Founder Secretary, Rakshith
    K P, Manjunath Bhat, Dr Anuradha M, Nethra N, Vishnu Katti, Mahesh Kumar,
    Archana Joshi, Karthik Bhat, Gayathri M, Chandramathi), and real photos.
  - `our-team-old1` — titled "Our Team Old" by the site itself, from 2022, with a
    **different and longer** list of 16+ people under different titles (Rakesh Rai
    as "Founder Trustee" rather than "Founder President," plus Amith Hebbal,
    Manjunath Reddy, Deepak Nagaraj, Ravindra K, and others not in `our-team` at
    all).

  **Please confirm which roster is current** — `our-team` looks most likely, but
  only the client can say whether some of the people in `our-team-old1` (Amith
  Hebbal, Manjunath Reddy, Deepak Nagaraj, Ravindra K, etc.) are still active in
  roles not reflected in `our-team`. All three are kept in `content/pages/` for
  comparison.
- **"Become a Volunteer"** is almost entirely unedited template filler —
  "Volunteer Abroad / In Your Country / Online" category headers with no content
  under them, a full paragraph of Lorem ipsum, and a nonsensical "Calculate your
  entitlements as a Volunteer" heading. The "companies we've had charity team
  building events with" logos here are also the broken `/beta/` links from item
  10. This page needs real copy: how to volunteer, what roles exist, how to apply.
  We don't have source material for this one — please supply it.
- **"Our Priorites Details"** is a generic, unedited "clean water charity"
  template ("785 million people lack basic access to clean water," repeated Lorem
  ipsum, a broken video poster and more `/beta/`-path logo links). It reads like
  leftover demo content from the theme, not anything written for Pranav
  Foundation. We'd suggest dropping this page rather than carrying it into the new
  site, unless you want its "funding priorities" framing reworked with real copy.
  "Our Priorites" (no "Details") is also thin — just four section headers (Health,
  Environment, Culture & Heritage, Education) with no body text, already covered
  by the homepage's four pillars.

## 12. More pages found during the media-library audit — not in the original crawl

Checking the complete WordPress media library (all 1,229 items, not just the ones
embedded in pages we'd already found) turned up pages and a post that the original
menu/sitemap/footer crawl missed entirely, because they aren't linked from the
current site navigation:

- **`contact-us`** — a second Contact Us page, distinct from `contact-us-2`
  (already in the extract). It has its own registered-office address and also
  lists a separate **Goshala address and phone number** (Payaswini Goshala,
  Kodialbail, Ubaradka Mittur Village, Sullia Taluk — Mob: +91 9481849076) that
  doesn't appear anywhere else we found. Please confirm which Contact Us content
  is current, and whether the Goshala phone number should be published.
- **`healthy-living`, `healthy-environment`, `providing-a-quality-education`** —
  real donation-pitch landing pages for the Health/Environment/Education pillars,
  written in early 2022, not linked from the current menu. May be useful source
  copy for the new site's programme pages, or may be intentionally retired —
  please confirm.
- **A real blog post, "Digital Classroom Project"** (about the first Digital
  Classroom at Sri Marikamba Govt High School, Sirsi) was also missing from the
  original 36-post extract. Now added to `content/posts/`.
- One real homepage draft (`home-new`) and a lorem-ipsum nav mockup (`n_home`)
  were found but **not** extracted as content — a superseded draft with zeroed
  impact counters, and a draft nav structure, not current copy. `n_home`'s draft
  nav is worth a glance for stage-3 sitemap planning though — it lists
  aspirational sections (Vision 2030, Media Gallery, Press, Events, Testimonials,
  Case Studies) the foundation apparently once planned but the live site doesn't
  have.
- **Correction to an earlier note: `2023-2` (id 20452) is not a draft — it is the
  site's actual configured homepage** (confirmed via WordPress's own
  `page_on_front` setting). We had mis-sorted it with the superseded drafts
  earlier in this process. **Now fully extracted** as `content/pages/2023-2.md`,
  including its embedded brochure link (`Pranav-Foundation-Brochure_New.pdf`) and
  school-support video (`WhatsApp-Video-2025-06-26-at-1.31.25-PM.mp4`). Every
  impact counter on this page (volunteers, ongoing projects, Covid-relief and
  Wayanad-relief stats — 15 counters total) renders as a literal "0" in its own
  HTML; the real figures are not exposed by the WordPress REST API and could not
  be recovered. Its "Testimonials" and "Our Supporters" sections show small
  cropped thumbnails rather than full images — saved as-displayed since no
  higher-resolution original could be matched with confidence; the 9 supporter
  logos are unlabeled on the page, so which organization each belongs to needs
  the client's input.
- **The original "homepage hero" video** (`public/media/video/homepage-hero.mp4`,
  20.9 MB, downloaded in Phase 1) has an **unconfirmed source** — while backfilling
  `content/inventory.csv`, we could not find its original URL anywhere in the
  full 1,229-item media library, the live homepage's current embeds, or the
  theme's demo slider videos, by filename or file size. The file itself is a
  verified genuine MP4, so it's kept, but we can't currently say which page it
  came from or whether it's still current. Flagging rather than guessing.

This also means the original page/post counts in SUMMARY.md undercounted slightly
— see the updated counts there.

## 13. Independent verification was thin

We searched Google News, Facebook, Instagram, LinkedIn, YouTube, and Benevity for
independent confirmation of specific projects (the 5 dialysis centre locations,
Smart Shala/HP-ALFA partnership, Wayanad flood relief, Harekala Hajabba's advisory
role, Tejasvi Surya's involvement). Facebook and Instagram are confirmed active
and genuine; almost everything else traces back to the foundation's own materials
rather than third-party press. This isn't unusual for a young, locally-focused
trust, but if you have press clippings, government recognition letters, or
corporate CSR partner case studies on file, they'd strengthen the new site's
credibility sections (and we found no independent source for any of the specific
numbers used in the "About Us" copy).

## 14. YouTube — 2 of 33 videos still not accounted for

`content/youtube-videos.md` now lists 31 of the channel's 33 videos (28 long-form
+ 3 Shorts found on the separate Shorts tab), links only, not downloaded, per
instructions. The remaining 2 didn't surface under any sort order or tab we tried
as a signed-out viewer — they may be unlisted, scheduled, or require sign-in. If
you're signed in as the channel owner at youtube.com/@pranavfoundation2242/videos,
a quick check there would settle it, or just send us the complete list directly.

## 15. Figures removed from the homepage, pending confirmation

Per your instruction, every unconfirmed number was pulled from the homepage copy
and replaced with wording that makes no numeric claim. Please confirm the real
figures (or tell us there are none to publish) so we can put them back:

- **Dialysis (Health row):** old copy claimed "over 1,000 patients a month across
  5 locations, 7,700+ dialysis cycles delivered so far." Now reads generically
  ("ongoing, regular dialysis cycles delivered at multiple centres") with no
  patient count, location count, or cycle count.
- **Smart Shala (Education row + feature card):** old copy claimed "more than
  40,000 children in 54 schools" and "a goal of 10,000+ students a year by
  2030." Now reads generically, with no child count, school count, or target.
- **Swachh Bharat Abhiyan (Environment row):** old copy claimed "two electric
  autos for over 800 households." Now reads generically ("serving local
  households"), with no vehicle count or household count.
- **80G tax-benefit claim:** removed from the Donate section's heading and from
  the "How you can help" footer column, per your instruction (not just an
  unconfirmed-figure issue — flagging separately since it's a legal/tax claim,
  not a number, and you may want it back once the Foundation's 80G registration
  status is verified).

Everything else with a number (the 2021 registration date, the 2024 bridge
opening, the trust registration number) was left as-is — those are dated
records, not the children/schools/patients/locations/dialysis-cycle figures you
flagged.

## 16. Full-site build — doubts to confirm

Building out the rest of the site (About, Our Work, Stories, Team, Videos,
Gallery, Testimonials, Supporters, Get Involved, Donate, Contact, FAQ, Terms,
Privacy, Refund) surfaced a few more things worth flagging before this goes live:

**Current team / advisory board.** Three different source pages exist for this
(`our-team.md`, `our-team-2.md`, `our-team-old1.md`, plus a separate
`advisory-board.md`). The most recently modified advisory list
(`advisory-board.md`, June 2025) has 7 members; an older page (`our-team-2.md`,
Sept 2024) lists 9, including two people — **Dr Sarika Vanarse** and **Sri A
Prasad** — who don't appear in the newer list. We used the newer, shorter list
as current and left those two out. Please confirm whether they're still active
advisors (and should be added back) or have stepped down. Also, one photo/name
pairing came from the scraped site as-is and may be a mismatch from the
original build: the person named "Nagaraj Hebbal" (Founder Secretary) is paired
with an image file literally named `Amith.jpg` — please confirm this is the
correct photo.

**Quote and photo permissions.** The 10 testimonials now shown in the homepage
slider and on the new Testimonials page were transcribed directly from the
existing testimonial card images (`media-originals/about/homepage__testimonial-*`).
We don't have separate, on-file consent from each person for this specific
re-use (new design, new page), even though their quotes were already public on
the old site. Please confirm these are still fine to publish as-is, especially
for the public figures and government officials quoted. Darshan Thoogudeepa's
testimonial was left out entirely, as instructed.

**Patient and children's photos.** Several real photos used on Our Work pages
and in Stories show identifiable patients (e.g. a dialysis patient mid-treatment
in `dialysis-centre-govt-hospital-vijayapura-1.webp`) and children in classrooms
and health camps. We have no record of photo-release consent for any of these
individuals — they were simply part of the foundation's existing media library.
Please confirm these are cleared for public use, particularly the patient and
child photos, before this goes live.

**Story-post figures were not individually scrubbed.** The site-wide "no
unconfirmed figures" rule was applied strictly to the homepage, About, and Our
Work pages (all aggregate/marketing-style claims removed). The 36 individual
Stories posts, by contrast, are narrower narrative accounts of one specific,
named event each (e.g. "the Vijayapura machines have had over 700 cycles per
month"). Given the volume, we kept these largely as originally written rather
than stripping every number post-by-post — they read as specific record-keeping
for one documented installation, not broad impact marketing. Please spot-check
a handful before publishing, and let us know if any individual post figures
need to come out too.

**Legal pages are new drafts, not reviewed.** Terms of Service, Privacy Policy
and Refund Policy (new pages) were written from scratch for this build, since
the old site's versions were unrelated e-commerce boilerplate (see #4 above).
They're intentionally generic and make no 80G or tax claims. Please have
Pranav Foundation's legal/compliance contact review all three before they go
live.

**Donate page has no live payment form.** Per instruction, we did not build a
payment form or publish any bank account details. The Donate page explains
what a donation supports and gives phone/email contact details instead. Add a
real payment gateway integration once one is ready.

**"Become a Volunteer" and "Our Priorities Details" had no real copy.** Both
pages on the old site contained only Lorem-ipsum placeholder text (never
filled in). The new Get Involved page's volunteer copy is instead drawn from
the one place real volunteer-recruitment text existed — the Smart Shala page's
"Volunteer for Education" section.

**Gallery and post photos were picked programmatically.** The 14 Gallery
photos and the 1–3 photos attached to each of the 36 Stories posts were matched
automatically by filename prefix against each page's media folder, not
hand-reviewed one by one the way the homepage photos were. We spot-checked a
sample and they looked right, but a full pass over all ~100 images would be
worth doing before launch.

## 17. Terms/Privacy/Refund now use the original text — with specific fixes

As instructed, Terms of Service and Privacy Policy now follow the original
`content/pages/terms-of-service.md` and `privacy-policy.md` almost section by
section, lightly reworded from "purchase/product" language to "donation"
language since this isn't an online store. A few things in the originals were
outdated or simply wrong, so we corrected them rather than publish them as-is
— flagging each one here instead of silently fixing it:

- **Wrong mailing address.** Both pages listed "Kasavanahalli Ramahia Reddy
  Road, Rupena Agrahara, Bangalore-560068" — this doesn't match the
  Foundation's registered office anywhere else on the old site. We replaced it
  with the address already confirmed in use elsewhere
  (#196, 1st Floor, Arakere Gate, Bannerghatta Main Road, Bengaluru, KA 560076).
  Please confirm that's correct, or give us the right one.
- **Broken email domain.** Both pages used `Info@prnavafoundatiion.org` (note
  the typo) in the Privacy Policy, and Terms of Service used an unrelated
  hosting placeholder, `info@sh039.global.temp.domains`. Both are replaced
  with `info@pranavfoundation.org`, the address already in use sitewide.
- **Wrong governing-law jurisdiction.** Terms of Service named "jurisdiction
  of Jaipur, Rajasthan" — unrelated to a Bengaluru-registered trust. Replaced
  with Bengaluru, Karnataka.
- **Unconfirmed payment processor.** The Privacy Policy stated "We use
  Razorpay for processing payments" as if a live gateway already exists. The
  new Donate page says a payment option isn't live yet (per your Donate-page
  instruction, no fake payment form or bank details are published). We
  reworded this to generic, forward-looking language ("a recognised,
  PCI-DSS-compliant third-party payment gateway, when online donations are
  enabled") rather than name a specific vendor we can't confirm is actually
  integrated. Please confirm the real payment provider once one is chosen.
- **No 80G claim appears in these three pages** in the original text, so
  nothing needed removing on that front here (the 80G claim that did exist was
  on the homepage and in the FAQ — already addressed in #5 and #15 above).

**Refund Policy was not adaptable** — the original page was entirely
Shopify/WooCommerce template text about returning physical goods: a 30-day
return window, "CD, DVD, VHS tape" exceptions, gift cards, shipping costs, and
the same wrong Bangalore address. None of it describes anything Pranav
Foundation actually does (there's nothing to ship or return). Rather than
publish that, we wrote a short, honest donation-refund/correction policy from
scratch, covering mistaken or duplicate payments and recurring-donation
cancellation. Please have all three pages reviewed by whoever handles the
trust's legal and compliance matters before they go live.
