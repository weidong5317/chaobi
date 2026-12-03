export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = "https://www.okx.com" + url.pathname + url.search;
    const resp = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0" } });
    const body = await resp.text();
    return new Response(body, {
      status: resp.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store"
      }
    });
  }
}
