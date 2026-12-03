# SUDigger: signal-driven startup intelligence for CEE and Central Asia

> A signal-driven startup-intelligence pipeline I built and operated solo during my internship
> with Microsoft's Enterprise Partner Solutions team in Central and Eastern Europe and Central
> Asia. It discovered, verified, and
> scored partnership-ready startups across 12 countries and published daily dashboards the team
> worked in, in a region where commercial databases openly acknowledge a coverage gap. Since the
> internship ended it has run in the cloud: a scheduled Azure job feeding a live,
> access-controlled dashboard. Half the time a funding round is announced, the company is already
> there, verified, scored and ready to act on: 98 of the 203 rounds it picked up between September
> and November 2026 ([receipts](docs/CATCHES.md)).
>
> **This is a showcase repository.** The production source and dataset are private (company
> data + credentials); this repo documents the architecture, the design decisions, and the
> results, with synthetic sample data.

**▶ [Interactive walkthrough](https://grgbkv.github.io/sudigger-showcase/)** — the receipts,
the loop, the economics, and a browsable slice of the real dataset, on one page.

## Results

| Metric | Value |
|---|---|
| Countries in production | 12 — Czechia, Estonia, Hungary, Kazakhstan, Latvia, Lithuania, Moldova, Poland, Romania, Slovakia, Ukraine, Uzbekistan |
| Startups tracked | 5,408 geo-verified (5,777 rows in the country catalogs), 1,997 of them added since July; a further 1,216 low-signal registry rows sit in a searchable archive |
| Partnership-ready top targets (4–5★) | 1,868 geo-verified under the universal criteria (778 five-star); 1,528 under the original Microsoft-lens criteria, still published daily to the team's Sheets |
| Signal events logged | 15,173 over eight months (April to December 2026) |
| New rounds already on the list | **98 of 203 (48%)** picked up from September to November were in companies already verified and scored, a median of 102 days earlier. Eight early examples, including Oxylabs' $130M first-ever round, are in the [receipts](docs/CATCHES.md) |
| What the score measures | Partnership fit, not funding odds, and that is tested rather than assumed: 4–5★ companies raised within 90 days at about the same rate as the rest (2.5% against 1.7%), so the claim here is coverage, not prediction ([the test](docs/CATCHES.md#the-measurements-cloud-catalog-2026-12-03)) |
| Scoring economics | ~5% of the LLM calls a naive full-refresh design would make, and the same decision keeps every record current between full passes |
| Team adoption | daily use by the partner-solutions team; final leads database delivered to the org |

> **July 2026 — the universal pivot.** After the internship the cloud edition dropped the
> single-vendor lens: scoring and briefs now serve **cloud-provider partnership teams (any
> hyperscaler), venture investors, and startup-ecosystem programs**. The live dashboard grew
> daily-digest, weekly-pulse and country-brief views plus 100 evidence-bound partnership
> dossiers; a weekly VC-portfolio monitor watches 95 funds across 10 countries; and the
> full history (news, jobs, digests) is retained instead of rotated. LLM calls moved from
> Azure OpenAI to Gemini behind a router that degrades to a smaller model on outages.
>
> **August–September 2026 — the unattended months.** With nobody operating it, the pipeline
> added 649 companies. Then a
> maintenance pass: a managed agent runtime that turned out to be running *zero* AI was
> replaced by a 200-line Function serving byte-identical output; a full source audit replaced
> six dead feeds and restored job-board coverage from two countries to five; the dashboard's digest became a parsed, per-country view; and the ecosystem
> briefs were moved into the weekly run so they can never go stale again. The operational
> lessons — including a month-long scheduler failure traced to macOS quietly evicting the
> project to iCloud stubs — are in [docs/DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md).

## Architecture

Today one codebase runs in two places. A scheduled Azure Container Apps job does the collecting,
verifying and scoring, writes its state to blob storage, and serves a live dashboard — top
targets, signals, daily digests and per-country ecosystem briefs — behind sign-in. The original
local scheduler still runs the same pipeline for the team that was there first, keeping their
Google Sheets and Excel workbooks current. Two delivery surfaces, one engine; neither is a
rewrite of the other.

```
 LAYER 1 — curated ingestion (per country)
   national registries, 5–11 RSS feeds, job boards, 4–15 VC portfolios,
   EU CORDIS, curated ecosystem reports
        │
 LAYER 2 — universal processing
   geo-verification → name normalization (Latin+Cyrillic, cross-script dedup)
   → LLM enrichment (every URL HTTP-verified — never guessed)
   → 5-indicator partnership-fit scoring
        │
 LAYER 3 — signal loop                       ◄── the core idea
   daily collectors watch for funding / hiring / news / partnership signals;
   ONLY companies with a fresh signal get re-scored (~5% the cost of refresh,
   and each record is current the day news about it lands)
        │
 LAYER 4 — delivery (daily, unattended, self-reporting health)
   local: launchd → Google Sheets + Excel-on-OneDrive, Top Targets brief
   cloud: Container Apps Job → blob → Static Web App dashboard
          top targets, signals, daily digest (parsed per country),
          weekly pulse, weekly per-country ecosystem briefs
   (human annotation columns survive every automated rebuild)
```

A 16-file playbook makes new-country onboarding a <1-day task — country #12 (Uzbekistan,
1,652 verified companies via a public registry API) took one day.

## The three design decisions that mattered

1. **Signal-driven economics.** Watch *changes*, not snapshots. Re-score a company only when a
   real-world signal lands. This single decision produced the ~95% cost reduction and keeps every
   record current between full passes; they are the same mechanism.
2. **Verification as a hard gate.** LLM-guessed LinkedIn slugs are ~90% broken, so every URL is
   HTTP-verified with content matching; every company is geo-verified before entering a country
   file; name auto-cleaning runs conservative-only after an aggressive version produced false
   positives. The dashboards earned trust because nothing in them is hallucinated.
3. **Meet users where they live — and move when they move.** The BD team worked in Sheets and
   Excel, so the product *was* Sheets and Excel, rebuilt daily around their manual annotations
   rather than a new tool to adopt. When the audience widened past that team, the same principle
   gave a different answer: the cloud edition publishes a live dashboard instead, while the
   spreadsheets keep updating for the people who still live in them. The principle is the
   constant; the surface is what changes.

More depth in [docs/DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md), including the failure modes
I hit operating it (dead feeds, API rate limits, race conditions) and how each was fixed — and in
[docs/OPERATIONS.md](docs/OPERATIONS.md), written after two months of it running with nobody
watching.

## The scaling finding: window + engine

To scale beyond 12 countries I prototyped a Microsoft Copilot Studio agent front-end and proved
a non-obvious ceiling: **a chat agent cannot be the pipeline** — it answers from a single live
web pass and degrades to one source under orchestration. The correct architecture is the agent
as a *window* onto a hosted pipeline *engine*, with two honestly-labelled tiers: curated depth
for supported countries, live web scan for the rest. The full product design is in
[docs/PRD.md](docs/PRD.md).

## What's in this repo

- **[index.html](https://grgbkv.github.io/sudigger-showcase/)** — the interactive showcase site (static, no build step)
- [engine/](engine/README.md) — a clean-room replay of the signal-driven loop on synthetic fixtures, with tests
- [docs/CATCHES.md](docs/CATCHES.md): **the receipts**. The coverage and prediction measurements, eight early examples with internal timestamps and public news links, and the candidates that did not hold up
- [docs/PRD.md](docs/PRD.md) — the product requirements doc for the productized version
- [docs/DESIGN_DECISIONS.md](docs/DESIGN_DECISIONS.md) — engineering decisions + operational war stories
- [docs/OPERATIONS.md](docs/OPERATIONS.md) — what five months of running it unattended taught me: silent-success failures, a month-long outage and the two wrong diagnoses before the right one, and retiring a managed service that was not doing its job
- [docs/HARNESS.md](docs/HARNESS.md) — SUDigger redrawn as an agent harness (loop / tools / context / control gates)
- [sample_data/real_top_targets_sample.csv](sample_data/real_top_targets_sample.csv): 22 real 5★ targets across all 12 countries (trimmed columns, December 2026)
- [sample_data/sample_targets.csv](sample_data/sample_targets.csv) — synthetic rows showing the **full** output schema

## What's deliberately NOT here

- The dataset (4,751 companies at the June 2026 delivery; 5,777 in the catalogs today) — delivered to the team it was built for; not mine to publish
- Production source code and credentials
- Internal dashboard links

*Built in Python, with LLM enrichment behind a fallback router (Azure OpenAI until July 2026).
Runs as an Azure Container Apps job with a Static Web App front end, on launchd locally, and
publishes through gspread, openpyxl and Microsoft Graph. Designed, built, and operated by one person — with real credit due to the AI tooling that
shared the work: Claude (Anthropic), Antigravity (Google), and Azure AI Foundry (Microsoft).*
