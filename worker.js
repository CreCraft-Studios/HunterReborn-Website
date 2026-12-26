import { templates, description } from "./javascript/TEMPLATES";

const PATHS = [
    /^\/$/,
    /^\/news$/,
    /^\/news\/[0-9_-]+$/,
    /^\/store\/item\/\d+$/,
    /^\/store\/\d+$/,
    /^\/privacy$/,
    /^\/terms$/,
    /^\/profile-settings\/avatar$/,
    /^\/profile-settings\/delete$/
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

function addClass(element, className) {
    const classes = (element.getAttribute("class") || "")
    .split(/\s+/)
    .filter(Boolean);

    if (!classes.includes(className))
        classes.push(className);

    element.setAttribute("class", classes.join(" "));
}

function removeClass(element, className) {
    const classes = (element.getAttribute("class") || "")
    .split(/\s+/)
    .filter(c=> c && c!== className);

    element.setAttribute("class", classes.join(" "));
}

function hasClass(element, className) {
    return (element.getAttribute("class") || "").split(/\s+/).includes(className);
}

function hideMenu(html) {
    html.on('section.main-container.menu-selected', {
        element(element) {
            removeClass(element, "menu-selected")
            element.setAttribute("style", "display:none;");
        }
    });
}

function showMenu(html, id) {
    html.on(`#${id}`, {
        element(e) {
            addClass(e, "menu-selected");
            e.setAttribute("style", "display: block;");
        }
    });
}

function insertTemplate(html, id, template, description = null) {
    html.on(`#${id}`, {
        element(e) {
            e.setInnerContent(template,{html:true});
            addClass(e, "pre-loaded");
        }
    });

    if (description != null) {
        html.on('meta[property="og:description"]', {
            element(e) {
                e.setAttribute("content", description);
            }
        })
            .on('meta[name="description"]', {
                element(e) {
                    e.setAttribute("content", description);
                }
            });
    }
}

function setTitle(html, text) {
    html.on("title", {
        element(e) {
            e.setInnerContent(text);
        }
    })
        .on('meta[property="og:title"]', {
            element(e) {
                e.setAttribute("content", text);
            }
        });
}

async function getSitemap() {
    let template = `<?xml version="1.0" encoding="UTF-8"?>
        <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/</loc>
                <lastmod>2026-12-23</lastmod>
                <priority>1.0</priority>
            </url>
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/privacy</loc>
                <lastmod>2026-12-23</lastmod>
                <priority>0.5</priority>
            </url>
            <url>
                <loc>https://hunterreborn.crecraftstudios.com/terms</loc>
                <lastmod>2026-12-23</lastmod>
                <priority>0.5</priority>
            </url>
    `;
    try {
        const newsResponse = await fetch("https://news-hr.crecraftstudios.com/main.json");
        const dates = [];

        if (newsResponse.ok) {

            const news = await newsResponse.json();
            news.forEach(n => {
                template += `
                <url>
                    <loc>https://hunterreborn.crecraftstudios.com/news/${n.link}</loc>
                    <lastmod>${n.link}</lastmod>
                </url>
            `;

                dates.push(n.link);
            });
        }

        if (dates.length > 0) {
            const newestDate = dates.reduce((newest, current) =>
                current > newest ? current : newest
            );
            template += `
                <url>
                    <loc>https://hunterreborn.crecraftstudios.com/news</loc>
                    <lastmod>${newestDate}</lastmod>
                    <priority>0.7</priority>
                </url>
            `;
        } else {
            template += `
            <url>
                    <loc>https://hunterreborn.crecraftstudios.com/news</loc>
                    <priority>0.7</priority>
                </url>
            `;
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
            return false;

        const newsData = await mainNewsResponse.json();
        let news_html = "";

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

            news_html = news_template.replaceAll("{DATE}", article.date)
                .replaceAll("{TEXT}", news_json_selected.text);

            const final_html = templates.NEWS_WORKER_ARTICLE.replaceAll("{CONTENT}", news_html)
            .replaceAll("{TITLE}", article.title);

            setTitle(html, `${article.title} • Hunter Reborn | theHunter Classic Revival`);
            insertTemplate(html, "menu-news", final_html, article["short-text"]);
            showMenu(html, "menu-news");

            const article_ld = templates.JSON_LD.NEWS_ARTICLE
                .replaceAll("{URL}", `https://hunterreborn.crecraftstudios.com${path}`)
                .replaceAll("{NAME}", `${article.title} • Hunter Reborn | theHunter Classic Revival`)
                .replaceAll("{DESCRIPTION}", article.plain_text)
                .replaceAll("{PUBLISH-DATE}", article.link);
            insertTemplate(html, "json-ld", article_ld, null);

            html.on(`meta[property="og:type"]`, {
                element(e) {
                    e.setAttribute("content", "article");
                }
            });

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

            const full_news_html = templates.NEWS_WORKER_LATEST.replaceAll("{CONTENT}", parent);
            insertTemplate(html, "menu-news", full_news_html, description.NEWS);
            setTitle(html, "News • Hunter Reborn | theHunter Classic Revival");
            showMenu(html, "menu-news");

            const news_ld = templates.JSON_LD.OTHER
                .replaceAll("{URL}", `https://hunterreborn.crecraftstudios.com${path}`)
                .replaceAll("{TYPE}", "CollectionPage")
                .replaceAll("{NAME}", "News • Hunter Reborn | theHunter Classic Revival")
                .replaceAll("{DESCRIPTION}", description.NEWS);
            insertTemplate(html, "json-ld", news_ld, null);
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
                //insertTemplate(HTML, "menu-news", templates.NEWS_WORKER, null);

                if (!await getNews(HTML, url.pathname))
                    return throw404();
                break;

            case "terms":
                hideMenu(HTML);
                showMenu(HTML, "menu-terms");
                setTitle(HTML, "Terms of Use • Hunter Reborn | theHunter Classic Revival");
                insertTemplate(HTML, "menu-terms", templates.TERMS, description.TERMS);

                const term_ld = templates.JSON_LD.OTHER
                    .replaceAll("{URL}", url)
                    .replaceAll("{TYPE}", "WebPage")
                    .replaceAll("{NAME}", "Terms of Use • Hunter Reborn")
                    .replaceAll("{DESCRIPTION}", description.TERMS);
                insertTemplate(HTML, "json-ld", term_ld, null);

                break;
            case "privacy":
                hideMenu(HTML);
                showMenu(HTML, "menu-privacy");
                setTitle(HTML, "Privacy Policy • Hunter Reborn | theHunter Classic Revival")
                insertTemplate(HTML, "menu-privacy", templates.PRIVACY, description.PRIVACY);

                const privacy_ld = templates.JSON_LD.OTHER
                    .replaceAll("{URL}", url)
                    .replaceAll("{TYPE}", "WebPage")
                    .replaceAll("{NAME}", "Privacy Policy • Hunter Reborn")
                    .replaceAll("{DESCRIPTION}", description.PRIVACY);
                insertTemplate(HTML, "json-ld", privacy_ld, null);

                break;

            case "profile-settings":
            case "store":

                HTML.on('meta[name="robots"]', {
                    element(e) {
                        e.setAttribute("content", "noindex, nofollow");
                    }
                });

                setTitle(HTML, "Hunter Reborn | theHunter Classic Revival");

                break;
            default:
                insertTemplate(HTML, "menu-feed", templates.FEED, description.FEED);
                setTitle(HTML, "Hunter Reborn | theHunter Classic Revival");
                showMenu(HTML, "menu-feed");

                const feed_ld = templates.JSON_LD.HOME
                    .replaceAll("{TYPE}", "SoftwareApplication")
                    .replaceAll("{NAME}", "Hunter Reborn | theHunter Classic Revival")
                    .replaceAll("{DESCRIPTION}", description.FEED)
                    .replaceAll("{DIS-DESCRIPTION}", "An unofficial community preservation project recreating and maintaining theHunter Classic experience.")
                    .replaceAll("{URL}", url);
                insertTemplate(HTML, "json-ld", feed_ld, null);
        }

        return HTML.transform(response);
    }
}