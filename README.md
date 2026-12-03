# Intelliwise Games

Small browser games for technical ideas, mostly AI. Planned home: **https://games.theintelliwise.com** (not live yet).

Each game is a toy you can drag, a few scored rounds, and an animated step-by-step walk-through.
It is plain HTML, CSS and JavaScript. There is no build step, no sign-up and no tracking beyond Google Analytics page views.
Scores stay in the browser (`localStorage`).

## What is here

| Path | Game | Tier |
|---|---|---|
| `/softmax/` | Softmax and temperature | Free |
| `/bm25/` | BM25 keyword scoring | Free |
| `/vectors/` | Cosine, dot product, distance | Free |
| `/chunking/` | Chunking for RAG | Free |
| `/tokens/` | Tokens and cost (approximate tokenizer) | Free |
| `/labs/` | Data science labs (built from [edu-games-data-science](https://github.com/vijaykumarjob0701/edu-games-data-science)) | Free |
| `/pro/<slug>/` | Pro games: round 1 only, as a preview | Pro preview |

`catalog.json` lists every game with its tier and URL. The homepage at theintelliwise.com and future tools can read it.

Shared code:

- `assets/site.js`: header, footer, theme, best scores, GA events (`game_view`, `game_complete`) and the round engine
- `assets/sim.js` + `sims/*.json`: the animated walk-throughs
- `assets/site.css`, `assets/sim.css`: styles

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Paths are absolute (`/assets/...`), so serve the repo root as the site root.

## Analytics

Google Analytics 4, same property as blogs.theintelliwise.com (`G-57ZMP2XQLQ`), with `content_group: 'games'`.
In GA4, use the **Hostname** dimension to separate `games.theintelliwise.com` from the other Intelliwise sites, and **Page path** for single games.

## Free and Pro

Pro games live in a private repo. Only round 1 of each Pro game is in this repo, and payment is not switched on yet.

## Licence

Code (`*.js`, `*.css`, HTML structure): MIT, see `LICENSE`.
Game text, questions and walk-through scripts: © Vijay Kumar, all rights reserved.
