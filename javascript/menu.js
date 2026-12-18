HR.pages = new Map();
HR.pages.set("hunt", "menu-hunt");
HR.pages.set("store", "menu-store");
HR.pages.set("news", "menu-news");
HR.pages.set("terms", "menu-terms");
HR.pages.set("privacy", "menu-privacy");
HR.pages.set("profile-settings", "menu-profile-settings");

HR.navigate = function (path) {
    history.pushState({}, "", path);
    const parent = path.replace(/^\//, "").split("/")[0];

    window.dispatchEvent(new CustomEvent("pathChanged", {
        detail: {
            path: path,
            parent: parent,
            id: HR.pages.get(parent) ?? null
        }
    }));
};

(async function () {
    let loadedNews = false;

    const newsCache = new Map();
    let shortNewsCache = null;

    function handleSettings(detail) {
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

    async function loadPage(detail) {
        const startPage = detail.parent;

        const selectedMenu = document.querySelector(".menu-selected");
        const page = detail.id != null ? detail.id : "menu-feed";

        if (startPage == "store")
            await STORE.handleStore();

        if (startPage == "profile-settings")
            handleSettings(detail);

        if (selectedMenu.id == page)
            return;

        selectedMenu.classList.remove("menu-selected");
        selectedMenu.style.display = "none";

        let newMenu = document.getElementById(page);
        if (!newMenu || (newMenu.id == "menu-hunt" && !LAUNCHER.isLauncher())) {
            HR.navigate("news");
            return;
        }

        newMenu.classList.add("menu-selected");
        newMenu.style.display = "block";

        if (startPage == "news") {
            if (detail.path.test(/^\/news\/[0-9_-]+$/)) {

                try {
                    const newsContainer = document.getElementById("container-news");
                    newsContainer.classList.remove("loaded");
                    const news_date = detail.path.substring(6);
                    let newsData;
                    if (newsCache.has(news_date))
                        newsData = newsCache.get(news_date);
                    else {
                        const newsFetch = await fetch(`${HR.urls.news}/posts/${news_date}.json`);
                        newsData = await newsFetch.json();
                        newsCache.set(news_date, newsData);
                    }

                    const n_row = document.createElement("div");
                    const n_title = document.createElement("p");
                    const n_date = document.createElement("p");
                    const n_text = document.createElement("P");

                    n_row.classList.add("row");
                    n_title.classList.add("news-title", "news");
                    n_title.innerText = n.title;
                    n_date.classList.add("news");
                    n_date.innerText = n.date;
                    n_text.classList.add("news");
                    n_text.innerHTML = n['short-text'];

                    n_row.appendChild(n_title);
                    n_row.appendChild(n_date);
                    n_row.appendChild(n_text);
                    newsContainer.innerHTML="";
                    newsContainer.appendChild(n_row);
                } catch (err) {
                    console.error(err);
                    alert("Failed to get news data from server");
                }

            } else if (!loadedNews || !document.getElementById("container-news").classList.contains("loaded")) {
                try {
                    if (shortNewsCache == null) {
                        const res = await fetch(`${HR.urls.news}/main.json`);
                        shortNewsCache = await res.json();
                    }
                    const news = shortNewsCache;

                    const holder = document.createElement("div");

                    news.slice(0, 20).forEach(n => {
                        const a = document.createElement("a");
                        const row = document.createElement("div");
                        const hr = document.createElement("hr");
                        const title = document.createElement("p");
                        const date = document.createElement("p");
                        const text = document.createElement("P");

                        a.classList.add("news-item");

                        row.classList.add("row");
                        title.classList.add("news-title", "news");
                        title.innerText = n.title;

                        date.classList.add("news");
                        date.innerText = n.date;

                        text.classList.add("news");
                        text.innerHTML = n['short-text'];

                        /*row.addEventListener("click", async ()=>{
                            try {
                                const mod = document.getElementById("modNews");
                                mod.querySelector("h5.news-title").innerText=n.title;
                                mod.querySelector("p.news.date").innerText=n.date;
    
                                if (newsCache.has(n.link))
                                    mod.querySelector("div.news.text").innerHTML=newsCache.get(n.link).text;
                                else {
                                    const newsFetch = await fetch(`${HR.urls.news}/posts/${n.link}.json`);
                                    const newsData = await newsFetch.json();
                                    newsCache.set(n.link, newsData);
                                    mod.querySelector("div.news.text").innerHTML=newsData.text;
                                }
    
                                const popup = document.getElementById("modNews");
                                const modal = bootstrap.Modal.getOrCreateInstance(popup);
                                modal.show();
                            } catch(err) {
                                console.error(err);
                                alert("Failed to get news data from server");
                            }
                        });*/

                        row.appendChild(hr);
                        row.appendChild(title);
                        row.appendChild(date);
                        row.appendChild(text);
                        holder.appendChild(row);
                    });
                    const newsHolder = document.getElementById("container-news");
                    newsHolder.innerHTML = "";
                    newsHolder.appendChild(holder);

                    loadedNews = true;
                } catch (err) {
                    console.error(err);
                }
            }
        }
    }

    window.addEventListener("click", function (e) {
        const link = e.target.closest("a");

        if (!link)
            return;

        if (link.origin !== this.window.location.origin)
            return;

        e.preventDefault();

        HR.navigate(link.pathname);
    });

    window.addEventListener("pathChanged", async function (e) {
        await loadPage(e.detail);
    });

    HR.navigate(window.location.pathname);
})();