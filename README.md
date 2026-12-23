# Latch & Lintel

A demo website for a home builder, made by [Keres AI](https://keresai.com).

**Live site: https://keres-support.github.io/latch-and-lintel-site/**

Latch & Lintel is a made-up company. The projects, prices and weeks are samples, and nothing typed into the form is sent or saved.

## What it does

- Scroll and you walk up to the front door, through it, into the kitchen and out to the garden.
- Four taps give a price range and a number of weeks, with a small house that draws the room as you pick it.
- Four projects, how the work goes week by week, the studio, and a start page.
- Works on phones and computers, by keyboard, and for people who turn motion off.

## Change it for a real client

1. Words, prices, projects, phone number and address are all in `src/content.mjs`.
2. Pictures are in `docs/media/`. Keep the same file names to swap them.
3. Run `node build.mjs` (Node 18 or newer, nothing to install). It writes the finished pages into `docs/`.
4. Commit. GitHub Pages serves the `docs` folder of the `main` branch.

If the repository gets another name, change `SITE` in `src/content.mjs` first.

To make the form reach an inbox, send the answers from the `submit` handler in `src/estimate.js` to a form service.

## Where things are

| Folder | What is in it |
| --- | --- |
| `src/content.mjs` | All the words and figures |
| `src/pages.mjs` | The page templates |
| `src/walk.js` | The walk through the house |
| `src/estimate.js` | The price estimator and its drawing |
| `src/site.css` | The look |
| `docs/` | The finished site that visitors see |

## Credits

The house pictures and the walk are AI generated. Typefaces are [Besley](https://github.com/indestructible-type/Besley) and [Libre Franklin](https://github.com/impallari/Libre-Franklin), both under the SIL Open Font License.
