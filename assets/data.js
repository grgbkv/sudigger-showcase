// Data for the showcase site. REAL_SAMPLE = 22 real 5-star targets across all 12 countries
// (trimmed columns, cloud catalog 2026-12-03). SYNTH = synthetic rows showing the full schema.
const REAL_SAMPLE = [
 {
  "company_name": "Better Stack",
  "country": "CZ",
  "score_total": "5",
  "sector": "Internet, Software, Saas, Tech",
  "one_liner": "Better Stack provides observability and incident management tools for monitoring systems, logs, and uptime.",
  "raised": "$28.6M",
  "website": "betterstack.com"
 },
 {
  "company_name": "Keboola",
  "country": "CZ",
  "score_total": "5",
  "sector": "B2B_SaaS",
  "one_liner": "A cloud data platform for integrating, transforming, and preparing data for analytics and applications.",
  "raised": "$36.5M",
  "website": "https://www.keboola.com/"
 },
 {
  "company_name": "Claimlane",
  "country": "EE",
  "score_total": "5",
  "sector": "SaaS",
  "one_liner": "Provides an aftersales product resolution platform that connects brands, retailers, and manufacturers to streamline returns and claims.",
  "raised": "€5.6M",
  "website": "https://claimlane.com"
 },
 {
  "company_name": "Fractory",
  "country": "EE",
  "score_total": "5",
  "sector": "Other",
  "one_liner": "Fractory offers an online manufacturing platform that connects customers with metal fabrication suppliers for on-demand production.",
  "raised": "€10.5M",
  "website": "fractory.com"
 },
 {
  "company_name": "SEON",
  "country": "HU",
  "score_total": "5",
  "sector": "Cybersecurity",
  "one_liner": "SEON provides real-time fraud detection and risk intelligence software for fintechs, online merchants, and digital platforms.",
  "raised": "$107.8M",
  "website": "seon.io"
 },
 {
  "company_name": "Semeris",
  "country": "HU",
  "score_total": "5",
  "sector": "Legaltech",
  "one_liner": "Semeris uses AI to analyze legal and financial documents, helping financial institutions review contracts and extract structured legal insights.",
  "raised": "at least €3.66M",
  "website": "https://www.semeris.com"
 },
 {
  "company_name": "Cerebra AI",
  "country": "KZ",
  "score_total": "5",
  "sector": "Healthtech",
  "one_liner": "A Kazakhstani medical technology startup utilizing AI to improve the diagnosis of stroke and neurological conditions.",
  "raised": "Not found",
  "website": "https://cerebra.kz"
 },
 {
  "company_name": "Ligence",
  "country": "LT",
  "score_total": "5",
  "sector": "Healthtech",
  "one_liner": "Develops AI software for automated cardiac ultrasound and echocardiography analysis and reporting.",
  "raised": "€6M",
  "website": "https://ligence.io"
 },
 {
  "company_name": "Turing College",
  "country": "LT",
  "score_total": "5",
  "sector": "Edtech",
  "one_liner": "Online education platform providing AI, data science and digital-skills upskilling and reskilling programs.",
  "raised": "about €1.2M+",
  "website": "https://www.turingcollege.com"
 },
 {
  "company_name": "Corebook.io",
  "country": "LV",
  "score_total": "5",
  "sector": "SaaS",
  "one_liner": "Corebook.io provides a SaaS platform for building and managing brand guidelines and brand assets.",
  "raised": "Not found",
  "website": "https://corebook.io"
 },
 {
  "company_name": "DeskTime",
  "country": "LV",
  "score_total": "5",
  "sector": "SaaS",
  "one_liner": "Provides time-tracking and productivity software for businesses and individuals.",
  "raised": "Not found",
  "website": "https://desktime.com"
 },
 {
  "company_name": "Personizely",
  "country": "MD",
  "score_total": "5",
  "sector": "SaaS",
  "one_liner": "Personizely offers on-site personalization, popups, forms and conversion-optimization tools for ecommerce websites.",
  "raised": "Not found",
  "website": "https://www.personizely.net"
 },
 {
  "company_name": "Visely",
  "country": "MD",
  "score_total": "5",
  "sector": "Ecommerce",
  "one_liner": "Visely provides personalized product recommendations and visual search tools for ecommerce merchants.",
  "raised": "Not found",
  "website": "visely.io"
 },
 {
  "company_name": "Infermedica",
  "country": "PL",
  "score_total": "5",
  "sector": "Healthtech",
  "one_liner": "Infermedica builds AI-driven symptom checking and patient triage tools for healthcare providers, insurers, and digital health companies.",
  "raised": "$21M",
  "website": "https://infermedica.com"
 },
 {
  "company_name": "ZEN.COM",
  "country": "PL",
  "score_total": "5",
  "sector": "Fintech",
  "one_liner": "ZEN.COM offers digital payments, multi-currency accounts, cards, and shopping protection services for consumers and merchants.",
  "raised": "Not found",
  "website": "https://www.zen.com"
 },
 {
  "company_name": "Pentest-Tools.com",
  "country": "RO",
  "score_total": "5",
  "sector": "Cybersecurity",
  "one_liner": "Provides a cloud-based platform for automated penetration testing and vulnerability scanning.",
  "raised": "€1.1M",
  "website": "https://pentest-tools.com"
 },
 {
  "company_name": "Videowise",
  "country": "RO",
  "score_total": "5",
  "sector": "SaaS",
  "one_liner": "Provides a shoppable video platform that helps e-commerce brands add, manage and measure product videos on their online stores.",
  "raised": "$4.2M",
  "website": "https://videowise.com"
 },
 {
  "company_name": "Cloudtalk",
  "country": "SK",
  "score_total": "5",
  "sector": "Technology",
  "one_liner": "A cloud-based call center and business phone software for sales and support teams.",
  "raised": "$36M",
  "website": "https://www.cloudtalk.io/"
 },
 {
  "company_name": "Solargis",
  "country": "SK",
  "score_total": "5",
  "sector": "SaaS",
  "one_liner": "Solargis provides solar-resource data, analytics, and software tools for assessing and operating photovoltaic projects.",
  "raised": "Not found",
  "website": "https://solargis.com"
 },
 {
  "company_name": "Bookimed",
  "country": "UA",
  "score_total": "5",
  "sector": "Healthtech",
  "one_liner": "Bookimed is a medical-tourism marketplace that connects international patients with hospitals, clinics, and treatment programs abroad.",
  "raised": "$500K",
  "website": "https://bookimed.com"
 },
 {
  "company_name": "Zibra AI",
  "country": "UA",
  "score_total": "5",
  "sector": "AI_ML",
  "one_liner": "Zibra AI provides AI-assisted tools for generating and optimizing 3D assets, visual effects, and content for games and 3D applications.",
  "raised": "$500K",
  "website": "https://zibra.ai"
 },
 {
  "company_name": "Musaffa Financial Solutions",
  "country": "UZ",
  "score_total": "5",
  "sector": "Fintech",
  "one_liner": "Builds Islamic finance technology, including halal investing and Shariah-compliant screening tools.",
  "raised": "Not found",
  "website": "https://musaffa.com"
 }
];

const SYNTH_SAMPLE = [
 {
  "company_name": "Aurora Robotics",
  "country": "CZ",
  "score_total": "5",
  "score_b2b": "Yes",
  "score_saas": "Yes",
  "score_global": "Yes",
  "score_ecosystem_fit": "Yes",
  "score_performance": "Yes",
  "sector": "Robotics / AI",
  "one_liner": "Autonomous warehouse robots with vision-based picking",
  "funding_stage": "Series A",
  "funding_info": "Series A - $8.5M (synthetic)",
  "employee_count": "51-200",
  "founder_ceo_name": "Jan Novak",
  "website": "https://example.com/aurora",
  "linkedin_company": "https://linkedin.com/company/example-aurora",
  "last_90d_signals": "hiring surge (12 eng roles); partnership with logistics provider",
  "discovered_date": "2026-02-14",
  "geo_verified": "True"
 },
 {
  "company_name": "Baltic Ledger",
  "country": "EE",
  "score_total": "4",
  "score_b2b": "Yes",
  "score_saas": "Yes",
  "score_global": "Yes",
  "score_ecosystem_fit": "Unclear",
  "score_performance": "Yes",
  "sector": "Fintech",
  "one_liner": "Cross-border payment reconciliation for SMEs",
  "funding_stage": "Seed",
  "funding_info": "Seed - €2.1M (synthetic)",
  "employee_count": "11-50",
  "founder_ceo_name": "Kati Tamm",
  "website": "https://example.com/balticledger",
  "linkedin_company": "https://linkedin.com/company/example-balticledger",
  "last_90d_signals": "funding round detected via hiring signal 18 days pre-announcement",
  "discovered_date": "2026-03-02",
  "geo_verified": "True"
 },
 {
  "company_name": "SteppeML",
  "country": "KZ",
  "score_total": "4",
  "score_b2b": "Yes",
  "score_saas": "Yes",
  "score_global": "Unclear",
  "score_ecosystem_fit": "Yes",
  "score_performance": "Yes",
  "sector": "AI / NLP",
  "one_liner": "Kazakh-Russian speech recognition APIs for call centers",
  "funding_stage": "Seed",
  "funding_info": "Seed - $1.4M (synthetic)",
  "employee_count": "11-50",
  "founder_ceo_name": "Aigerim Bekova",
  "website": "https://example.com/steppeml",
  "linkedin_company": "https://linkedin.com/company/example-steppeml",
  "last_90d_signals": "new enterprise client announced; 2 news mentions",
  "discovered_date": "2026-04-21",
  "geo_verified": "True"
 },
 {
  "company_name": "Vilnius Quantum",
  "country": "LT",
  "score_total": "5",
  "score_b2b": "Yes",
  "score_saas": "No",
  "score_global": "Yes",
  "score_ecosystem_fit": "Yes",
  "score_performance": "Yes",
  "sector": "Deep tech",
  "one_liner": "Photonic components for quantum communication",
  "funding_stage": "Series B",
  "funding_info": "Series B - €15M (synthetic)",
  "employee_count": "51-200",
  "founder_ceo_name": "Tomas Petrauskas",
  "website": "https://example.com/vilniusquantum",
  "linkedin_company": "https://linkedin.com/company/example-vq",
  "last_90d_signals": "EU research grant; CTO keynote at industry conference",
  "discovered_date": "2026-01-30",
  "geo_verified": "True"
 },
 {
  "company_name": "Tashkent Pay",
  "country": "UZ",
  "score_total": "4",
  "score_b2b": "Yes",
  "score_saas": "Yes",
  "score_global": "Unclear",
  "score_ecosystem_fit": "Yes",
  "score_performance": "Yes",
  "sector": "Fintech",
  "one_liner": "Mobile-first payment infrastructure for Central Asian merchants",
  "funding_stage": "Series A",
  "funding_info": "Series A - $5M (synthetic)",
  "employee_count": "201-500",
  "founder_ceo_name": "Aziz Karimov",
  "website": "https://example.com/tashkentpay",
  "linkedin_company": "https://linkedin.com/company/example-tpay",
  "last_90d_signals": "registry update; product launch covered by regional press",
  "discovered_date": "2026-05-12",
  "geo_verified": "True"
 }
];

const CATCHES = [
 {
  "company": "DefendEye",
  "country": "PL",
  "flag": "🇵🇱",
  "inPipeline": "2026-05-03",
  "public": "2026-08-18",
  "lead": 107,
  "round": "round led by NovaCapital (amount undisclosed) — Sunfish Partners, ff VC, Hard2beat and In-Q-Tel participating",
  "how": "entered from Sunfish Partners' published portfolio and scored 4★; Sunfish later took part in the round. Nothing in the pipeline pointed at the round itself",
  "links": [
   [
    "PR Newswire",
    "https://www.prnewswire.com/news-releases/defendeye-secures-major-investment-led-by-novacapital-to-scale-production-of-the-worlds-first-autonomous-ai-drone-designed-for-first-responders-302853581.html"
   ],
   [
    "Dealroom",
    "https://app.dealroom.co/news/feed/defendeye-raises-funding-led-by-novacapital-to-scale-autonomous-ai-drone-for-first-responders"
   ]
  ]
 },
 {
  "company": "BOOKR Kids",
  "country": "HU",
  "flag": "🇭🇺",
  "inPipeline": "2026-05-14",
  "public": "2026-08-24",
  "lead": 102,
  "round": "€6.1M Series A led by TCEE Fund IV (3TS Capital Partners)",
  "how": "entered from a curated Hungarian startup report and scored 4★ at entry; no signal before the announcement",
  "links": [
   [
    "BOOKR",
    "https://bookrclass.com/blog/bookr-secures-6-million-euro-series-a-transaction/"
   ],
   [
    "The Recursive",
    "https://www.therecursive.com/hungarian-edtech-bookr-raises-eur6-1m-series-a-to-expand-global-reach/"
   ],
   [
    "EU-Startups",
    "https://www.eu-startups.com/2026/08/hungarys-bookr-kids-closes-e6-1-million-series-a-for-global-edtech-expansion"
   ]
  ]
 },
 {
  "company": "grid.online",
  "country": "CZ",
  "flag": "🇨🇿",
  "inPipeline": "2026-04-14",
  "public": "2026-06-22",
  "lead": 69,
  "round": "€4M round — J&T Ventures participating",
  "how": "entered from J&T Ventures' published portfolio, scored 0★ at the time; J&T later took part in the round",
  "links": [
   [
    "Tech.eu",
    "https://tech.eu/2026/06/22/czech-logistics-startup-grid-online-lands-4m-after-growing-deliveries-10-in-a-year/"
   ],
   [
    "EU-Startups",
    "https://www.eu-startups.com/2026/06/with-almost-2000-active-couriers-grid-online-raises-e4-million-to-expand-shared-last-mile-delivery-network"
   ]
  ]
 },
 {
  "company": "Oxylabs",
  "country": "LT",
  "flag": "🇱🇹",
  "inPipeline": "2026-06-13",
  "public": "2026-07-09",
  "lead": 26,
  "round": "$130M from Warburg Pincus at $3.6B — first-ever outside round",
  "how": "tracked before its first-ever outside round, counted from the first clean record (an April record carries a wrong description, so it does not count)",
  "links": [
   [
    "SiliconANGLE",
    "https://siliconangle.com/2026/07/09/web-data-scraping-infrastructure-startup-oxylabs-reels-130m-first-ever-funding-round/"
   ],
   [
    "TFN",
    "https://techfundingnews.com/oxylabs-130m-warburg-pincus-3-6b-valuation/"
   ]
  ]
 },
 {
  "company": "BirdyChat",
  "country": "LV",
  "flag": "🇱🇻",
  "inPipeline": "2026-04-15",
  "public": "2026-05-07",
  "lead": 22,
  "round": "€1.7M round",
  "how": "entered from Change Ventures' published portfolio; one news item the day before the round, no rescore",
  "links": [
   [
    "Arctic Startup",
    "https://arcticstartup.com"
   ],
   [
    "Mam Startup",
    "https://mamstartup.pl"
   ]
  ]
 },
 {
  "company": "Kodesage",
  "country": "HU",
  "flag": "🇭🇺",
  "inPipeline": "2026-05-14",
  "public": "2026-06-04",
  "lead": 21,
  "round": "$6.6M seed led by VentureFriends",
  "how": "entered from a curated Hungarian report that already listed an earlier €2.3M round, scored 4★ at entry",
  "links": [
   [
    "Tech.eu",
    "https://tech.eu/2026/06/04/kodesage-raises-66m-for-ai-powered-legacy-software-modernisation/"
   ],
   [
    "BBJ",
    "https://bbj.hu/business/tech/innovation/hungarian-founded-kodesage-raises-usd-6-6-mln-to-modernize-legacy-enterprise-software/"
   ]
  ]
 },
 {
  "company": "TAPAYA",
  "country": "CZ",
  "flag": "🇨🇿",
  "inPipeline": "2026-04-13",
  "public": "2026-04-29",
  "lead": 16,
  "round": "funding event",
  "how": "entered from a job listing; no signal before the announcement",
  "links": []
 },
 {
  "company": "DesignVerse",
  "country": "RO",
  "flag": "🇷🇴",
  "inPipeline": "2026-05-04",
  "public": "2026-05-13",
  "lead": 9,
  "round": "$5.5M seed — the tracked investor joined the round",
  "how": "entered from Underline Ventures' published portfolio; Underline later took part in the round",
  "links": [
   [
    "Tech.eu",
    "https://tech.eu/2026/05/13/romanian-designverse-raises-55m-to-modernise-legacy-enterprise-software/"
   ],
   [
    "Romania Insider",
    "https://www.romania-insider.com/design-verse-seed-round-may-2026"
   ]
  ]
 }
];
