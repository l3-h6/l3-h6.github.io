# Language

The whole site switches between English and Nepali.

## Sub-features

- `language-switch`: the footer button changes every label.

## How to get to it (user POV)

- Scroll to the bottom and choose the button that names the other language.

## Driving it with drive

Preconditions: Doctor passes.

- **Switch.** `drive nepali --section contact --click 'footer button'`. Headings are in Nepali.

## Gotchas

- Article titles stay in English on purpose.
- The choice is kept in `localStorage`; every drive starts with a clean profile.
