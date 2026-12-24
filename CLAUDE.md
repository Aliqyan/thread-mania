# Thread Mania

Muba Tapia's needlework portfolio: a static Astro site, live at https://thread-mania.com/.
See `README.md` for running it locally and adding a piece.

## Hosting

| Part | Where | What it does |
|---|---|---|
| Domain and DNS | Hostinger | Points thread-mania.com at GitHub. The yearly renewal is the only bill. |
| Site | GitHub Pages, from the `gh-pages` branch | Serves the built files and provides the HTTPS certificate. |
| Comments | Disqus, shortname `threadmania` | Loads when a visitor scrolls near the bottom. |

There is no server or database.

### Branches

- `master` is the source.
- `gh-pages` is the built site that visitors get. Never edit it by hand; each publish overwrites it.

### Publishing

Pushing to `master` does not change the live site. To publish, run this from an up-to-date `master`:

```bash
npm run deploy
```

It builds into `dist` and pushes that to `gh-pages`. GitHub usually takes a minute or two to show it. To check, compare the live page with the build:

```bash
curl -s "https://thread-mania.com/?$RANDOM" | cmp - dist/index.html && echo live
```

To undo a publish, check out the earlier `master` commit and deploy that. The original 2021 site is `gh-pages` commit `74e6b99`.

### Domain

The address is set in two places that must agree:

- `public/CNAME` tells GitHub Pages which domain to use. It has to be in every build, or the custom domain is dropped.
- `site` in `astro.config.mjs` is used for the canonical link and the share image.

The site is served from the root of the domain, so there is no `base` path. The old address, https://aliqyan.github.io/thread-mania/, forwards to the domain.

DNS records at Hostinger (GitHub Pages' public addresses):

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | aliqyan.github.io |

"Enforce HTTPS" is a setting in the repo under Settings → Pages, not in the code.

### Comments

`src/components/Comments.astro` keeps the original site's Disqus identifier (`thread_mania_main`) and page URL on purpose, so that old comments still show. Don't change them when the address changes. If comments don't load on a new domain, add it to the trusted domains in the Disqus settings.

### Public by default

The repo is public, including its history and the full-size photos. Don't commit anything private.
