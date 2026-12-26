import { templates } from "./TEMPLATES.js";

HR.pages = new Map();
HR.pages.set("feed", { id: "menu-feed", template: templates.FEED, needAccount:false });
HR.pages.set("hunt", { id: "menu-hunt", template: templates.HUNT, needAccount:false });
HR.pages.set("store", { id: "menu-store", template: templates.STORE, needAccount:false });
HR.pages.set("news", { id: "menu-news", template: templates.NEWS, needAccount:false });
HR.pages.set("terms", { id: "menu-terms", template: templates.TERMS, needAccount:false });
HR.pages.set("privacy", { id: "menu-privacy", template: templates.PRIVACY, needAccount:false});
HR.pages.set("profile-settings", { id: "menu-profile-settings", template: templates.PROFILE_SETTINGS, needAccount:true });

function initPage(parentPath) {
    console.log(`Call initPage for path: ${parentPath}`);
    const obj = HR.pages.get(parentPath) ?? HR.pages.get("feed");
    if (obj != null) {
        const dom = document.getElementById(obj.id);
        if (dom && !dom.classList.contains("loaded") && !dom.classList.contains("pre-loaded")) {
            if (obj.needAccount) {
                HR.navigate("/");
                return;
            }

            console.log(`Inserting template for path: ${parentPath}`);
            dom.innerHTML = obj.template;
            dom.classList.add("loaded");
            console.log("Template inserted");
        }
    }
}

HR.navigate = function (path, push = true) {
    if (push)
        history.pushState({}, "", path);

    const parent = path.replace(/^\//, "").split("/")[0];
    initPage(parent);

    window.dispatchEvent(new CustomEvent("pathChanged", {
        detail: {
            path: path,
            parent: parent,
            id: HR.pages.get(parent)?.id ?? null
        }
    }));
};

(async function () {
    function handleSettings(detail) {
        document.title = "Hunter Reborn • Keep the hunt alive | theHunter Classic";
        const path = detail.path.replace(/^\//, "").split("/")[1] ?? null;
        if (path != null) {
            const holder = document.getElementById("profile-settings-holder");
            const currentlySelected = holder.querySelector("a.ps-toolbar-button.selected");
            if (currentlySelected)
                currentlySelected.classList.remove("selected");


            const cat = holder.querySelector(`a.ps-toolbar-button.ps-${path}`);
            if (!cat)
                return;

            cat.classList.add("selected");

            const currentlySelectedHolder = holder.querySelector("div.ps-holder.selected");
            if (currentlySelectedHolder) {
                currentlySelectedHolder.classList.remove("selected");
                currentlySelectedHolder.style.display = "none";
            }

            const newHolder = holder.querySelector(`div.ps-holder.${path}`);
            if (!newHolder)
                return;

            newHolder.classList.add("selected");
            newHolder.style.display = "block";
        }
    }

    const mainNewsCache = new Map();
    const newsCache = new Map();

    async function loadNews(detail) {
        try {
            const newsContainer = document.getElementById("container-news");
            const news_text = document.getElementById("news-title-main");
            const path = detail.path;

            if (mainNewsCache.size < 1) {
                const mainResponse = await fetch(`${HR.urls.news}/main.json`);
                const mainJson = await mainResponse.json();
                mainJson.forEach(j => {
                    mainNewsCache.set(j.link, j);
                });
            }

            if (newsContainer.classList.contains("pre-loaded")) {
                newsContainer.classList.remove("pre-loaded");
                return;
            }

            newsContainer.innerHTML = "";
            const load_holder = document.createElement("div");
            const spinner = document.createElement("div");
            spinner.classList.add("spinner-border");
            spinner.setAttribute("style", "width: 100px; height: 100px; color: #f9370d;");
            load_holder.setAttribute("style", "display: flex; justify-content: center;");
            load_holder.appendChild(spinner);
            newsContainer.appendChild(load_holder);

            if (/^\/news\/[0-9_-]+$/.test(path)) {
                const newsUrl = path.split("/")[2];
                if (!newsCache.has(newsUrl)) {
                    const newsReponse = await fetch(`${HR.urls.news}/posts/${newsUrl}.json`);
                    const newsJson = await newsReponse.json();
                    newsCache.set(newsUrl, newsJson);
                }
                const n_row = document.createElement("div");
                const n_date = document.createElement("p");
                const n_text = document.createElement("div");

                n_row.classList.add("row");
                n_date.classList.add("news");
                n_text.classList.add("news");

                const _news = mainNewsCache.get(newsUrl);

                n_date.innerText = _news.date;
                n_text.innerHTML = newsCache.get(_news.link).text;

                n_row.appendChild(n_date);
                n_row.appendChild(n_text);

                news_text.innerText = _news.title;
                news_text.classList.add("news-title", "news");

                newsContainer.innerHTML = "";
                newsContainer.appendChild(n_row);
                newsContainer.classList.remove("loaded");
                document.title = `${_news.title} • Hunter Reborn | theHunter Classic`;
            } else {
                news_text.innerText = "LATEST NEWS";
                news_text.classList.remove("news-title", "news");
                const holder = document.createElement("div");
                Array.from(mainNewsCache.values()).slice(0, 20).forEach(n => {
                    const a = document.createElement("a");
                    const row = document.createElement("div");
                    const hr = document.createElement("hr");
                    const title = document.createElement("p");
                    const date = document.createElement("p");
                    const text = document.createElement("P");

                    a.classList.add("news-item");
                    a.href = `/news/${n.link}`;

                    row.classList.add("row");
                    title.classList.add("news-title", "news");
                    title.innerText = n.title;

                    date.classList.add("news");
                    date.innerText = n.date;

                    text.classList.add("news");
                    text.innerHTML = n['short-text'];

                    row.appendChild(hr);
                    row.appendChild(title);
                    row.appendChild(date);
                    row.appendChild(text);
                    a.appendChild(row);
                    holder.appendChild(a);
                });

                newsContainer.innerHTML = "";
                newsContainer.appendChild(holder);
                newsContainer.classList.remove("loaded");
                document.title = "News • Hunter Reborn | theHunter Classic";
            }
        } catch (err) {
            console.error(err);
        }
    }

    async function loadPage(detail) {
        const startPage = detail.parent;
        initPage(startPage);

        const selectedMenu = document.querySelector(".menu-selected");
        const page = detail.id != null ? detail.id : "menu-feed";

        if (startPage == "store")
            await STORE.handleStore();

        if (startPage == "profile-settings")
            handleSettings(detail);

        if (startPage == "news")
            await loadNews(detail);

        if (selectedMenu?.id == page)
            return;

        selectedMenu?.classList.remove("menu-selected");
        if (selectedMenu)
            selectedMenu.style.display = "none";

        let newMenu = document.getElementById(page);
        if (!newMenu || (newMenu.id == "menu-hunt" && !LAUNCHER.isLauncher())) {
            HR.navigate("news");
            return;
        }

        newMenu.classList.add("menu-selected");
        newMenu.style.display = "block";
    }

    window.addEventListener("click", function (e) {
        const link = e.target.closest("a");

        if (!link || link.origin !== this.window.location.origin)
            return;

        if (link.target === "_blank" || link.hasAttribute("download"))
            return;

        e.preventDefault();

        if (link.hasAttribute("data-needs-launcher") && !LAUNCHER.isLauncher()) {
            if (link.hasAttribute("data-redirect-url")) {
                const newUrl = new URL(link.dataset.redirectUrl);
                if (link.origin !== newUrl.origin)
                    this.window.location.href = newUrl.href;
                else HR.navigate(newUrl.pathname);
            }

            return;
        }

        if (link.hasAttribute("data-account-required") && !Profiler.get().isLoggedIn()) {
            this.alert("Need to login first");
            return;
        }

        HR.navigate(link.pathname);
    });

    window.addEventListener("popstate", async function () {
        HR.navigate(window.location.pathname, false);
    });

    window.addEventListener("pathChanged", async function (e) {
        await loadPage(e.detail);
    });

    HR.navigate(window.location.pathname);
})();
