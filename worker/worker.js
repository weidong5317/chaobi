export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = "https://www.okx.com" + url.pathname + url.search;
    let body = "", status = 502;
    for (let i = 0; i < 5; i++) {
      if (i > 0) await new Promise(r => setTimeout(r, 700 * i));
      try {
        const resp = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0" } });
        body = await resp.text();
        status = resp.status;
        if (status !== 429 && body.indexOf('"50011"') === -1) break;
      } catch (e) { /* network error: retry */ }
    }
    return new Response(body, {
      status: status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store"
      }
    });
  }
}
