# Experience

Cards for past roles, each opening its own page.

## Sub-features

- `experience-cards`: one card per entry in `projectIds`.
- `experience-open`: a card opens `/project/<id>`.
- `experience-direct`: the same address works when loaded directly.

## How to get to it (user POV)

- Scroll to Experience or use the header link, then click a card.
- Open a shared `/project/<id>` link.

## Driving it with drive

Preconditions: Doctor passes.

- **Cards.** `drive cards --section projects`. Headings list every role.
- **Open.** `drive open --section projects --click 'a[href="/project/nagarik"]'`. `url` ends in `/project/nagarik` and headings include `What I did`.
- **Direct.** `drive direct --path /project/nagarik`. Same headings.

## Gotchas

- A new role needs an entry in `projectIds`, both locale files and both preview lists.
- Static project pages exist only after `npm run build`, in `dist/project/`.
