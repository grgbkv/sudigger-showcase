# Design decisions & operational war stories

> The engineering substance behind the README claims — written for a technical reader.
> Everything here was learned by *operating* the system in production, not just building it.

## 1. Signal-driven rescoring (the core economic decision)

**Problem:** 5,600+ companies × daily LLM re-evaluation = unaffordable and pointless (most
companies change nothing in a given week).

**Decision:** an append-only changelog + signal queue. Daily collectors (news watcher, job
monitor) emit events — funding, hiring, news, partnership. A weekly signal processor re-scores
*only* companies with fresh events, logging every score change with its trigger.

**Result:** ~5% the cost of full-refresh, and a company's record is updated the day news about
it lands instead of waiting for the next full pass. Watching deltas is the cheap design and the
current one at the same time.

## 2. Verification as a hard gate (anti-hallucination)

- LLM-suggested LinkedIn URLs were ~90% broken (models construct plausible slugs). Fix: a
  verification cascade — (1) HTTP GET + page-content match on the LLM's URL (HEAD is useless;
  LinkedIn returns 200 for any slug), (2) website-domain-derived slug, (3) site-restricted
  search, (4) honest "Not found". Never guess.
- Geo-verification before insert: every candidate's HQ country is verified before it enters a
  country file; rejections are logged with reasoning.
- Score-change explanations ("Why Δ") are LLM-generated with an explicit instruction: if the
  delta is just thinner context at re-evaluation, *say so* — never invent a reason.

## 3. Conservative auto-cleaning (a lesson in restraint)

First version of company-name normalization made 969 automatic changes — and broke real names
("Labs of Latvia" → "Labs of"; "ZEN.COM" → "Zen.Com"). Rewrite: only clean when a legal suffix
is positively detected (s.r.o., Sp. z o.o., ТОО, MChJ…), transliterate only pure-Cyrillic names,
leave everything else untouched. 513 changes, zero false positives. **Aggressive cleaning
optimizes the metric; conservative cleaning preserves trust.**

Cross-script dedup: the dedup key transliterates Cyrillic *before* the alphanumeric strip, so
«Иннотех» and "Innotech" collapse to one company.

## 4. Human data is sacred

The team annotates rows (account owner, comments) directly in the dashboards. Sync scripts read
those columns before every rebuild and write them back after. Any new automated column lands to
the right of the human ones. In months of daily rebuilds, no annotation was ever lost — which is
the difference between "a tool the team tolerates" and "a tool the team trusts."

## 5. Failure modes hit in production (and fixes)

| Failure | Root cause | Fix |
|---|---|---|
| Countries silently vanishing from the daily digest | Dead RSS feeds produce no file → structurally absent, not "0 items" | Health checks + always render every country, quiet days marked explicitly |
| Dashboard tab wiped empty | clear-then-write pattern + API rate-limit (429) between the two calls | Safe-replace: write first, trim tail only on success, retry with backoff — old content survives failures |
| Stale columns beyond column Z | Tail-clear range hardcoded to `A:Z`; the tab had grown to 32 columns | Compute clear-range from actual column count |
| Enrichment overwriting a parallel backfill | Both scripts load CSV at start, write at end — last writer wins | Sequence, never parallelize writers: enrich → dedup → backfill → publish |
| Cron jobs silently doing nothing | System Python lacked third-party deps; scripts "ran" and failed quietly | Pin the interpreter path; pipeline self-reports per-stage status to a daily status file |
| Registry pollution (Uzbekistan) | Foreign companies register in the local IT park purely for tax benefits | LLM-batch foreign-origin classifier with conservative defaults + backup-before-delete |
| Local scheduler failing for a month, intermittently, with `Resource deadlock avoided` (Aug 2026) | The project lived under `~/Desktop`, which macOS keeps in iCloud; "Optimize Storage" evicted 1,158 of 1,171 project files to zero-byte stubs, and a background process cannot rematerialise them. A macOS update reset the iCloud containers and triggered the mass eviction | Move the project out of iCloud entirely; replace cron with launchd (which also runs missed jobs on wake); a **self-healing scan window** — the news collector always re-scans at least the last 2 days, so one missed run cannot leave a gap |
| A weekly pulse "saved" with every LLM section empty (Jul 2026) | Model outage returned an empty dict; the deterministic footer rendered fine, so the file looked complete | Model-level fallback in the router (degrade, don't fail); every generated document now passes a **structure** check, not a size check |
| A country producing a header-only jobs file every day since launch (found Sep 2026) | The feed set neither of the two fields the shared reader looks for; the employer name was in the title and the URL, so every listing arrived nameless and aggregation returned zero | Per-source extractor; and a live probe of all 111 sources, which found five more dead feeds and a job-board API that had 404'd for a month |
| Evidence that a source "never worked" — which was wrong | A 30-day output purge (since removed) had deleted the files; the signal queue, which predates it, held 681 records from four days in April | Absence in a rotated output directory is not proof; check the append-only store before concluding |
| A funding round detected for a tracked company but never attached to its record | Cross-border coverage (Czech and Romanian feeds) reported a Hungarian company's Series A; the signal was filed under the feed's country, where no row existed, and the Hungarian row kept its old funding | Open. The company was still on the list 102 days before the round; attribution of cross-border signals to the home catalog is the next fix |
| Days on the list read as a lead on the round | The early receipts counted the days between a company entering the catalog and its round going public. That number grows with the catalog's age, and a base-rate test showed the score does not predict rounds (4–5★ 2.5% vs 1.7% within 90 days) | Report coverage instead (48% of new rounds were already on the list) and publish the test next to the examples ([CATCHES.md](CATCHES.md)) |
| Two of twelve ecosystem briefs "written" as one unreadable line | The model double-escaped its output; the length was normal, so a size check passed | Normalise escaped newlines; require ≥3 real headings before writing — the same structure-over-size rule as the pulse |

## 6. Retiring a managed service that was not doing its job (Aug–Sep 2026)

Read by meter rather than by total, the cloud bill was almost entirely overhead. A container
registry's flat fee accounted for 59% of it. The remaining 41% was a managed agent runtime
which, on inspection, served seven job types over a 15 MB SQLite file and made **zero LLM
calls** — an AI-agent platform doing a database's job. The daily pipeline, the thing the system
exists to run, was not a meaningful line at all.

The agent was replaced with a ~200-line Function that pulls the database from blob storage with a
read-only token and runs the same SQL. Equivalence was tested by replaying 35 request shapes
against both — 32 of 32 data payloads byte-identical. The first version held a lock across the
network round-trip; under eight concurrent readers that was 124 s with four timeouts, which would
have blown the platform's 45 s ceiling as user-visible errors. Splitting "cold start must block"
from "warm re-validation is best-effort, never blocks a reader" took it to 0.64 s and zero errors.
Caught in test, not in production.

After the original credits ran out in July, every LLM call site was routed through a small
router, with a per-machine rate limiter (the earlier per-process one let
two concurrent scripts exceed the ceiling) and automatic degradation to a smaller model on 5xx.
Where quality mattered — the weekly ecosystem briefs — the choice of model was measured on
identical context rather than assumed: the larger model cited funding figures and named rounds;
the smaller wrote correct but thin copy.

What remained afterwards was the registry fee, with a documented path to removing that too by
running the job from a public base image and fetching the code from blob storage. One migration
was considered and rejected: moving the image to a free registry would have traded passwordless
pulls for a token needing rotation and — the decisive point — the image contained a live API key
while that registry's packages default to public. A cheaper bill is not worth a credential leak.

## 7. Things deliberately NOT built

- **Copilot-agent-as-pipeline** — prototyped, measured, rejected: a chat agent answers from one
  live web pass and won't execute a multi-step pipeline reliably. It's a front door. (Full
  reasoning in [PRD.md](PRD.md).)
- **Aggressive global dedup/cleaning passes** — see §3.
- **Duplicate "shadow rows"** for companies that relocated across tracked countries — one row,
  one owner country, relocation captured as fields. Schema simplicity beat completeness theater.
- **A new UI** — the team already lived in Sheets/Excel; adoption beat elegance. (The cloud
  dashboard came later, for a different audience.)
- **A structured digest format.** The daily digest is fixed-width text because it also lands in
  a spreadsheet cell. When the dashboard needed it readable, the tempting fix was to make the
  generator emit JSON. Rejected: 139 historical digests were already text, so a parser was needed
  regardless, and a presentation problem should not become a pipeline change. The dashboard
  parses the text client-side, falls back to the raw view on any shape it does not recognise,
  and keeps a "Raw" toggle. Verified across five dates with zero unrecognised lines.
