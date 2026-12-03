# Operating notes — what five months of running it taught me

> The [design decisions](DESIGN_DECISIONS.md) doc is about what I built. This one is about what
> happened when it ran without me. Most of it is failures, because that's where the lessons are —
> and because a system that ran unattended for two months and produced its two best results in
> that window earned the right to have its failures written down honestly.
>
> Every incident below is real, dated, and was diagnosed against evidence. Where I got the
> diagnosis wrong the first time, that's here too.

---

## 1. The failure mode that matters most: silent success

Four separate incidents share one shape. The system reported success. The output was empty, or
malformed, or came from a source that had quietly died. Nothing crashed. Nothing alerted.

**A weekly pulse "saved" with every section blank.** An LLM provider returned HTTP 503 twice;
both router retries failed; the call returned an empty dict. The deterministic footer rendered
fine, so the file existed, had a plausible name, and logged `Saved ✓`. It was 262 bytes instead
of the usual 3,100. Nobody noticed until I compared file sizes against the previous week.

**Two of twelve country briefs written as a single unreadable line.** The model double-escaped
its own output, so the markdown arrived as one physical line containing literal `\n` characters.
Correct length. Correct word count. Renders in a browser as a wall of text with visible
backslashes.

**A country producing an empty file every day since launch.** Ukraine's job collector fetched
50 listings daily and always had. But that feed sets neither of the two fields the shared RSS
reader looks for when it wants an employer name, so every listing arrived with a blank company
and the aggregation step returned zero rows. The output file was 115 bytes — a header and
nothing else — every single day, for months. The fetch logged `✅ 50 listings`.

**Six dead news feeds still being polled.** Three of them had moved to a different URL and were
serving HTML at the old one. The feed parser found no entries, returned an empty list, and the
pipeline carried on. A dead source and a quiet news day are indistinguishable from the logs.

**The lesson, stated as a rule I now apply everywhere:** *a "saved" log line is not proof of
content.* Every generated artifact is now checked for **structure**, not size — a brief must
contain at least three real headings before it is written to disk, and a run that produces
nothing where it produced something yesterday is a failure, not a quiet day. Success has to be
asserted against the artifact, never inferred from the absence of an exception.

---

## 2. A month-long outage, and two wrong diagnoses before the right one

Starting in late July the local scheduler began failing intermittently with
`OSError: [Errno 11] Resource deadlock avoided`. Some days ran; some didn't. Manual runs always
worked, which is the worst possible symptom.

**First diagnosis: a race condition.** Two scripts writing the same CSV, torn reads. I reproduced
*related* errors — NUL bytes, field-size limits — and treated the theory as confirmed. It wasn't;
I had reproduced different bugs and pattern-matched them onto this one.

**Second diagnosis: file permissions.** macOS requires Full Disk Access for a scheduled process
to read certain directories. Granting it fixed some runs, which felt like confirmation. It wasn't
— it only helped for files that happened to be present at the time.

**Actual cause.** The project lived under `~/Desktop`, which was synced to iCloud. "Optimize
Storage" had evicted **1,158 of 1,171 project files** to zero-byte placeholder stubs. A
foreground process triggers a download and blocks; a background process cannot, and the kernel
returns `EDEADLK`. An OS update had reset the iCloud containers and triggered the mass eviction,
which is why it started when it did and why it was intermittent — it depended on which files
were still materialised.

Three fixes, in order of importance: move the project out of iCloud entirely; replace `cron`
with `launchd`, which runs missed jobs on wake instead of skipping them; and make the collector
**self-healing** — it always re-scans at least the last two days, so a window wider than the run
interval means a single missed run can never leave a gap in the data.

**The lesson:** when a fix appears to work, ask what *else* changed. Both wrong diagnoses were
supported by real, reproducible evidence. Neither was the cause. "The symptom improved" is the
weakest possible confirmation, and I accepted it twice.

---

## 3. Absence of evidence, in a directory that deletes things

While auditing sources I concluded a job-board integration had "never produced a single row" —
its output files were empty for as far back as they went.

That was wrong, and the error is instructive. A retention policy had once purged output files
older than thirty days. It had been removed months earlier, but everything it deleted was still
gone. The append-only signal store, which predates the purge, held **681 records from four days
in April**. The integration had worked; it died in April; the evidence of it working had been
deleted by a policy nobody was thinking about.

**The lesson:** know which of your stores are append-only and which rotate, and never reason
about history from a rotating one. The correction also changed the decision — knowing it worked
briefly and then broke is a different problem from knowing it never worked at all.

---

## 4. Paying for a managed service that wasn't doing the job it was bought for

The cloud bill was easy to ignore, which is exactly why it was worth reading properly — not as a
total, but broken down by meter:

| Line | Share of the bill | What it actually was |
|---|---|---|
| Container registry | 59% | A flat fee to store one image |
| Managed agent runtime | 41% | Serving dashboard queries from a 15 MB SQLite file |
| The daily pipeline itself | **negligible** | Inside the platform's free compute grant |

The pipeline — the thing the system exists to do — barely registered. The bill was overhead
almost end to end. And the managed agent runtime, bought as an AI platform, was running **zero
LLM calls**: seven job types, all of them plain SQL reads. An agent platform hosting a database
read path.

Replacing it took about two hundred lines. The correctness bar was equivalence, so I replayed
thirty-five request shapes against both the old service and the new one and required identical
output: 32 of 32 data payloads matched byte for byte.

The first version had a concurrency bug — it held a lock across a network round-trip, so eight
simultaneous readers took 124 seconds and four of them timed out, which would have breached the
platform's request ceiling as user-visible errors. Splitting "cold start must block and must fail
loudly" from "warm revalidation is best-effort and never blocks a reader" took it to 0.64 seconds
with no errors. **That bug was caught in a test I almost didn't write**, because the happy path
worked fine and the feature was already "done".

Afterwards the registry fee was effectively all that remained. One migration was considered and
rejected: moving the image to a free registry would have traded passwordless authentication for a
token needing rotation, and — decisively — the image contained a live API key while that
registry's packages default to public. A cheaper bill is not worth a credential leak.

**The lesson:** read the bill by meter, not by total. A total small enough to ignore hid the fact
that nearly all of it was overhead, and that a service was categorically mismatched to its job.

A caveat worth stating, because it is the honest one: the running cost is *marginal*. It is low
because the expensive work — building and verifying the corpus these signals are scored against —
has already been done. A cheap month is not evidence that the system was cheap to build.

---

## 5. Work that exists outside the pipeline will go stale

The dashboard's twelve country ecosystem briefs were all dated the same day — eight weeks earlier.
They had been generated once by a script sitting in a one-off directory, run manually, and never
run again. Nothing was broken. There was simply nothing scheduled to do it.

The fix was not to regenerate them. It was to move the generator into the weekly pipeline so the
question cannot recur. Regenerating by hand would have put them straight back on the same path.

While doing it, one small thing worth recording: I picked the model by measuring rather than
assuming. On identical input, the cheaper model produced correct but thin copy with no funding
figures; the better one cited amounts, named specific rounds and named companies in every
section, for 14% more length. Twelve calls a week is a rounding error, so the better model won —
but I only know that because I ran both and compared, which took ten minutes.

**The lesson:** a one-off script is a dated artifact, not a feature. If its output is displayed
as current, it belongs in the schedule.

---

## 6. Sources rot, continuously and silently

A full audit of every configured source found six dead news feeds and a job-board API that had
been returning 404 for a month. Three of the dead feeds had simply moved path and were serving
HTML at the old address — the parser saw no entries and moved on.

Job coverage was the worse story: of eleven configured job sources, only two were producing
anything. One had been silently returning nameless listings (§1). One needed a whole new
strategy after its API disappeared — the replacement reads the site's own sitemap and parses the
structured data embedded in each listing page. One had a working API all along that answered
`400` with a message naming the missing parameter, which is how I found the two parameters it
wanted. Coverage went from two countries to five.

**The lesson, and the reason there is no "all sources verified" badge anywhere on this site:**
verification is an event, not a state. A source set is only known-good at the instant it is
checked, and publishing "all verified as of September" would be a claim with a decaying
truth value. What's durable is the practice — audit and repair, on a schedule, and treat a
source that returns nothing as suspicious rather than quiet.

---

## 7. Still open

Honest status on a bug I found while verifying the receipts and have not yet fixed.

**Cross-border signal attribution.** When a company's funding round is reported by news outlets
in *other* countries, the resulting signal is filed under the reporting feed's country rather
than the company's own. A Hungarian company's Series A was picked up by Czech coverage and
recorded against Czechia; the Hungarian catalog row still shows its previous, smaller funding
figure. The company itself was on the list 102 days before the
round, but the enrichment landed in the wrong place. The fix is to resolve a signal to the
company's home catalog rather than to the feed that surfaced it.

**The hiring-surge detector has no receipt.** It is built, it fires, and it has escalated several
companies on role-mix and headcount changes since July: 79 by December. Four of them had funding
news within 150 days, which is about what chance would give at the base rate. The mechanism is
unproven, and saying so is more useful than waiting for a result that may not come.

---

## What I'd tell someone building the same thing

1. **Assert success against the artifact.** No exception is not the same as a result. Check
   structure, and compare against what the same step produced yesterday.
2. **Know which stores are append-only.** Reason about history only from those.
3. **Read the bill by meter.** Small totals hide categorical mismatches.
4. **Anything displayed as current must be on a schedule.** One-off scripts date silently.
5. **Verification is an event, not a state.** Audit on a cadence; never publish a standing claim
   that everything is verified.
6. **When a fix appears to work, ask what else changed.** I accepted "the symptom improved" as
   proof twice on the same bug, and was wrong both times.
