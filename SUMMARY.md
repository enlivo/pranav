---
title: "Extraction Summary — Pranav Foundation"
date: 2026-12-14
scope: "Phase 1 (extract) + Phase 2 (research) only, per instructions. No design or build work was done. Updated after two follow-up passes: full media-library check, Trust Deed relocated, YouTube Shorts found, spam pages rechecked, media-library gaps closed, and the live homepage (previously miscategorized as a draft) fully extracted."
---

# Summary

## Pages found and extracted

- **29 real content pages** saved to `content/pages/` (22 from the original crawl +
  6 found during the media-library audit, since they aren't linked from the
  current menu + **the live homepage itself**, extracted in this pass): the
  **homepage** (`2023-2`, id 20452 — WordPress's own configured `page_on_front`;
  see below), About Us (two versions), History & Governance, **Our Team
  (three conflicting versions — see QUESTIONS.md)**, Advisory Board, Health,
  Dialysis Centres, Smart Shala (education), **Healthy Living, Healthy
  Environment, Providing a Quality Education** (early donation-landing copy),
  Environment, Preserving Our Culture & Heritage, Suraksha Plus, Disaster Relief,
  Goshala, Gallery, **Contact Us (two versions)**, FAQs, Become a Volunteer, Our
  Priorities (+ Details), Terms of Service, Refund Policy, Privacy Policy.
- **37 blog posts** saved to `content/posts/` (36 original + 1 found in the
  follow-up pass: "Digital Classroom Project") — covers 2021–2024 project/news
  updates.
- Left out intentionally: ~29 unused theme demo pages, standard WooCommerce/GiveWP/
  theme-gallery utility pages (confirmed genuine plugin defaults — `shop`, `cart`,
  `checkout`, the real `my-account`, `donor-dashboard`, `give-shortcodes`,
  `gallery-grid/justified/masonry`), 1 superseded homepage draft (`home-new`) and
  1 lorem-ipsum nav mockup, and the spam/injected pages described below. See
  `audit/security-notes.md`.

### The live homepage (`2023-2`, id 20452)

A previous pass had wrongly grouped this with the superseded drafts — it is
actually **the site's current live homepage**, confirmed via WordPress's own
`page_on_front` setting. Fully extracted in this pass: `content/pages/2023-2.md`.

- Sections: hero (Donate Now / Download brochure), 4 focus-area cards (Health,
  Education, Environment, Culture), a supported-school video callout, 6 latest
  blog posts, a testimonials strip, a "Die hard Volunteers / Ongoing Projects /
  Projects for 2024" stat row, a "We Are Local and Global" text block, an 80G
  donate callout, a Covid-relief stat block (6 counters), a Wayanad flood-relief
  stat block (6 counters), a Short Videos → YouTube link-out, contact details,
  and an "Our Supporters" logo strip.
- **Every impact counter on this page renders as a literal "0" in the page's
  own HTML** (all 3 in the top stat row, all 6 Covid-relief figures, all 6
  Wayanad-relief figures) — the real values live inside an Elementor widget
  config that WordPress's REST API doesn't expose, so none were recoverable.
  Same limitation as the other impact-stat pages already flagged in
  QUESTIONS.md.
- All of this page's proper media-library attachments (51 items: 4 focus-area
  photos, 2 hero sliders, 18 supporter logos, several story photos, the Wayanad
  video/photo, the school-support WhatsApp video) were already captured in the
  earlier media-library pass — now renamed from the misleading
  `general/homepage-draft-2023__*` prefix to `general/homepage__*`, with a
  correction note added to each of their 30 `inventory.csv` captions.
- The "Testimonials" (11 images) and "Our Supporters" (9 logos) sections on the
  live page itself display small Elementor-cropped thumbnails, not these full
  attachments — downloaded directly from the page's own thumbnail URLs since no
  higher-resolution original could be matched with confidence (too many other
  media-library items share the same generic numeric filenames). Saved as
  `public/media/about/homepage__testimonial-*.png` (11 files) and
  `public/media/logos/homepage__supporter-logo-*.png` (9 files). The 9
  supporter logos are unlabeled on the page — which organization each belongs
  to needs the client's input.

## Images, video and documents saved

- **969 files, 653 MB** in `public/media/`, sorted into
  `about/ culture/ disaster-relief/ documents/ education/ environment/ gallery/
  general/ health/ logos/ video/`, every one matched to its source page/post and
  caption in `content/inventory.csv` (970 rows — 969 public files + the 1 Trust
  Deed row pointing to `private/documents/`). **Fully reconciled**: every file on
  disk has exactly one inventory row and vice versa, zero zero-byte files. The
  latest 20 are the homepage's testimonial/supporter-logo thumbnails above.
- **574 new files** came from checking the complete WordPress media library
  (**1,229 items**, all 14 pages of `?rest_route=/wp/v2/media`) rather than only
  what the original page/post crawl referenced. Exact reconciliation of all
  1,229 items (every excluded item's URL and reason logged in
  `audit/excluded-media.csv`):
  - 179 — not an image or video (SVG icons, PDFs, an audio file, a favicon, a
    zip) — out of scope for this task
  - 24 — a file by that name already existed on disk; **rechecked by content
    hash, not just filename — all 24 are byte-identical to what we already had**,
    confirmed, nothing missed
  - 325 — attached to one of the ~29 unused theme-demo pages
  - 47 — filename matches a demo/stock pattern (slider backgrounds, "project-N",
    "give-N", `shutterstock_*`, `map*`)
  - **654 candidates** passed every filter and went to the downloader
  - 560 downloaded immediately; **94 were skipped and have now been resolved**:
    - 80 are the exact same file (identical destination path) already saved
      from Phase 1 — the media library lists every attachment, including ones
      already captured from the page's rendered content
    - **14 were two different media-library entries that collided onto the
      same destination filename** (generic names like `9.png` reused on the
      same page) — **now downloaded separately**, with the media ID appended
      to disambiguate (e.g. `our-team__9-19529.png`)
  - 560 + 14 = **574 files actually saved** from this media-library pass;
    179 + 24 + 325 + 47 + 80 + 574 = **1,229** ✓ (0 fetch failures throughout)
- Also backfilled: **5 files that existed on disk but had no `inventory.csv`
  row** (a gap from Phase 1, not from the media-library pass) — the brochure
  PDF, the homepage hero video, and 3 photos from the "Free Medical Camp" post.
  All 4 with a findable source were verified byte-identical by content hash
  before adding their row. **The homepage hero video's original source URL
  could not be recovered** — it doesn't match the live homepage's current
  embeds, the theme's demo slider videos, or any video in the full media
  library, by filename or file size. Kept (it's a verified genuine MP4), but
  flagged with unknown provenance — see QUESTIONS.md.
- Every file was downloaded at its original (non-thumbnail) resolution where the
  original existed, and verified against its real file signature, not just its
  extension — see "What was NOT touched" below.
- **4 videos**: the homepage hero (20.9 MB, provenance unconfirmed — see above)
  plus 3 more found in the media-library check — the school-support WhatsApp
  clip embedded on the live homepage (`general/homepage__WhatsApp-Video-2025-06-26-at-1.31.25-PM.mp4`
  — **confirmed saved and byte-identical to the live URL**, re-checked by
  content hash in this pass), a Digital Classroom WhatsApp clip, and a Wayanad
  flood-relief clip and companion photo (reclassified from a miscategorized
  "general" bucket into `disaster-relief/`, since WP had them attached to the
  live homepage rather than their actual subject).
- **2 public PDFs** (the brochure, 12 pages, image-based, 10.8 MB, now correctly
  in `content/inventory.csv`) — the Trust Deed PDF has been **moved to
  `private/documents/`** (not served publicly; it's a legal document, not
  website content).
- **40 supporter/partner logo files** (unchanged) and **7 advisory-board headshot
  photos**.
- **12 files could not be downloaded** — all broken `/beta/`-path links already
  dead on the old site itself. Logged in `audit/download-failures.log`. No fetch
  failures anywhere in the media-library pass or its cleanup.

## YouTube

- Channel: youtube.com/@pranavfoundation2242 — **380 subscribers, 33 videos**.
  **31 of the 33** now captured as links in `content/youtube-videos.md`: 28
  long-form videos (confirmed complete — same set under both Latest and Oldest
  sort) plus **3 Shorts** found on the channel's separate Shorts tab, which isn't
  counted in the Videos tab grid. The remaining 2 didn't surface under any sort
  order or tab tried as a signed-out viewer.

## Security findings

The old site is reported hacked, and we found concrete evidence consistent with
that: broken permalink routing (almost every "pretty" URL 404s, including the
site's own internal links), three spam pages, and one plagiarized blog post. **This
pass rechecked the three spam pages specifically** to rule out a false alarm against
the site's genuinely-used plugins — confirmed they run an otherwise-unused
real-estate plugin, share one batch-inserted timestamp, and the plagiarized post is
published under a separate, non-foundation user account. Full detail in
`audit/security-notes.md`. None of it was used, run, or carried into this extract.

## Research findings

Facebook (~1,000 followers) and Instagram (2,504 followers) are confirmed active
and current. A Benevity cause page exists but mirrors the site's own text rather
than adding new facts. We found **no independent news coverage** of the
foundation's specific projects despite multiple targeted searches — nearly
everything traceable online comes from the foundation's own channels. Full detail
in `audit/research.md`.

## What needs the client's input before anything is built

See `QUESTIONS.md` — now 14 items. On top of the original findings (legal/policy
pages are unedited e-commerce templates; several impact-stat counters have no
recoverable value; conflicting phone numbers; no 80G/12A/FCRA certificates found),
the follow-up pass surfaced a significant new one: **three different, conflicting
"Our Team" rosters** exist (two of them only discoverable through the full
media-library audit, not linked from the current site), plus a second Contact Us
page with a Goshala phone number not published anywhere else.

---

Stopping here per instructions. Waiting on your review of `QUESTIONS.md` before
any design or build work begins.
