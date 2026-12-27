# Writing and contact links

Article cards and the social icons that take visitors off the site.

## Sub-features

- `writing-card`: the card opens the original article.
- `writing-medium`: the button opens the Medium copy.
- `contact-social`: mail, GitHub, LinkedIn and X.

## How to get to it (user POV)

- Scroll to Writing or Contact, or use the header links.

## Driving it with drive

Preconditions: Doctor passes.

- **Writing.** `drive writing --section writing`. `links` contains each `url` and `mediumUrl` from `src/content/writing.ts`.
- **Contact.** `drive contact --section contact`. `links` contains every `url` from `src/content/social.ts`.

## Gotchas

- These links open a new tab, so check `links` instead of clicking.
- `PreviewCard.vue` uses `social[0]` for "Start a new project". Keep mail first.
