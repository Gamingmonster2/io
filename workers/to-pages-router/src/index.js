const PAGES_ORIGIN = "https://io-to.pages.dev";

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    const host = incoming.hostname.toLowerCase().replace(/:\d+$/, "");
    const params = new URLSearchParams(incoming.search);

    let targetPath = incoming.pathname;

    if (host === "f.to.com.ly" && incoming.pathname === "/") {
      params.set("app", "f");
    } else if (host === "p.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/p/";
    } else if (host === "g.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/g/";
    } else if (host === "h.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/h/";
    } else if (host === "a.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/a/";
    } else if (host === "n.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/n/";
    } else if (host === "i.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/i/";
    } else if (host === "r.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/r/";
    } else if (host === "t.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/t/";
    } else if (host === "v.to.com.ly" && incoming.pathname === "/") {
      targetPath = "/legacy/v/";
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
