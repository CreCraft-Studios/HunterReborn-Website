export default {
    async fetch(request, env) {
        const response = await env.ASSETS.fetch(request);

        const type = response.headers.get("Content-Type") || "";

        if (!type.includes("text/html"))
            return response;

        const url = new URL(request.url);
        url.hash="";
        url.search="";

        const path = (url.pathname.replace(/^\//, "").split("/")[0]).toLowerCase();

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

        if (path=="news") {
            HTML.on('section.main-container.menu-selected', {
                element(element) {
                    element.removeAttribute("class");
                    element.setAttribute("class", "main-container container-xl");
                    element.setAttribute("style", "display:none;");
                }
            })
            .on("#menu-news", {
                element(e) {
                    e.removeAttribute("class");
                    e.setAttribute("class", "main-container container-xl menu-selected");
                    e.setAttribute("style", "display:block;");
                }
            })
        }

        return HTML.transform(response);
    }
}