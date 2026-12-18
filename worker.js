const PATHS = [
    /^\/$/,
    /^\/news$/,
    /^\/news\/[0-9_-]+$/,
    /^\/store\/item\/\d+$/,
    /^\/store\/d+$/,
    /^\/privacy$/,
    /^\/terms$/
];

function isValidPath(path) {
    return PATHS.some(route => route.test(path));
}

function hideMenu(html) {
    html.on('section.main-container.menu-selected', {
                    element(element) {
                        element.setAttribute("class", "main-container container-xl");
                        element.setAttribute("style", "display:none;");
                    }
                });
}

function showMenu(html, id) {
    html.on(`#${id}`, {
                    element(e) {
                        e.setAttribute("class", "main-container container-xl menu-selected");
                        e.setAttribute("style", "display: block;");
                    }
                });
}

async function getNews(html) {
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

                showMenu(html, "menu-news");
                
                html.on("#container-news", {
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

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        url.hash="";
        url.search="";

        const isNav = request.method === "GET" && request.headers.get("Accept")?.includes("text/html");
        if (isNav && !isValidPath(url.pathname)) {
            return new Response("Page not found",{
                status: 404,
                headers: {
                    "Content-Type": "text/plain; charset=utf-8",
                    "X-Robots-Tag": "noindex"
                }
            });
        }

        const response = await env.ASSETS.fetch(request);
        if (!response.ok)
            return response;

        const type = response.headers.get("Content-Type") || "";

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

        switch(path) {
            case "news":
                hideMenu(HTML);
                await getNews(HTML);
                break;
            
            case "terms":
                hideMenu(HTML);
                showMenu(HTML, "menu-terms");
                break;
            case "privacy":
                hideMenu(HTML);
                showMenu(HTML, "menu-privacy")
                break;
        }

        return HTML.transform(response);
    }
}