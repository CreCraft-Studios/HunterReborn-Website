(async function(){
    const pages = new Map();
    pages.set("hunt", "menu-hunt");
    pages.set("store", "menu-store");
    pages.set("news", "menu-news");
    pages.set("terms", "menu-terms");
    pages.set("privacy", "menu-privacy");

    async function loadPage() {
        const startPage = window.location.hash.substring(1).split('/')[0];

        const selectedMenu = document.querySelector(".menu-selected");
        const page = pages.get(startPage) ?? "menu-feed";

        if (startPage=="store")
            await STORE.handleStore();

        if (selectedMenu.id==page)
            return;

        selectedMenu.classList.remove("menu-selected");
        selectedMenu.style.display="none";

        let newMenu = document.getElementById(page);
        if (!newMenu || (newMenu.id=="menu-hunt" && !LAUNCHER.isLauncher()))
            window.location.hash="#news";

        newMenu.classList.add("menu-selected");
        newMenu.style.display="block";
    }

    window.addEventListener("hashchange", async function() {
        await loadPage();
    });
    await loadPage();
})();