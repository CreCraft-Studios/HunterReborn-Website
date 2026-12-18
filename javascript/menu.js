HR.pages = new Map();
HR.pages.set("hunt", "menu-hunt");
HR.pages.set("store", "menu-store");
HR.pages.set("news", "menu-news");
HR.pages.set("terms", "menu-terms");
HR.pages.set("privacy", "menu-privacy");
HR.pages.set("profile-settings", "menu-profile-settings");

HR.navigate = function(path) {
    history.pushState({}, "", path);
    const parent = path.replace(/^\//, "").split("/")[0];

    window.dispatchEvent(new CustomEvent("pathChanged", {
        detail: {
            path: path,
            parent: parent,
            id: HR.pages.get(parent)??null
        }
    }));
};

(async function(){
    let loadedNews=false;

    const newsCache = new Map();

    function handleSettings(detail) {
            const path = detail.path.replace(/^\//, "").split("/")[1] ?? null;
            if (path!=null) {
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
                    currentlySelectedHolder.style.display="none";
                }

                const newHolder = holder.querySelector(`div.ps-holder.${path}`);
                if (!newHolder)
                    return;

                newHolder.classList.add("selected");
                newHolder.style.display="block";
            }
    }

    async function loadPage(detail) {
        const startPage = detail.parent;

        const selectedMenu = document.querySelector(".menu-selected");
        const page = detail.id !=null ? detail.id : "menu-feed";

        if (startPage=="store")
            await STORE.handleStore();

        if (startPage == "profile-settings")
            handleSettings(detail);

        if (selectedMenu.id==page)
            return;

        selectedMenu.classList.remove("menu-selected");
        selectedMenu.style.display="none";

        let newMenu = document.getElementById(page);
        if (!newMenu || (newMenu.id=="menu-hunt" && !LAUNCHER.isLauncher())) {
            HR.navigate("news");
            return;
        }

        newMenu.classList.add("menu-selected");
        newMenu.style.display="block";

        if (startPage=="news" && !loadedNews) {
            try {
                const res = await fetch(`${HR.urls.news}/main.json`);
                const news = await res.json();
                const holder = document.createElement("div");

                news.slice(0, 20).forEach(n=>{
                    const a =document.createElement("a");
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
                    date.innerText=n.date;

                    text.classList.add("news");
                    text.innerHTML=n['short-text'];

                    row.addEventListener("click", async ()=>{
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
                    });

                    row.appendChild(hr);
                    row.appendChild(title);
                    row.appendChild(date);
                    row.appendChild(text);
                    holder.appendChild(row);
                });
                const newsHolder = document.getElementById("container-news");
                newsHolder.innerHTML="";
                newsHolder.appendChild(holder);

                loadedNews=true;
            } catch(err) {
                console.error(err);
            }
        }
    }

    window.addEventListener("click", function(e){
        const link = e.target.closest("a");

        if (!link)
            return;

        if (link.origin!==this.window.location.origin)
            return;

        e.preventDefault();

        HR.navigate(link.pathname);
    });

    window.addEventListener("pathChanged", async function(e) {
        await loadPage(e.detail);
    });
    
    HR.navigate(window.location.pathname);
})();