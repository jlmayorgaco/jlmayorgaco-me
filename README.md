# JLMT LAB

Jorge Luis Mayorga Taborda’s research and engineering portfolio connects work in distributed control, robotics, embedded systems and power-system estimation. The main display pairs a sample from OpenFreqBench with the project and its benchmark paper. The academic archive, engineering portfolio and two CV views provide entry points for research collaborators and engineering teams.

The documented research goal is a 2027 PhD in Japan focused on distributed control, graph LQR and multi-agent robotics.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`, then `npm run preview` to serve that build locally. Run `npm run test:bot` for the bot test suite.

## Where to make changes

| Area | Source |
| --- | --- |
| Projects, papers, lab notes, blog posts and tutorials | [Content collections](src/content/) and [schemas](src/content.config.ts) |
| Routes and page structure | [Astro pages](src/pages/) and [layouts](src/layouts/) |
| Homepage modules and experiment display | [Home components](src/components/home/) |
| Dashboard samples and configuration | [Data files](src/data/datalab/) and [module registry](src/lib/datalab/registry.ts) |
| Site identity, navigation and contact links | [Site configuration](src/lib/config.ts) |
| Design tokens and industrial panel styles | [Styles](src/styles/) and [design brief](AGENTS.md) |
| Literature curation | [TypeScript bot](scripts/bot/) and [pipeline](src/lib/pipeline/) |

Astro builds the portfolio pages from the collections. React handles the interactive terminal and Data Lab. The curation bot uses Gemini and Telegram for classification, editorial review and drafting. Its deployment is configured separately in the [bot workflow](.github/workflows/bot.yml).

## Public website

Build with `npm ci` and `npm run build`. The production URL defaults to the Vercel site. Set `PUBLIC_SITE_URL` when the custom domain is connected and rebuild to update canonical URLs, RSS, robots.txt and the sitemap.

To refresh the public CVs, build the Fullstack and Robotics/Electronics ATS editions in the career repository, then run `python scripts/sync-public-cv.py ../jlmayorga-cv` here with PyYAML and LuaLaTeX installed. Review the generated `public/cv/` PDFs and the public JSON before publishing. Ordinary site builds use the checked-in public files.
