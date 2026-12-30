# CiteLocal

CiteLocal is an AI search visibility desk for local businesses. It shows whether ChatGPT, Perplexity, Google AI Overviews / AI Mode, and Gemini recommend a neighborhood business or its competitors, which sources those answers cite, why the business is missing, and a weekly fix list that a person still approves.

**Live demo:** https://shelly6243346.github.io/citelocal/

![CiteLocal landing page](docs/landing.png)

![CiteLocal sample app overview](docs/app.png)

## Pain point

More customers now ask an AI assistant “who’s the best dentist, plumber, med spa, or HVAC tech near me?” Enterprise products such as Profound and Peec AI help large brands watch those answers. A local owner usually cannot see whether the engines name the business, a competitor, or nobody nearby — or which Google Business Profile, Yelp, Reddit, directory, website, or news sources shaped the reply.

## Target users

- Independent local businesses: dentists, med spas, plumbers, HVAC companies, law firms, salons, and restaurants
- Office managers who maintain listings, reviews, and service pages
- Agencies that manage AI visibility for local clients

## Why it's fundable now

AI-search visibility is already attracting large rounds and platform attention, while generic GEO tools are being squeezed from above:

- Profound raised a $180M Series D at a $1.8B valuation on September 15, 2026: [GlobeNewswire](https://www.globenewswire.com/news-release/2026/09/15/3362180/0/en/profound-raises-180m-series-d-at-18b-valuation-to-build-the-ai-platform-for-marketing-teams.html)
- Peec AI raised a $21M Series A to help brands win in AI search (November 2025): [TechCrunch](https://techcrunch.com/2025/11/17/as-consumers-ditch-google-for-chatgpt-peec-ai-raises-21m-to-help-brands-adapt/)
- Digiday (December 30, 2026), citing Pew: as of June 2026, 42% of U.S. adults use AI tools to find information. OpenAI and Google are launching their own AI visibility tools for brands, squeezing generic GEO tools — a reason to go vertical on local businesses: [Digiday](https://digiday.com/media-buying/openai-and-googles-ai-visibility-tools-cloud-geo-cottage-industrys-future/)
- GitHub trend: [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (marketing skills for AI agents, including AI SEO) is trending today.

CiteLocal’s wedge is the local prompt, the local competitor set, and a weekly fix list an owner can actually run.

## How to run

No build step, backend, API keys, or network calls are required.

1. Clone or download this repository.
2. Open `index.html` in a browser, or serve the folder with any static server.
3. Use **Open the app** or **Try the demo** to reach `app/index.html`.

GitHub Pages: publish the `main` branch from the repository root. All links are relative, so the same files work from a local folder and from `https://shelly6243346.github.io/citelocal/`.

The demo stores waitlist entries and app state in `localStorage`. Use **Reset sample data** in the app to restore the fictional Austin clinic.

## Features

- Marketing site with hero, problem, features, how it works, sample report preview, hypothetical pricing, FAQ, and waitlist
- Privacy and Terms placeholder pages
- Demo app with onboarding for a sample business (Bluebonnet Family Dental, Austin, TX)
- Overview: AI Visibility Score, share of voice, mention trend chart, per-engine breakdown
- Prompt tracker with add/remove, mentions, rank, and sentiment
- Sources view with citation presence and NAP consistency
- Weekly fix list with impact, effort, status, FAQ copy, LocalBusiness + FAQPage JSON-LD, and a review-request template
- Printable weekly report
- Simulated **Run scan** with clear labeling that results are sample data, not live AI output
- Human approval only — nothing is auto-posted

## Next steps

- Real AI engine querying via APIs
- Google Business Profile integration
- Review platform integrations
- Agency multi-location plan
- Stripe billing
