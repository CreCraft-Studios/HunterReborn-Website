HUNT = (function () {
    const start_times = [
        0,//0
        60,//1
        120,//2
        180,//3
        240,//4
        300,//5
        360,//6
        420,//7
        480,//8
        540,//9
        600,//10
        660,//11
        720,//12
        780,//13/1pm
        840,//14/2pm
        900,//15/3pm
        960,//16/4pm
        1020,//17/5pm
        1080//18/6pm
    ];

    const game = {
        type: 0,//0=lodge,1=tent,2=tent was clicked
        start_time: 0,
        location: 0,
        reserve: 0,
        guid: ""
    };

    const reserves = [
        {
            name: "Whitehart Island",
            id: 1,
            lodges: [
                {
                    name: "The causeway",
                    id: 0,
                    x: -13285,
                    y: 3512
                },
                {
                    name: "South Cliff Lodge",
                    id: 1,
                    x: -13661,
                    y: 8645
                }
            ]
        },
        {
            name: "Logger's Point",
            id: 2,
            lodges: [
                {
                    name: "Field Lodge",
                    id: 100,
                    x: -10380,
                    y: 7926
                },
                {
                    name: "Border Lodge",
                    id: 101,
                    x: -8172,
                    y: 5228
                }
            ]
        },
        {
            name: "Settler Creeks",
            id: 3,
            lodges: [
                {
                    name: "Highland Lodge",
                    id: 200,
                    x: -7750,
                    y: 4432
                },
                {
                    name: "Homestead Lodge",
                    id: 201,
                    x: -6227,
                    y: 5733
                }
            ]
        },
        {
            name: "Redfeather Falls",
            id: 4,
            lodges: [
                {
                    name: "Trapper's Rest Lodge",
                    id: 300,
                    x: -11811,
                    y: -2108
                },
                {
                    name: "Darkwood Lodge",
                    id: 301,
                    x: -9719,
                    y: -3180
                }
            ]
        },
        {
            name: "Hirschfelden",
            id: 5,
            lodges: [
                {
                    name: "Rittersteinhütte",
                    id: 400,
                    x: 8894,
                    y: 1021
                },
                {
                    name: "Müllerwaldütte",
                    id: 401,
                    x: 10296,
                    y: 151
                }
            ]
        },
        {
            name: "Hemmeldal",
            id: 6,
            lodges: [
                {
                    name: "Drängstorp",
                    id: 500,
                    x: 8496,
                    y: -3792
                },
                {
                    name: "Koppartorp",
                    id: 501,
                    x: 7411,
                    y: -5368
                }
            ]
        },
        {
            name: "Rougarou Bayou",
            id: 7,
            lodges: [
                {
                    name: "Whispering Woods Lodge",
                    id: 600,
                    x: -3789,
                    y: 7315
                },
                {
                    name: "Lïle du Canard Noir",
                    id: 601,
                    x: -2211,
                    y: 8482
                }
            ]
        },
        {
            name: "Val-des-Bois",
            id: 8,
            lodges: [
                {
                    name: "Maison du Néant",
                    id: 700,
                    x: 2981,
                    y: -22
                },
                {
                    name: "Chalet du Mont-Bleu",
                    id: 701,
                    x: 3776,
                    y: -1874
                }
            ]
        },
        {
            name: "Bushrangers Run",
            id: 9,
            lodges: [
                {
                    name: "Copper Hills",
                    id: 800,
                    x: 2154,
                    y: 11249
                },
                {
                    name: "Walkabout Creek",
                    id: 801,
                    x: 3304,
                    y: 11377
                }
            ]
        },
        {
            name: "Whiterime Ridge",
            id: 10,
            lodges: [
                {
                    name: "Afterland Lodge",
                    id: 900,
                    x: -3885,
                    y: -7707
                },
                {
                    name: "Danforth's Refuge",
                    id: 901,
                    x: -6070,
                    y: -12436
                }
            ]
        },
        {
            name: "Timbergold Trails",
            id: 11,
            lodges: [
                {
                    name: "Everfall Lodge",
                    id: 1000,
                    x: -3517,
                    y: -119
                },
                {
                    name: "Goldhorn Pass",
                    id: 1001,
                    x: -7279,
                    y: 1158
                }
            ]
        },
        {
            name: "Piccabeen Bay",
            id: 12,
            lodges: [
                {
                    name: "Cicada Cove",
                    id: 1100,
                    x: 8153,
                    y: 9915
                },
                {
                    name: "Rooingong",
                    id: 1101,
                    x: 4573,
                    y: 7317
                }
            ]
        }
    ];

    function updateGameSession() {
        const res = document.querySelector("button.reserves.selected-reserve");
        const data = reserves[parseInt(res.dataset.idx)];
        const lodge = document.querySelector("div.col.hunt-lodge-selected").querySelector("p.hunt-lodge-name");

        if (HUNT.game.type == 0)
            HUNT.game.location = data.lodges[parseInt(lodge.dataset.lodge)].id;
        HUNT.game.reserve = data.id;

        const time = document.getElementById("drp-start-time");
        HUNT.game.start_time = start_times[parseInt(time.children[time.selectedIndex].value)];

        const mapContainer = document.getElementById("map-container");
        const selectedLodge = mapContainer.querySelector(".sprite.selected");
        if (selectedLodge != null)
            selectedLodge.classList.remove("selected");

        const startingIcon = document.getElementById((HUNT.game.type == 0 ? `lodge_${HUNT.game.location}` : `tent_${HUNT.game.guid}`));
        if (startingIcon != null) {
            startingIcon.classList.add("selected");
            let loc;

            if (startingIcon.hasAttribute("data-tent")) {
                loc = {
                    x: parseFloat(startingIcon.dataset.x),
                    y: parseFloat(startingIcon.dataset.y)
                };
            } else
                loc = data.lodges[parseInt(lodge.dataset.lodge)];

            if (!startingIcon.hasAttribute("data-dont-move"))
                LAUNCHER.map.centerOn(loc.x, loc.y);
            else startingIcon.removeAttribute("data-dont-move");
        }
    }



    function selectLodge(obj, type) {
        if (!LAUNCHER.isLauncher())
            return;

        const currentlySelected = document.querySelector("div.col.hunt-lodge-selected");
        if (currentlySelected)
            currentlySelected.classList.remove("hunt-lodge-selected");

        obj.parentElement.classList.add("hunt-lodge-selected");
        console.log(type);
        HUNT.game.type = type;
        if (type == 1)
            HUNT.game.guid = obj.dataset.guid;

        updateGameSession();
    }



    let isHuntInit = false;
    function initHunt() {
        const res = document.querySelectorAll("button.reserves");
        const lodge1 = document.getElementById("hunt-lodge-0");
        const lodge2 = document.getElementById("hunt-lodge-1");

        res.forEach(r => {
            r.addEventListener("click", function () {
                if (!LAUNCHER.isLauncher())
                    return;

                const selectedRes = document.querySelector("button.reserves.selected-reserve");
                if (selectedRes != null)
                    selectedRes.classList.remove("selected-reserve");

                this.classList.add("selected-reserve");
                const reserveData = reserves[parseInt(this.dataset.idx)];

                document.getElementById("reserve-title").innerText = reserveData.name;
                lodge1.innerText = reserveData.lodges[0].name;
                lodge2.innerText = reserveData.lodges[1].name;

                if (parseInt(selectedRes.dataset.reserveId) != reserveData.id) {
                    const tents = document.getElementById(`tents_res_${reserveData.id}`);
                    const oldTents = document.getElementById(`tents_res_${selectedRes.dataset.reserveId}`);

                    oldTents.style.display = "none";

                    if (tents.children.length > 0) {
                        tents.style.display = "block";
                        document.getElementById("tent_text").style.display = "none";
                    } else
                        document.getElementById("tent_text").style.display = "block";

                    if (HUNT.game.type == 1) {
                        const currentlySelected = document.querySelector("div.col.hunt-lodge-selected");
                        if (currentlySelected)
                            currentlySelected.classList.remove("hunt-lodge-selected");

                        lodge1.parentElement.classList.add("hunt-lodge-selected");
                        HUNT.game.type = 0;
                    }
                }

                if (HUNT.game.type == 2)
                    HUNT.game.type = 1;

                updateGameSession();
            });
        });

        lodge1.addEventListener("click", () => selectLodge(lodge1, 0));
        lodge2.addEventListener("click", () => selectLodge(lodge2, 0));
        document.getElementById("drp-start-time").addEventListener("change", () => updateGameSession());

        document.getElementById("btn-play").addEventListener("click", function () {
            if (LAUNCHER.isLauncher()) {
                if (Profile.get().isLoggedIn())
                    window.location.hash = "#hunt";
                else document.getElementById("btn-login").click();
            } else window.location.href = "https://github.com/CreCraft-Studios/HunterRebornLauncher/releases";

        });

        if (isHuntInit)
            return;

        const defaultReserve = document.querySelector('button.reserves[data-reserve-id="1"]');
        if (!defaultReserve)
            return;

        defaultReserve.classList.add("selected-reserve");
        const idx = parseInt(defaultReserve.dataset.idx);
        const lodgeData = reserves[idx].lodges;
        lodge1.innerText = lodgeData[0].name;
        lodge2.innerText = lodgeData[1].name;

        const tents = Profile.get().inventory.deployables["tent"] ?? [];
        const tentHolder = document.getElementById("tent_holder");
        reserves.forEach(res => {
            const tentResHolder = document.createElement("div");
            tentResHolder.id = `tents_res_${res.id}`;
            tentResHolder.style.display = "none";

            tents.forEach(tentObj => {
                if (!Object.hasOwn(tentObj, "metadata"))
                    return;

                if (!Object.hasOwn(tentObj.metadata, "reserve"))
                    return;

                if (tentObj.metadata.reserve != res.id)
                    return;

                const row = document.createElement("div");
                const col = document.createElement("div");
                const p = document.createElement("p");
                p.innerText = STORE.catalog.items[`I_${tentObj.item_id}`].name;
                p.id = `hunt-lodge-${tentObj.guid}`;
                p.setAttribute("data-guid", tentObj.guid);
                p.addEventListener("click", () => selectLodge(p, 1));

                row.classList.add("row");
                col.classList.add("col");
                p.classList.add("hunt-lodge-name", "hc-btn-colour");
                col.appendChild(p);
                row.appendChild(col);
                tentResHolder.appendChild(row);
            });

            tentHolder.appendChild(tentResHolder);
        });

        selectLodge(lodge1, 0);
        isHuntInit = true;
    }

    async function init() {
        await Profile.create();

        [...document.querySelectorAll('[data-bs-tooltip="tooltip"]')].map(t => new bootstrap.Tooltip(t));

        if (!LAUNCHER.isLauncher())
            document.getElementById("btnGameSettings").style.display = "none";
    }
    let loginWindow;
    document.getElementById("btn-login").addEventListener("click", () => {
        loginWindow = window.open(`${HR.urls.api}/account/login`, "HunterRebornLogin", "width=700,height=350");
    });

    window.addEventListener("message", async (e) => {
        if (e.origin !== HR.urls.api)
            return;

        if (e.source !== loginWindow)
            return;

        if (e.data?.type === "LOGIN_SUCCESS") {
            const profile = Profile.get();
            await profile.init();

            loginWindow = null;
        }
    });

    init();

    return {
        game,
        reserves,
        initHunt
    }
})();

(async function () {
    let game_settings;


    function saveSettings() {
        const parent = document.getElementById("modGameSettings");

        const checks = parent.querySelectorAll('[data-gs-type="bool"]');
        const selects = parent.querySelectorAll('[data-gs-type="select"]');

        checks.forEach(item => {
            game_settings[item.dataset.gsKey] = item.checked;
        });

        selects.forEach(item => {
            game_settings[item.dataset.gsKey] = item.selectedIndex;
        });

        const resHolder = document.getElementById("gsResolution");
        const res = resHolder.options[resHolder.selectedIndex];

        game_settings.selected_resolution.width = parseInt(res.dataset.width);
        game_settings.selected_resolution.height = parseInt(res.dataset.height);
        game_settings.selected_resolution.rate = parseInt(res.dataset.rate);

        const new_game_settings = game_settings;
        delete new_game_settings.resolutions;
        const json = JSON.stringify(new_game_settings);

        chrome.webview.hostObjects.GameSettings.Save(json);
    }

    function loadSettings() {
        document.getElementById("btnGameSettings").setAttribute("style", "display: block;");

        const gsFS = document.getElementById("gsFullScreen");
        const gsVS = document.getElementById("gsVerticalSync");
        const gsReso = document.getElementById("gsResolution");
        const gsScene = document.getElementById("gsSceneComplex");
        const gsTexture = document.getElementById("gsTexture");
        const gsShadow = document.getElementById("gsShadow");
        const gsAnti = document.getElementById("gsAntiAliasing");
        const gsFilter = document.getElementById("gsFilter");
        const gsCtx = document.getElementById("gsContextHelp");
        const gsAudio = document.getElementById("gsExtendedAudio");

        game_settings.resolutions.forEach(reso => {
            const d = document.createElement("option");
            d.dataset.width = reso.width;
            d.dataset.height = reso.height;
            d.dataset.rate = reso.rate;

            d.innerText = `${reso.width} x ${reso.height} ${reso.rate}Hz`;

            if (game_settings.selected_resolution.width == reso.width &&
                game_settings.selected_resolution.height == reso.height &&
                game_settings.selected_resolution.rate == reso.rate
            )
                d.selected = true;

            gsReso.appendChild(d);
        });

        gsFS.checked = game_settings.fullscreen;
        gsVS.checked = game_settings.vertical_sync;
        gsCtx.checked = game_settings.context_help;
        gsAudio.checked = game_settings.audio_memory;

        gsScene.selectedIndex = game_settings.scene_complexity;
        gsTexture.selectedIndex = game_settings.texture_quality;
        gsShadow.selectedIndex = game_settings.shadow_quality;
        gsAnti.selectedIndex = game_settings.anti_aliasing;
        gsFilter.selectedIndex = game_settings.anisotropic_filtering;

        document.getElementById("modGSBTNCancel").addEventListener("click", loadSettings);
        document.getElementById("modGSBTNSave").addEventListener("click", saveSettings);
    }

    async function loadGameSettings() {
        if (!LAUNCHER.isLauncher())
            return;

        const json = await chrome.webview.hostObjects.GameSettings.Get();
        game_settings = JSON.parse(json);
        loadSettings();
    }

    await loadGameSettings();
})();

const ITEM_TYPES = {
    tent: new Set([
        1225,
        1224,
        1201,
        1200,
        1195,
        1194,
        1193,
        853,
        604,
        600,
        500,
        409,
        395,
        367,
        362,
        236,
        172,
        157,
        135]),

    ground_blind: new Set([
        848,
        520,
        396,
        410,
        216,
        193,
        119]),

    tree_stand: new Set([521, 120]),

    tripod: new Set([522, 156]),

    decoy: new Set([1137, 1136, 1028, 1027, 1026, 1025, 859, 858, 857, 856, 603, 602, 601, 571, 570, 560, 559, 548, 547, 481, 480, 270, 269, 268, 238, 237]),

    female_turkey_decoy: new Set([300]),
    male_turkey_decoy: new Set([299]),
    deployable_tower: new Set([526, 357]),

    flag_red: new Set([933, 932, 931, 457]),
    flag_blue: new Set([458]),
    flag_black: new Set([459]),
    flag_orange: new Set([460]),
    flag_yellow: new Set([936, 935, 934, 461]),
    flag_white: new Set([462, 938, 937]),

    water_blind: new Set([
        1016,
        1014,
        1013,
        1012,
        861,
        279,
        249]),

    two_treestand: new Set([643, 613]),
    two_tripod: new Set([681]),
    tripod_rest: new Set([772, 712]),
    motion_predator_decoy_double: new Set([757]),
    motion_predator_decoy: new Set([756]),
    e_caller: new Set([792]),
    target: new Set([994, 993, 992, 991, 880, 878, 877, 876, 875, 874, 870, 869, 868, 867, 866, 865, 864, 863, 682]),
    mat: new Set([891, 890, 881])
};