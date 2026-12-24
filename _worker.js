// Cloudflare Pages supplies the country at the edge. Only a language hint
// crosses the boundary to the Hub, never the IP address or location.
function languageFor(country) {
  if (!/^[A-Z]{2}$/.test(country) || country === "XX") return null;
  switch (country) {
    case "CN": return "zh-Hans";
    case "HK":
    case "MO":
    case "TW": return "zh-Hant";
    case "KR": return "ko";
    case "VN": return "vi";
    default: return "en";
  }
}

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname !== "/locale") return env.ASSETS.fetch(request);
    const headers = new Headers({ "Cache-Control": "private, no-store" });
    const language = languageFor(request.cf?.country);
    if (language) headers.set("Content-Language", language);
    return new Response(null, { status: 204, headers });
  },
};
