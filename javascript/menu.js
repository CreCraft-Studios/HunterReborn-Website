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

    const mainNewsCache = new Map();
    const newsCache = new Map();

    async function loadNews(detail) {
        try {
            const newsContainer = document.getElementById("container-news");
            const news_text = document.getElementById("news-title-main");
            const path = detail.path;

            newsContainer.innerHTML="";
            const load_holder = document.createElement("div");
            const spinner = document.createElement("div");
            spinner.classList.add("spinner-border");
            spinner.setAttribute("style", "width: 100px; height: 100px; color: #f9370d;");
            load_holder.setAttribute("style", "display: flex; justify-content: center;");
            load_holder.appendChild(spinner);
            newsContainer.appendChild(load_holder);


            console.log(`Main news size: ${mainNewsCache.size<1} | ${mainNewsCache.size}`);
            if (mainNewsCache.size < 1) {
                const mainResponse = await fetch(`${HR.urls.news}/main.json`);
                const mainJson = await mainResponse.json();
                mainJson.forEach(j => {
                    mainNewsCache.set(j.link, j);
                });
            }

            console.log(`Pass check: /^\/news\/[0-9_-]+$/ ${/^\/news\/[0-9_-]+$/.test(path)}`);
            if (/^\/news\/[0-9_-]+$/.test(path)) {
                const newsUrl = path.split("/")[2];
                console.log(`url: ${newsUrl}\nCache has it? ${newsCache.has(newsUrl)}`);
                if (!newsCache.has(newsUrl)) {
                    const newsReponse = await fetch(`${HR.urls.news}/posts/${newsUrl}.json`);
                    const newsJson = await newsReponse.json();
                    newsCache.set(newsUrl, newsJson);
                }
                console.log("creating elements");
                const n_row = document.createElement("div");
                const n_date = document.createElement("p");
                const n_text = document.createElement("p");

                n_row.classList.add("row");
                n_date.classList.add("news");
                n_text.classList.add("news");

                const _news = mainNewsCache.get(newsUrl);

                n_date.innerText = _news.date;
                n_text.innerHTML = newsCache.get(_news.link).text;

                n_row.appendChild(n_date);
                n_row.appendChild(n_text);

                news_text.innerText=_news.title;
                news_text.classList.add("news-title", "news");

                newsContainer.innerHTML = "";
                newsContainer.appendChild(n_row);
                newsContainer.classList.remove("loaded");
                console.log("added n_row to newsContainer as a child. Should be there, if not then what the hell is going on then");
            } else {
                news_text.innerText="LATEST NEWS";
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
            }
        } catch (err) {
            console.error(err);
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

        if (startPage == "news")
            await loadNews(detail);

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

        /*TO-DO: move the id==page futhur down.
            Add changes so it checks if the main.json is actually loaded before as it's needed to get the title and date for the news
            While the actualy {date}.json contains the news itself
        */

        /*if (/^\/news\/[0-9_-]+$/.test(detail.path)) {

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
                n_title.innerText = newsData.title;
                n_date.classList.add("news");
                n_date.innerText = newsData.date;
                n_text.classList.add("news");
                n_text.innerHTML = newsData['short-text'];

                n_row.appendChild(n_title);
                n_row.appendChild(n_date);
                n_row.appendChild(n_text);
                newsContainer.innerHTML = "";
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
                    text.innerHTML = n['short-text'];*/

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

        /*row.appendChild(hr);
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
}*/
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