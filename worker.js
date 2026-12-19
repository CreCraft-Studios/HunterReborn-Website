const PATHS = [
    /^\/$/,
    /^\/news$/,
    /^\/news\/[0-9_-]+$/,
    /^\/store\/item\/\d+$/,
    /^\/store\/\d+$/,
    /^\/privacy$/,
    /^\/terms$/
];

function isValidPath(path) {
    return PATHS.some(route => route.test(path));
}

function throw404() {
    return new Response("Page not found", {
        status: 404,
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "X-Robots-Tag": "noindex"
        }
    });
}

function throw500() {
    return new Response("Server error", {
        status: 500,
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "X-Robots-Tag": "noindex"
        }
    });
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

async function getSitemap() {
    let template = `<?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/</loc>
                <priority>1.0</priority>
            </url>
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/privacy</loc>
                <lastmod>2026-12-14</lastmod>
                <priority>0.6</priority>
            </url>
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/terms</loc>
                <lastmod>2026-12-15</lastmod>
                <priority>0.6</priority>
            </url>
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/news</loc>
            </url>
    `;
    try {
        const newsResponse = await fetch("https://news-hr.crecraftstudios.com/main.json");
        if (newsResponse.ok) {

            const news = await newsResponse.json();
            news.forEach(n => {
                template += `
                <url>
                    <loc>https://hunterreborn.crecraftstudios.com/news/${n.link}</loc>
                    <lastmod>${n.link}</lastmod>
                </url>
            `;
            });
        }
    } catch (err) {
        console.error("[SITEMAP] Failed to load news so returned sitemap without news articles", err);
    }

    template += "</urlset>";
    return template.trimStart();
}

async function getNews(html, path) {
    try {
        const mainNewsResponse = await fetch("https://news-hr.crecraftstudios.com/main.json");
        if (!mainNewsResponse.ok)
            return;

        const newsData = await mainNewsResponse.json();
        let final_html = "";

        if (/^\/news\/[0-9_-]+$/.test(path)) {
            const news_template = `
                <div class="row">
                    <p class="news">{DATE}</p>
                    <div class="news">{TEXT}</div>
                </div>
            `;

            const newsUrl = path.split("/")[2];
            const newsReponse = await fetch(`https://news-hr.crecraftstudios.com/posts/${newsUrl}.json`);
            if (!newsReponse.ok)
                return false;

            const news_json_selected = await newsReponse.json();

            const article = newsData.find(n => n.link == newsUrl);
            if (!article)
                return false;

            final_html = news_template.replaceAll("{DATE}", article.date)
                .replaceAll("{TEXT}", news_json_selected.text);

            html.on("#container-news", {
                element(e) {
                    e.setInnerContent(final_html, { html: true })
                    e.setAttribute("class", "pre-loaded");
                }
            })
                .on("title", {
                    element(e) {
                        e.setInnerContent(`${article.title} • Hunter Reborn | theHunter Classic`);
                    }
                })
                .on("#news-title-main", {
                    element(e) {
                        e.setInnerContent(article.title);
                        e.setAttribute("class", "hr-menu-title news-title news");
                    }
                });

            showMenu(html, "menu-news");
        } else {
            const all_news_template = `
                <a class="news-item" href="/news/{LINK}">
                    <div class="row">
                        <hr>
                        <p class="news-title news">{TITLE}</p>
                        <p class="news">{DATE}</p>
                        <div class="news">{TEXT}</div>
                    </div>
                </a>
            `;

            let parent = "<div>";
            newsData.forEach(n => {
                parent += all_news_template.replaceAll("{LINK}", n.link)
                    .replaceAll("{DATE}", n.date)
                    .replaceAll("{TEXT}", n["short-text"])
                    .replaceAll("{TITLE}", n.title);
            });
            parent += "</div>";

            showMenu(html, "menu-news");

            html.on("#container-news", {
                element(e) {
                    e.setInnerContent(parent, { html: true });
                    e.setAttribute("class", "pre-loaded");
                }
            })
                .on("title", {
                    element(e) {
                        e.setInnerContent("News • Hunter Reborn | theHunter Classic");
                    }
                })
                .on("#news-title-main", {
                    element(e) {
                        e.setInnerContent("LATEST NEWS");
                        e.setAttribute("class", "hr-menu-title");
                    }
                });
        }

        return true;
    } catch (err) {
        console.error(`[NEWS] Failed to generate news:`, err);
        return false;
    }
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        url.hash = "";
        url.search = "";

        if (url.pathname === "/sitemap.xml") {
            return new Response(await getSitemap(), {
                headers: {
                    "Content-Type": "application/xml; charset=UTF-8"
                }
            });
        }

        const isNav = request.method === "GET" && request.headers.get("Accept")?.includes("text/html");
        if (isNav && !isValidPath(url.pathname))
            return throw404();

        const response = await env.ASSETS.fetch(request);
        if (!response.ok)
            return response;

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

        switch (path) {
            case "news":
                hideMenu(HTML);
                if (!await getNews(HTML, url.pathname))
                    return throw404();
                break;

            case "terms":
                hideMenu(HTML);
                showMenu(HTML, "menu-terms");
                HTML.on("title", {
                    element(e) {
                        e.setInnerContent("Terms of Use • Hunter Reborn | theHunter Classic");
                    }
                });
                break;
            case "privacy":
                hideMenu(HTML);
                showMenu(HTML, "menu-privacy")
                HTML.on("title", {
                    element(e) {
                        e.setInnerContent("Privacy Policy • Hunter Reborn | theHunter Classic");
                    }
                });
                break;
        }

        return HTML.transform(response);
    }
}