export default {
    async fetch(request, env) {
        const response = await env.ASSETS.fetch(request);

        const type = response.headers.get("Content-Type") || "";

        if (!type.includes("text/html"))
            return response;

        const url = new URL(request.url);
        url.hash="";
        url.search="";

        const HTML = new HTMLRewriter()
        .on('link[rel="canonical"]', {
            element(element) {
                element.setAttribute("href", url.href);
            }
        })
        .on('meta[property="og:url"]', {
            element(element) {
                element.setAttribute("content", url.href);
            }
        });

        return HTML.transform(response);
    }
}