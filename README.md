# Four Points Travel website

The website for [fourpointstravel.pro](https://fourpointstravel.pro), rebuilt from WordPress in December 2026. Preview: https://fourpoints.opkie.workers.dev (hidden from search engines on any address other than fourpointstravel.pro).

## Where things are

| What | Where |
|---|---|
| A page's text and layout | `content/pages/<page>.html` (the home page is `index.html`) |
| A page's title, canonical and head tags | `content/pages/<page>.json` |
| Header, footer and shared styles | `content/partials/` |
| Photos, videos and other files | `public/wp-content/uploads/` |
| Redirects from old addresses | `redirects` in `site.json` |

Each page keeps the address it had on WordPress. A blog post is a page too: `content/pages/<post-slug>.html`.

## Making a change

1. Edit the file on GitHub (the pencil icon) or in a local copy.
2. Commit to `main`. Cloudflare builds and publishes it on its own, usually within a few minutes. If a build fails, the site stays as it was.

To check a change on your own computer first: `npm install`, then `npm run dev`, and open the address it prints.

## Things to keep as they are

- **The six forms** are GoHighLevel embeds (`link.opkie.com`). Keep each `<iframe>` and the `form_embed.js` script, or submissions stop arriving.
- **The home page newsletter form** loads only when a visitor scrolls near it, which keeps the page fast on phones: its iframe has `data-src` instead of `src`, and a small script below it fills that in. Leave both in place.
- **The hero video** on the home page starts after the page has loaded, and its poster image is its first frame.

Questions: Sarah at Opkie.
