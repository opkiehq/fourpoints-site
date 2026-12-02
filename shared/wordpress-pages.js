// Loads a site's imported WordPress pages and partials for its catch-all
// route. Each site's src/pages/[...slug].astro calls this with its own
// import.meta.glob results, since globs must be literal in each file.

/** @returns Astro static paths, one per page not listed in site.dropPages */
export function wordpressPaths({ site, metas, bodies }) {
  const drop = new Set(site.dropPages ?? []);
  return Object.entries(metas)
    .map(([file, page]) => ({ page, body: bodies[file.replace(/\.json$/, '.html')] }))
    .filter(({ page }) => !drop.has(page.path))
    .map(({ page, body }) => ({
      params: { slug: page.path.replace(/^\/|\/$/g, '') || undefined },
      props: { page, body },
    }));
}
