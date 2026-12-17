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
            const newsResponse = await fetch("https://news-hr.crecraftstudios.com/main.json"); 
            let newsData = [];
            if (newsResponse.ok)
                newsData = await newsResponse.json();

            let news_html_template = `
            <a href="/news/{LINK}" class="news-item">
                <div class="row">
                    <hr>
                    <p class="news-title" news>{TITLE}</p>
                    <p class="news">{DATE}</p>
                    <p class="news">{TEXT}</p>
                </div>
            </a>`;

            let parent = "<div>";
            newsData.forEach(n=>{
                parent+= news_html_template.replace("{TITLE}", n.title)
                .replace("{DATE}", n.date)
                .replace("{TEXT}", n["short-text"])
                .replace("{LINK}", n.link);
            });
            parent+="</div>";

            HTML.on('section.main-container.menu-selected', {
                element(element) {
                    element.setAttribute("class", "main-container container-xl");
                    element.setAttribute("style", "display:none;");
                }
            })
            .on("#menu-news", {
                element(e) {
                    e.setAttribute("class", "main-container container-xl menu-selected");
                    e.setAttribute("style", "display:block;");
                }
            })
            .on("#container-news", {
                element(e) {
                    e.setInnerContent(parent, {html: true});
                    e.setAttribute("class", "loaded");
                }
            })
            .on("title", {
                element(e) {
                    e.setInnerContent("News | Hunter Reborn • theHunter Classic");
                }
            });
        }

        return HTML.transform(response);
    }
}