# The receipts — funding rounds surfaced before the news

> The core claim of this project is latency: the pipeline surfaces companies *before* the press
> does. This page is the evidence. Every internal timestamp below is from the pipeline's
> append-only changelog; every announcement date links to public coverage. Anyone can check the math.
>
> Also on this page: the candidates that were **not** claimed, and why — including the largest
> round the pipeline was ever early on, which is rejected here because the verification gate had
> been right about it and the admission was the mistake. The method is only worth anything if it
> is applied to the losses too.

## Verified catches

| Company | In the pipeline | Round went public | Lead time | How it was caught |
|---|---|---|---|---|
| **DefendEye** 🇵🇱 | 2026-05-03, scored 4★ at entry, via **Sunfish Partners portfolio scrape** | 2026-08-18 — round led by NovaCapital, amount undisclosed; **Sunfish Partners participated**, with ff VC, Hard2beat and In-Q-Tel ([PR Newswire](https://www.prnewswire.com/news-releases/defendeye-secures-major-investment-led-by-novacapital-to-scale-production-of-the-worlds-first-autonomous-ai-drone-designed-for-first-responders-302853581.html), [Dealroom](https://app.dealroom.co/news/feed/defendeye-raises-funding-led-by-novacapital-to-scale-autonomous-ai-drone-for-first-responders)) | **107 days** | the investor-portfolio watcher saw the investor's position 15 weeks before the press — third occurrence of this mechanism (DesignVerse 9d, grid.online 69d, DefendEye 107d) |
| **BOOKR Kids** 🇭🇺 | 2026-05-14, scored 4★ at entry, via curated Hungarian seed | 2026-08-24 — €6.1M Series A led by TCEE Fund IV, advised by 3TS Capital Partners ([BOOKR](https://bookrclass.com/blog/bookr-secures-6-million-euro-series-a-transaction/), [The Recursive](https://www.therecursive.com/hungarian-edtech-bookr-raises-eur6-1m-series-a-to-expand-global-reach/), [EU-Startups](https://www.eu-startups.com/2026/08/hungarys-bookr-kids-closes-e6-1-million-series-a-for-global-edtech-expansion)) | **102 days** | curated-report ingestion flagged it as a top target on prior-round + sector signals — same mechanism as Kodesage |
| **grid.online** 🇨🇿 | 2026-04-14, via **J&T Ventures portfolio scrape** | 2026-06-22 — €4M round led by DFF Ventures, **J&T Ventures participating** ([Tech.eu](https://tech.eu/2026/06/22/czech-logistics-startup-grid-online-lands-4m-after-growing-deliveries-10-in-a-year/), [EU-Startups](https://www.eu-startups.com/2026/06/with-almost-2000-active-couriers-grid-online-raises-e4-million-to-expand-shared-last-mile-delivery-network)) | **69 days** | the investor-portfolio watcher saw the investor's position ~10 weeks before the press |
| **Oxylabs** 🇱🇹 | 2026-06-13 (clean pre-round record; an earlier April record exists but is unaudited, so not claimed) | 2026-07-09 — **$130M from Warburg Pincus at a $3.6B valuation, the company's first-ever outside round** ([SiliconANGLE](https://siliconangle.com/2026/07/09/web-data-scraping-infrastructure-startup-oxylabs-reels-130m-first-ever-funding-round/), [TFN](https://techfundingnews.com/oxylabs-130m-warburg-pincus-3-6b-valuation/)) | **26 days** | tracked before a round that had never existed — no database could index it earlier |
| **BirdyChat** 🇱🇻 | 2026-04-15 | 2026-05-07 — €1.7M round ([Mam Startup](https://mamstartup.pl), [Arctic Startup](https://arcticstartup.com)) | **22 days** | hiring + news signals, rescored before announcement |
| **Kodesage** 🇭🇺 | 2026-05-14, scored 4★ at entry | 2026-06-04 — $6.6M seed led by VentureFriends, angels incl. xAI co-founder Christian Szegedy ([Tech.eu](https://tech.eu/2026/06/04/kodesage-raises-66m-for-ai-powered-legacy-software-modernisation/), [BBJ](https://bbj.hu/business/tech/innovation/hungarian-founded-kodesage-raises-usd-6-6-mln-to-modernize-legacy-enterprise-software/)) | **21 days** | curated-report ingestion flagged it as a top target on prior-round + sector signals |
| **TAPAYA** 🇨🇿 | 2026-04-13 | 2026-04-29 — funding event | **16 days** | discovery + momentum signals pre-announcement |
| **DesignVerse** 🇷🇴 | 2026-05-04, via Underline Ventures portfolio scrape | 2026-05-13 — $5.5M seed; **Underline Ventures participated in the round** ([Tech.eu](https://tech.eu/2026/05/13/romanian-designverse-raises-55m-to-modernise-legacy-enterprise-software/), [Romania Insider](https://www.romania-insider.com/design-verse-seed-round-may-2026)) | **9 days** | the investor-portfolio watcher saw the investor's interest before the press did |
| **Webout** 🇨🇿 | 2026-05-26 — "closed a second round, amount undisclosed" (CzechCrunch); rescored 2★→5★ on 05-28 | 2026-06-03 — €1.65M figure published ([Startitup.sk](https://startitup.sk)) | **8 days** | round detected from local-language press before the amount/details went wide |
| **Edmund** 🇨🇿 | 2026-04-09 | 2026-04-13 — funding event | **4 days** | discovery signal days before announcement |

## Not claimed — and why

These looked like catches in the raw data and were rejected by the method. Publishing them is
part of the method.

| Candidate | What the data showed | Why it does not count |
|---|---|---|
| **Sloneek** 🇨🇿 | seen 2026-05-14, funding signal 2026-08-01, 79 days apart | The May record is a *geo rejection* — the Slovak feed surfaced a Czech company and the gate correctly refused it. It entered the Czech catalog on 2026-06-17, the day after its $6M round was announced. Accepted-at-announcement is not a lead. |
| **Haiqu** 🇺🇦 | in the pipeline since 2026-05-21, "funding event" on 2026-07-20 | The July signal was re-coverage of an $11M seed announced in **January 2026**. Later coverage of an old round is not a catch. |
| **MOOV Leasing** 🇷🇴 | in the pipeline since 2026-05-04, €187M facility announced 2026-08-04, 92 days apart | It is a syndicated bank loan, not an equity round. Real, and tracked early, but a different category from everything above — listed here rather than counted. |
| **Higgsfield** 🇰🇿 | admitted to the Kazakh catalog 2026-08-01 on a [DigitalBusiness.kz story of 30 July](https://digitalbusiness.kz/2026-07-30/kazahstanskiy-ii-edinorog-higgsfield-hochet-viyti-na-1-ml); $400M Series B at a $5.4B valuation announced 2026-08-17 — 16 days later | The pipeline had already seen it twice and **correctly rejected it both times** (3 May via a Polish feed, 16 June via a Kazakh one) as headquartered in San Francisco. It is a US company with a Kazakh founder; the row that admitted it was never geo-verified. The local-press lead was real, but the geo gate had the company right and the admission was the error — counting it would mean rewarding a verification failure. |
| **LITILIT** | "funding" signals on 2026-08-19 and 08-25 | A Lithuanian company that surfaced through Czech and Estonian feeds and never entered any catalog. Not tracked, so not caught — and a note-to-self about cross-border coverage leaking into the wrong country's signal stream. |

## In progress (as of 2026-09-02)

- **NCSpeech** 🇰🇿 — tracked since 2026-05-28 as *raising $3M* (GenAI training-data startup,
  source: DigitalBusiness.kz). No close announced as of 2026-09-02; latest signals are an
  Alem.ai win and a Glovo programme. If a close is announced the lead is measured from 05-28.
- **Hiring-surge detector** — the delta-based escalation (role mix and headcount vs a trailing
  baseline) has fired on several Lithuanian companies since July. None has announced a round yet,
  so the mechanism has no receipt of its own — the one candidate flagged in July (Betnito.cz)
  did not raise. Honest status: built, firing, unproven.

## Method note (2026-09-02)

Every receipt above passes three checks: an **exact-name** record trail in the append-only
changelog (substring matches are rejected — they contaminate), an **externally dated first
public announcement** (later re-coverage of an old round does not count — see Haiqu), and an
**audited origin record** (a noisy first record is dropped and the claim starts from the first
clean one — see Oxylabs). A fourth, implicit check: the company must actually be *in a catalog*,
and be there correctly — a rejection is not tracking (Sloneek, LITILIT), and neither is an
admission the geo gate had already refused twice (Higgsfield).

## Why this keeps happening (the mechanism, not luck)

The pipeline watches **leading indicators** — hiring surges, investor-portfolio additions,
local-language press, registry changes — and re-scores a company the day a signal lands.
Funding announcements are *lagging* indicators: by the time a round is press-released, the
hiring, the portfolio listing, or the local coverage usually happened weeks earlier. Global
databases index the announcement; this pipeline indexes what precedes it.

Seven of the ten catches above (Kodesage, DesignVerse, Webout, grid.online, Oxylabs, DefendEye,
BOOKR Kids) landed **while the system ran fully unattended**, with no operator intervention —
and the two longest leads, 107 and 102 days, arrived in August after the internship had ended,
with nobody watching at all. The mechanism, not the operator, produces the latency. The
investor-portfolio watcher alone now has three receipts at 9, 69 and 107 days.
