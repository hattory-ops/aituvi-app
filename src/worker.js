export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    // 1. Enforce HTTPS and canonical apex (301 redirect http:// and www.aituvi.app -> https://aituvi.app)
    if ((url.protocol === "http:" && (host === "aituvi.app" || host === "www.aituvi.app")) || host === "www.aituvi.app") {
      url.protocol = "https:";
      url.hostname = "aituvi.app";
      return Response.redirect(url.toString(), 301);
    }

    // 2. Serve static asset
    let res = await env.ASSETS.fetch(request);

    // 3. Custom 404 page if not found
    if (res.status === 404) {
      const notFoundUrl = new URL("/404.html", url.origin);
      const nf = await env.ASSETS.fetch(new Request(notFoundUrl, { method: "GET" }));
      res = new Response(nf.body, {
        status: 404,
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    // Clone headers cleanly (no duplicate Cache-Control!)
    const headers = new Headers(res.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    // Single crisp Cache-Control by path
    if (url.pathname.startsWith("/assets/")) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (url.pathname === "/robots.txt" || url.pathname === "/sitemap.xml" || url.pathname === "/llms.txt") {
      headers.set("Cache-Control", "public, max-age=86400");
    } else if (res.status === 404) {
      headers.set("Cache-Control", "no-store");
    } else {
      headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
    }

    if (url.pathname === "/llms.txt") {
      headers.set("Content-Type", "text/plain; charset=utf-8");
    }

    // Prevent indexing on *.workers.dev preview host; enforce HSTS on production aituvi.app
    if (host.endsWith(".workers.dev")) {
      headers.set("X-Robots-Tag", "noindex, nofollow");
    } else if (host === "aituvi.app") {
      headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    }

    return new Response(res.body, {
      status: res.status,
      statusText: res.statusText,
      headers
    });
  }
};
