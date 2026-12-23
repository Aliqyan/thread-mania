# Thread Mania

A gallery of my mom's needlework. [Visit the site](https://aliqyan.github.io/thread-mania/).

Built with [Astro](https://astro.build) and [PhotoSwipe](https://photoswipe.com), with comments by Disqus.

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

## Add a piece

1. Put the photo in `src/assets/pieces`, named after the piece, such as `apple-harvest.png`. Use the largest version you have, since visitors can zoom in.
2. Add an entry to `src/data/pieces.json`. The `slug` must match the file name without its extension. Pieces appear in the order listed.

## Publish

`npm run deploy` builds the site and pushes it to the `gh-pages` branch, which GitHub Pages serves.
