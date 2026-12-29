# Sourish's portfolio

Live at https://sourish.app. Plain HTML, CSS and JavaScript, so there's nothing to install or build. Push to `main` and GitHub Pages updates.

## Change words, links or projects

Edit **`assets/data.js`**. Everything on the home and project pages comes from it. Leave a value empty (`""` or `[]`) and that part disappears.

| To change | Edit in `assets/data.js` |
| --- | --- |
| The two intro lines | `intro` |
| The accent colour | `accent` |
| Email, Discord, social links | `contact` |
| Deck projects and their order | `projects` (first one shows first, keep three to five) |
| Tags under your intro | `chips` |
| The black hole when you click your name | `assets/blackhole.js` (delete its line in `index.html` and "break the site" in `goodbye` to turn it off) |
| "Before you go" links in the footer | `goodbye` |
| Light and dark colours | the top of `assets/site.css` |
| Smaller projects | `archive`, or add `small: true` to a project to move it out of the deck and keep its page |
| Jobs, clubs, dates | `experience` (fill in `when` to show a date) |
| Your photo and bio | `about` |

The résumé is its own page: `resume/index.html`. Its print button also saves a PDF.

## Add a project

1. Take a 1280 × 800 screenshot. Save it in `assets/img` as `my-project.webp` (1600 px wide) and `my-project-small.webp` (480 px wide).
2. Copy a project block in `assets/data.js`. Change every value, including `slug: "my-project"` and `image: "my-project"`.
3. Copy a folder in `work/` and rename it to the slug. In its `index.html`, change `data-project`, the title, the description and the `og:` lines.

## Add a site to "Built sites"

Put the site in its own folder here, like `fallside/`. Then edit the `built-sites` project in `assets/data.js`: add it to `links`, add a screenshot to `shots`, and update the count in `line`, `stickers` and `result`. Fallside's beers, prices and events are in `fallside/source/content.mjs`. Run `node fallside/source/build.mjs` after changing them.

## Stickers

`stickers: ["taco", "take 3"]` uses the drawing called `taco` from `assets/stickers.js` and makes a text label for anything else.

## Try it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
