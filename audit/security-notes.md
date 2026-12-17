# Security Notes — pranavfoundation.org (old WordPress site)

The client reported this site as hacked. Everything below was found while extracting
content for the rebuild. Treat this file as a heads-up for the client/host, not a
fix — no code, plugin or credential from the old site was run or reused anywhere in
this project.

## 1. Broken rewrite rules (`.htaccess` / permalinks)

Every "pretty" permalink URL (e.g. `/about-us/`, `/health/`, `/contact-us/`,
`/donations`, `/blog/`, every blog post URL) returns a raw Apache 404 — including
links that are clicked from the live homepage itself. Only the homepage (`/`) and
WordPress's own query-string URLs (`/?p=123`, `/?page_id=123`,
`/?rest_route=/wp/v2/...`) work. This means **the public site is effectively
unusable for visitors right now** beyond the homepage — menus, the Donate button,
Contact, FAQs, every blog post, every programme page all 404. This is consistent
with a corrupted or stripped `.htaccess` / mod_rewrite config, a common side effect
of a hack or a bad malware cleanup.

All content in this extract was retrieved via the WordPress REST API using the
`?rest_route=` query-string form, which bypasses the broken rewrite rules.

## 2. Injected / spam content in the WordPress database

**Rechecked — confirmed not theme or plugin defaults.** Three pages were re-audited
against the site's genuinely-used plugins (WooCommerce, GiveWP) to rule out a false
positive. Evidence:

- `property-submission-page` and `my-account-2` both render the shortcodes
  `[opalestate_submission]` and `[opalestate_myaccount]` — from the **"Opal Estate"**
  real-estate/classifieds plugin. A site-wide REST search for `opalestate` across all
  79 pages returns **only these two pages** — the plugin is not used anywhere else on
  the site, and a charity trust has no legitimate use for a property-listing plugin.
  Compare this with the plugins the site *does* legitimately use throughout —
  WooCommerce (`shop`, `cart`, `checkout`, `my-account` — the real one, id 1928) and
  GiveWP (`give-shortcodes`, `donor-dashboard`) — which appear across many pages and
  were created organically between 2020 and 2021, not in one batch.
- `user-dashboard-page` uses a custom template file (`user-management.php`) not part
  of any plugin shipped with the theme.
- All three share the **exact same creation and modification timestamp down to the
  second** (`2026-07-05T04:12:05`) — consistent with a scripted bulk-insert, not
  three pages written by hand.

This is a known compromise pattern: installing an unused plugin to generate spam/
phishing pages on a hacked site. **Not included** in the content extract.

The blog post `coronavirus-disease-2019` ("Coronavirus disease 2019", published
2026-10-08) is a near-verbatim copy of Wikipedia's COVID-19 article (opens with a
direct `en.wikipedia.org` link and copied citation markers like `[7][8][9]`).
**Rechecked:** its author account is user id 2273, username `arudikadis` — not the
real foundation author account (user id 4) that every genuine blog post uses. This
confirms the post was published under a separate, injected user account, not by
the foundation's own editor. **Not included** in the content extract.

Recommend the client have their host/security team do a full malware scan of the
WordPress install, the themes/plugins directory, the user accounts list (check for
`arudikadis` and any other unrecognized users), and the database before the old site
is decommissioned, independent of this rebuild.

## 3. Dozens of unused theme demo pages

The pages list contains ~29 pages named after mountain peaks (`home-yutmaru`,
`home-vantcone`, `home-manaslu`, `home-tronador`, `home-sankar`, etc.) plus two
alternate homepage drafts (`home_new`, `home-new`) and a lorem-ipsum nav mockup
(`n_home`). These are unused demo/starter pages bundled with the purchased theme,
not real site content. Left out of the extract; harmless but worth deleting
during cleanup.

**Correction:** `2023-2` (id 20452) was originally grouped with these as a
superseded draft. **It is not** — WordPress's own site settings
(`?rest_route=/` → `page_on_front`) confirm id 20452 **is the current live
homepage**, not a draft. Now fully extracted as `content/pages/2023-2.md` — see
QUESTIONS.md.

## 4. `wp-json` REST API is blocked at the web-server level for normal requests

`/wp-json/` and `/wp-json/wp/v2/...` paths return a generic 404 at the Apache level
(same symptom as the broken permalinks above), even though the REST API itself is
fully live and responds normally to `?rest_route=` query-string requests. `curl`
with a bare/default User-Agent was also rejected by what looks like a ModSecurity
rule on `/robots.txt` and `/sitemap_index.xml` ("Not Acceptable!" / mod_security
error page) — a real browser user agent was required to get through.

## 5. Impact counters have no retrievable real value

Several "impact" stat widgets (e.g. "Total Dialysis Centre", "Total Health Camp
Beneficiaries") render as JS-animated counters starting from `0` in the page HTML;
the real target numbers are stored in the page builder's (Elementor) widget
configuration, which isn't exposed through the public REST content. These numbers
could not be recovered from the site and need to come from the client directly —
see QUESTIONS.md.

## 6. Inconsistent contact details embedded in page footers

The Elementor template content for at least one page (`about-us-2`) contains
leftover **placeholder** footer contact info from the theme demo — `+91 99999
99999` and `pranav@gmail.com` — alongside the real contact details shown elsewhere
on the site (`info@pranavfoundation.org`, `secretary@pranavfoundation.org`,
`+91 8660845752` / `+91 9449746795`). Not used anywhere in the extracted content;
flagged so the new build doesn't accidentally pick up the placeholder values.

## 7. Full media-library audit surfaced pages missed by the original crawl

A follow-up pass fetched the complete `wp/v2/pages` and `wp/v2/posts` lists (79
pages, 37 posts total) and diffed them against what Phase 1 extracted. One real
blog post and several real pages existed outside the homepage/menu/footer crawl
paths and were missed the first time:

- `23099-2` ("Digital Classroom Project", published 2023-06-15) — a real post, now
  added to `content/posts/`.
- `our-team` (id 9100) — a **second, different** team roster from the one already
  extracted as `our-team-2` (which was flagged as unedited lorem-ipsum filler).
  `our-team-old1` (id 19158) is a **third** roster, with different names and titles
  again. All three disagree with each other — see QUESTIONS.md.
- `contact-us` (id 9110) — a real page distinct from `contact-us-2`, both now kept
  for the client to reconcile.
- `healthy-living`, `healthy-environment`, `providing-a-quality-education` (ids
  17316/17339/17328) — real donation-focused landing copy for Health/Environment/
  Education from early 2022, not linked from the current menu.

Also found: ~79 total pages include standard WooCommerce (`shop`, `cart`,
`checkout`, the real `my-account`), GiveWP (`donor-dashboard`, `give-shortcodes`),
and theme gallery-template pages (`gallery-grid/justified/masonry`) — these are
genuine plugin-default utility pages (unlike the Opal Estate pages in finding 2),
contain no foundation content, and were correctly left out of the extract. One
genuine homepage draft (`home-new`) and a lorem-ipsum nav mockup (`n_home`) were
also found and logged but not extracted as content. **`2023-2` (id 20452) is a
third exception: it is WordPress's configured `page_on_front` — the actual live
homepage — not a draft, and has now been fully extracted** as
`content/pages/2023-2.md`. See QUESTIONS.md.

## 8. Trust Deed PDF moved out of the public content tree

`private/documents/Pranav-Foundation-Trust-Deed.pdf` was moved out of
`public/media/documents/` into a new `private/documents/` folder, since a trust
deed is a legal document and not meant to be served on the public website.
`content/inventory.csv` was updated to point at the new location.

## 9. Full media-library download — exact reconciliation

Checking the complete media library (1,229 items) and downloading what wasn't
already captured went through two stages; every one of the 1,229 items is
accounted for, with every excluded item's URL and exact reason logged in
`audit/excluded-media.csv`:

**Stage 1 — filtering 1,229 items down to 654 candidates:**

| Excluded as | Count | Why |
|---|---|---|
| Not an image or video | 179 | SVG icons, PDFs, an audio file, a favicon, a zip — out of scope |
| Filename already existed on disk | 24 | A broad same-filename check |
| Attached to an unused theme-demo page | 325 | Same ~29 pages as finding 3 |
| Filename matches a demo/stock pattern | 47 | Slider backgrounds, `project-N`, `give-N`, `shutterstock_*`, `map*` |
| **Candidates** | **654** | Passed every filter |

**Stage 2 — downloading the 654 candidates:**

| Outcome | Count | Why |
|---|---|---|
| Already had this exact file from Phase 1 | 80 | The media library lists every attachment, including ones already captured when we extracted a page's rendered content — same destination path, so not re-saved |
| Collided with another candidate in this batch | 14 | Two different, generically-named media-library entries (e.g. `9.png`) uploaded to the same page resolved to the same destination filename; the second was skipped rather than silently overwriting the first |
| **Downloaded** | **560** | 0 fetch failures |

179 + 24 + 325 + 47 + 80 + 14 + 560 = 1,229.

The "14 collisions" are a real, if narrow, limitation: if two distinct images
attached to the same page both happened to be uploaded with the same generic
filename, only the first is in this extract. Given the generic names involved
(plain numbers), we could not tell from the filename alone which image was which
without fetching and comparing each one individually, which was out of scope for
this pass — flagged here rather than guessed at.

## What was NOT touched

No PHP, JavaScript, theme file, plugin, form handler or payment code from the old
site was downloaded, executed, or reused. Every file saved to `public/media/` was
checked against its real file signature (magic bytes), not just its extension or
URL, before being kept.
