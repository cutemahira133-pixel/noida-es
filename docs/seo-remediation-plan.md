# SEO remediation & measurement plan

Updated 2026-12-03. This file is an operational checklist; it does not claim that third-party listings, backlinks, or rank tracking have been created.

## Search Console / rank tracking

Create these in the connected rank-tracking account (the repository cannot configure SignalSumo without account access). Keep the existing `call girl noida` keyword and add two relevant, non-brand terms if slots allow:

- `escorts in noida`
- `call girls in sector 18 noida`

Set location to Noida, India; device to mobile; language to English. Record weekly position, estimated search volume/KD, landing URL, and date in the tool. Validate impressions/clicks and query-to-landing-page mapping in Google Search Console monthly. Do not interpret a missing volume/position as zero demand; it means the provider has no measurement yet.

## Backlinks and citations

The project has no verified scheduled backlink inventory. Do not publish fabricated DA figures, paid-link promises, or bulk directory submissions. First export the referring-domain/backlink report from Search Console and the audit provider; review each referring domain and target URL manually. For clearly manipulative links, use Google's disavow process only after documentation and a removal request where appropriate. Do not disavow merely because an automated tool reports a high spam score.

Build authority through legitimate, editorially earned citations: accurate business profile data on platforms that accept the business category, relevant local/community partnerships, original safety/consumer-information resources, and genuine press/editorial mentions. Record URL, date, owner, link type, and verification status in a maintained register. `public/directory_citations.json` contains draft copy only; it is not evidence of a live listing.

## Editorial quality gate

The scheduled blog queue must not be bulk-published merely to increase URL count. Keep its existing scheduled release dates. Before each release, an editor should verify factual accuracy, add first-hand/local evidence, answer a distinct user question, cite authoritative sources where appropriate, remove repetitive claims, and ensure the page has a clear author/reviewer and update date. Target at least 600 useful words when the topic warrants it; word count alone is not a quality signal. Consolidate overlapping pages and redirect only after checking inbound links and the sitemap.

Run `npm run audit:content` to identify short posts, unusually long slugs, and title duplication in the source queue. Findings are editorial review candidates, not automatic publish/redirect instructions.

## Technical verification

After every deploy, check representative home, blog, locality, category, and profile URLs for canonical URL, one title/description, valid JSON-LD and matching visible review evidence. Run Lighthouse/PageSpeed on mobile and track INP/LCP/CLS from field data (CrUX/Search Console) over a rolling 28-day period. Analytics is intentionally delayed until browser idle or user interaction; validate that consent/privacy requirements and analytics reporting remain correct for the applicable jurisdiction.
