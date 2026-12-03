# The receipts: rounds that landed on companies already on the list

> When a funding round is announced in this region, how often does the pipeline already have the
> company, verified and scored? And does its score say anything about who raises next? This page
> answers both from the pipeline's own records. Every internal date comes from its append-only
> changelog, and every announcement links to public coverage, so anyone can check the math.
>
> The short version: about half of the rounds it picks up land on companies it already tracks,
> verified and scored, so whoever works the list can act the day the news breaks. The score ranks
> partnership fit; it is not a funding forecast, and the test below shows why the claim stops there.

## The measurements (cloud catalog, 2026-12-03)

**Coverage.** Between 1 September and 30 November 2026 the pipeline picked up funding news for
203 geo-verified companies. **98 of them (48%) were already on the list**, a median of 102 days
before the news. The other 105 entered the catalog through the round's own coverage.

**Prediction.** On the first of each month from May to September I took every geo-verified
company with a score at that date and checked whether the pipeline picked up a round for it in
the next 90 days. Companies with funding news in the 180 days before the snapshot were left out,
so a recent round could not inflate their score or come back as re-coverage.

| Score at the snapshot | Company-snapshots | Round picked up within 90 days |
|---|---|---|
| 0–2★ | 2,866 | 2.4% |
| 3★ | 3,009 | 1.0% |
| 4★ | 1,589 | 2.6% |
| 5★ | 982 | 2.4% |

4–5★ comes out at 2.5% against 1.7% for everyone else, and the bands are not in order: 0–2★ does
about as well as 5★. A 60-day window gives the same picture. Without the exclusion, 4–5★ looks
somewhat better (3.3% against 1.8%), which is what a recent round does: it lifts the score and
then gets covered again. Even then 0–2★ sits at 2.5%.
The score measures partnership fit (B2B, SaaS, global reach, ecosystem fit, traction). It was
never built to predict funding, and it does not.

**What the day counts mean.** Of 178 rounds in companies already in the catalog, 57 came 90 or
more days after the company entered it, mostly because the catalog was built between April and
June. A long count says how long a company had been on the list, not that anything pointed at
the round. "Up to 107 days" grows every month the pipeline runs, whatever it does.

Caveats: a "round" here is funding news the pipeline itself picked up, so rounds no monitored
source covered are missing, and some of it is re-coverage of older rounds. Treat the numbers as
indicative.

## The early examples

Eight rounds from the first months, checked by hand. Each company was on the list before its
round went public, which gave whoever worked the list a head start. In none of them did the
pipeline see the round coming.

| Company | On the list | Round went public | Days on the list | What the pipeline had |
|---|---|---|---|---|
| **DefendEye** 🇵🇱 | 2026-05-03, scored 4★ at entry, via Sunfish Partners portfolio scrape | 2026-08-18 — round led by NovaCapital, amount undisclosed; **Sunfish Partners participated**, with ff VC, Hard2beat and In-Q-Tel ([PR Newswire](https://www.prnewswire.com/news-releases/defendeye-secures-major-investment-led-by-novacapital-to-scale-production-of-the-worlds-first-autonomous-ai-drone-designed-for-first-responders-302853581.html), [Dealroom](https://app.dealroom.co/news/feed/defendeye-raises-funding-led-by-novacapital-to-scale-autonomous-ai-drone-for-first-responders)) | 107 days | Sunfish's published portfolio, nothing about the round. Sunfish later joined it |
| **BOOKR Kids** 🇭🇺 | 2026-05-14, scored 4★ at entry, via curated Hungarian seed | 2026-08-24 — €6.1M Series A led by TCEE Fund IV, advised by 3TS Capital Partners ([BOOKR](https://bookrclass.com/blog/bookr-secures-6-million-euro-series-a-transaction/), [The Recursive](https://www.therecursive.com/hungarian-edtech-bookr-raises-eur6-1m-series-a-to-expand-global-reach/), [EU-Startups](https://www.eu-startups.com/2026/08/hungarys-bookr-kids-closes-e6-1-million-series-a-for-global-edtech-expansion)) | 102 days | a curated Hungarian startup report; no signal before the announcement |
| **grid.online** 🇨🇿 | 2026-04-14, via J&T Ventures portfolio scrape | 2026-06-22 — €4M round led by DFF Ventures, **J&T Ventures participating** ([Tech.eu](https://tech.eu/2026/06/22/czech-logistics-startup-grid-online-lands-4m-after-growing-deliveries-10-in-a-year/), [EU-Startups](https://www.eu-startups.com/2026/06/with-almost-2000-active-couriers-grid-online-raises-e4-million-to-expand-shared-last-mile-delivery-network)) | 69 days | J&T's published portfolio, scored 0★ at the time. J&T later joined the round |
| **Oxylabs** 🇱🇹 | 2026-06-13 (clean pre-round record; an April record carries a wrong description, so it does not count) | 2026-07-09 — **$130M from Warburg Pincus at a $3.6B valuation, the company's first-ever outside round** ([SiliconANGLE](https://siliconangle.com/2026/07/09/web-data-scraping-infrastructure-startup-oxylabs-reels-130m-first-ever-funding-round/), [TFN](https://techfundingnews.com/oxylabs-130m-warburg-pincus-3-6b-valuation/)) | 26 days | a clean record from 13 June; no signal about the round |
| **BirdyChat** 🇱🇻 | 2026-04-15 | 2026-05-07 — €1.7M round ([Mam Startup](https://mamstartup.pl), [Arctic Startup](https://arcticstartup.com)) | 22 days | Change Ventures' published portfolio, and one news item the day before the round. No rescore |
| **Kodesage** 🇭🇺 | 2026-05-14, scored 4★ at entry | 2026-06-04 — $6.6M seed led by VentureFriends, angels incl. xAI co-founder Christian Szegedy ([Tech.eu](https://tech.eu/2026/06/04/kodesage-raises-66m-for-ai-powered-legacy-software-modernisation/), [BBJ](https://bbj.hu/business/tech/innovation/hungarian-founded-kodesage-raises-usd-6-6-mln-to-modernize-legacy-enterprise-software/)) | 21 days | a curated Hungarian report that already listed an earlier €2.3M round |
| **TAPAYA** 🇨🇿 | 2026-04-13 | 2026-04-29 — funding event | 16 days | a job listing; no signal before the announcement |
| **DesignVerse** 🇷🇴 | 2026-05-04, via Underline Ventures portfolio scrape | 2026-05-13 — $5.5M seed; **Underline Ventures participated in the round** ([Tech.eu](https://tech.eu/2026/05/13/romanian-designverse-raises-55m-to-modernise-legacy-enterprise-software/), [Romania Insider](https://www.romania-insider.com/design-verse-seed-round-may-2026)) | 9 days | Underline's published portfolio. Underline later joined the round |

## Not claimed, and why

These looked like early catches in the raw data and do not hold up. Publishing them is part of
the method.

| Candidate | What the data showed | Why it does not count |
|---|---|---|
| **Sloneek** 🇨🇿 | seen 2026-05-14, funding signal 2026-08-01, 79 days apart | The May record is a *geo rejection* — the Slovak feed surfaced a Czech company and the gate correctly refused it. It entered the Czech catalog on 2026-06-17, the day after its $6M round was announced. Accepted-at-announcement is not a lead. |
| **Haiqu** 🇺🇦 | in the pipeline since 2026-05-21, "funding event" on 2026-07-20 | The July signal was re-coverage of an $11M seed announced in **January 2026**. Later coverage of an old round is not a catch. |
| **MOOV Leasing** 🇷🇴 | in the pipeline since 2026-05-04, €187M facility announced 2026-08-04, 92 days apart | It is a syndicated bank loan, not an equity round. Real, and tracked early, but a different category from everything above — listed here rather than counted. |
| **Higgsfield** 🇰🇿 | admitted to the Kazakh catalog 2026-08-01 on a [DigitalBusiness.kz story of 30 July](https://digitalbusiness.kz/2026-07-30/kazahstanskiy-ii-edinorog-higgsfield-hochet-viyti-na-1-ml); $400M Series B at a $5.4B valuation announced 2026-08-17 — 16 days later | The pipeline had already seen it twice and **correctly rejected it both times** (3 May via a Polish feed, 16 June via a Kazakh one) as headquartered in San Francisco. It is a US company with a Kazakh founder; the row that admitted it was never geo-verified. The local-press lead was real, but the geo gate had the company right and the admission was the error — counting it would mean rewarding a verification failure. |
| **LITILIT** | "funding" signals on 2026-08-19 and 08-25 | A Lithuanian company that surfaced through Czech and Estonian feeds and never entered any catalog. Not tracked, so not caught — and a note-to-self about cross-border coverage leaking into the wrong country's signal stream. |
| **Edmund** 🇨🇿 | first record 2026-04-09, "funding event" 2026-04-13 | The first record came from coverage of the round itself and already carries the €2.5M figure. The four days are between two articles about the same round. |
| **Webout** 🇨🇿 | record 2026-05-26, amount published 2026-06-03 | The 26 May record is Czech press reporting that the round had closed. Reading the news is not being ahead of it; the eight days run until the amount was published. |

## Still open (as of 2026-12-03)

- **NCSpeech** 🇰🇿, tracked since 2026-05-28 as *raising $3M* (source: DigitalBusiness.kz).
  No close announced; the last coverage, in October, is about its data-collection business.
- **The hiring-surge detector** has flagged 79 companies since June. Four of them had funding news
  within 150 days, which is about what the base rate above would give by chance. Built, firing,
  unproven.

## Method

Every example above passes three checks: an **exact-name** trail in the append-only changelog
(substring matches contaminate), an **externally dated first public announcement** (later
re-coverage of an old round does not count, see Haiqu), and an **audited first record** (a noisy
first record is dropped and the count starts from the first clean one, see Oxylabs). The company
also has to be in a catalog, and be there correctly: a rejection is not tracking (Sloneek,
LITILIT), and neither is an admission the geo gate had already refused twice (Higgsfield).

The measurements use the cloud edition's changelog, score history and country catalogs as of
2026-12-03, restricted to geo-verified companies, with renamed and merged companies followed
through the alias table.
