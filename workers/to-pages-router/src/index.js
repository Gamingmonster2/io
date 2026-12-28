const PAGES_ORIGIN = "https://io-to.pages.dev";

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const host = incoming.hostname.toLowerCase().replace(/:\d+$/, "");
    const params = new URLSearchParams(incoming.search);

    let targetPath = incoming.pathname;

    const LEGACY_HOSTS = new Set(["a", "g", "h", "i", "n", "p", "r", "s", "t", "u", "v", "coin", "word", "inbox", "whisper"]);
    const sub = host.match(/^([a-z0-9-]+)\.to\.com\.ly$/)?.[1];

    if (sub === "f") {
      if (incoming.pathname === "/") params.set("app", "f");
    } else if (sub && LEGACY_HOSTS.has(sub) && !incoming.pathname.startsWith("/legacy/")) {
      targetPath = `/legacy/${sub}${incoming.pathname === "/" ? "/" : incoming.pathname}`;
    }

    const upstream = new URL(PAGES_ORIGIN + targetPath);
    upstream.search = params.toString();

    const headers = new Headers(request.headers);
    headers.delete("host");

    const proxied = new Request(upstream.toString(), {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "follow",
    });

    return fetch(proxied);
  },
};
