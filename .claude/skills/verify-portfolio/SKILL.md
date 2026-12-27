---
name: verify-portfolio
description: Drive the portfolio site (Vue + three.js, web UI) in headless Firefox and capture proof. Use after any change to the 3D scenes, page sections, project pages, translations or links, or when asked to screenshot or verify the site.
---

# Verify the portfolio

The surface is one web page with a scroll-driven 3D scene, plus `/project/<id>` pages. There is no backend, login or seed data. Run everything from the repo root.

## Launch

- A server is often already running on port 3000 (`strictPort`). The site is read-only, so reuse it: run Doctor first.
- If port 3000 is free, start your own in the background: `node_modules/.bin/vite --port 5199 --strictPort --host 127.0.0.1`, then pass `--base http://127.0.0.1:5199` to every drive. It is ready when Doctor passes.
- Dependencies missing: ask the user to run `pnpm install`.

## Doctor

`curl -sf http://localhost:3000/ | grep -q "Pratik Neupane" && echo ok`

Anything else on that port is not this app. Do not drive it.

## Drive

`node .claude/skills/verify-portfolio/drive.mjs <name> [--path /] [--section <id>] [--click "<css>"] [--size 1500x900] [--base <url>]`

- `--section` is `about`, `projects`, `writing` or `contact`. Omit it for the hero.
- `--click` scrolls the target into view and sends a real pointer click.
- It needs Node 22+ and Firefox, takes about 15 seconds, and exits 1 on any browser error.
- Each run has its own profile and port, so up to three can run at once.

## Evidence

- `.verify/<name>.png` and `.verify/<name>.json` (URL, headings, links, errors). The folder is gitignored.
- Open the PNG. A clean JSON does not prove the 3D scene looks right.
- For a visual change, capture 1500x900 and 390x844. Side objects leave the frame on phones.
- For a click, check the resulting `url` and `headings`, not only the picture.
- Always finish with `npm run build`: it type-checks and writes the project pages, sitemap and JSON-LD, which the dev server never does.

## Cleanup

The helper removes its own browser and profile. Stop only a server you started. Keep `.verify/`.

## Features

Read [features/README.md](features/README.md) first.
