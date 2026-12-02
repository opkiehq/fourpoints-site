// Cloudflare Worker shared by every legacy site. Each site's worker/index.js
// calls createSiteWorker(site) with its site.json. It runs before the static
// files and handles, in order:
//   1. redirect hosts (e.g. www) -> the production host (301)
//   2. the site's old-URL redirects from site.json, plus WordPress-only
//      URLs (feeds, wp-admin, wp-login, xmlrpc, REST API) -> home
//   3. everything else from the static build, with:
//      - the trailing-slash redirect made permanent (301), so /about-us ->
//        /about-us/ like WordPress did
//      - noindex on any host that isn't production (workers.dev previews)
//      - a two-year HSTS header on production

const WORDPRESS_ONLY = /^\/(?:wp-admin|wp-login\.php|xmlrpc\.php|wp-json|feed|comments\/feed)(?:\/|$)|\/feed\/?$/;

export function createSiteWorker(site) {
  const redirectHosts = new Set(site.redirectHosts ?? []);
  const redirects = new Map(
    (site.redirects ?? []).map((r) => [normalize(r.source), r]),
  );

  return {
    async fetch(request, env) {
      const url = new URL(request.url);

      if (redirectHosts.has(url.hostname)) {
        url.hostname = site.productionHost;
        return Response.redirect(url.toString(), 301);
      }

      const redirect = redirects.get(normalize(url.pathname));
      if (redirect) {
        const target = new URL(redirect.destination, url);
        target.search = url.search;
        return Response.redirect(target.toString(), redirect.permanent === false ? 302 : 301);
      }
      if (WORDPRESS_ONLY.test(url.pathname)) {
        return Response.redirect(new URL('/', url).toString(), 301);
      }

      let response = await env.ASSETS.fetch(request);

      if (response.status === 307) {
        const location = response.headers.get('Location');
        if (location) response = Response.redirect(new URL(location, url).toString(), 301);
      }

      const out = new Response(response.body, response);
      if (url.hostname !== site.productionHost) {
        out.headers.set('X-Robots-Tag', 'noindex, nofollow');
      } else {
        out.headers.set('Strict-Transport-Security', 'max-age=63072000');
      }
      return out;
    },
  };
}

/** Compare paths without caring about a trailing slash. */
function normalize(path) {
  return path.length > 1 ? path.replace(/\/+$/, '') : path;
}
