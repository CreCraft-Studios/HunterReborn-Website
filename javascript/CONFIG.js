(function () {
            window.HR = {};

            //Only include the protocol, domain and port. Don't include the following /
            HR.urls = {
                base: "http://localhost:81",//"https://hunterreborn.crecraftstudios.com",
                api: "http://localhost:82",//"https://api-hr.crecraftstudios.com",
                static: "https://static-hr.crecraftstudios.com",
                news: "https://news-hr.crecraftstudios.com"
            };

            document.documentElement.style.setProperty("--hr-static-reserves", `url("${HR.urls.static}/static/img/permit_assets/permit_reserves_sprite.png")`);
            document.documentElement.style.setProperty("--hr-static-background", `url("${HR.urls.static}/static/img/main_page_background.jpg")`);
            document.documentElement.style.setProperty("--hr-static-icons-32", `url("${HR.urls.static}/static/img/mapgfx/icons_11_32.png")`);
            document.documentElement.style.setProperty("--hr-static-icons-16", `url("${HR.urls.static}/static/img/mapgfx/icons_11_16.png")`);
})();