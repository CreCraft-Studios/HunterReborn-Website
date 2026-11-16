HUNT = (function(){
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
        type: "",
        start_time:0,
        location:0,
        reserve:0
    };

    const reserves = [
        {
            name: "Whitehart Island",
            id: 1,
            lodges: [
                {
                    name:"The causeway",
                    id: 0
                },
                {
                    name:"South Cliff Lodge",
                    id: 1
                }
            ]
        },
        {
            name:"Logger's Point",
            id: 2,
            lodges: [
                {
                    name:"Field Lodge",
                    id: 100
                },
                {
                    name:"Border Lodge",
                    id: 101
                }
            ]
        },
        {
            name:"Settler Creeks",
            id: 3,
            lodges: [
                {
                    name:"Highland Lodge",
                    id: 200
                },
                {
                    name:"Homestead Lodge",
                    id: 201
                }
            ]
        },
        {
            name:"Redfeather Falls",
            id: 4,
            lodges: [
                {
                    name:"Trapper's Rest Lodge",
                    id: 300
                },
                {
                    name:"Darkwood Lodge",
                    id: 301
                }
            ]
        },
        {
            name:"Hirschfelden",
            id: 5,
            lodges: [
                {
                    name:"Rittersteinhütte",
                    id: 400
                },
                {
                    name:"Müllerwaldütte",
                    id: 401
                }
            ]
        },
        {
            name:"Hemmeldal",
            id: 6,
            lodges: [
                {
                    name:"Drängstorp",
                    id: 500
                },
                {
                    name:"Koppartorp",
                    id: 501
                }
            ]
        },
        {
            name:"Rougarou Bayou",
            id: 7,
            lodges: [
                {
                    name:"Whispering Woods Lodge",
                    id: 600
                },
                {
                    name:"Lïle du Canard Noir",
                    id: 601
                }
            ]
        },
        {
            name:"Val-des-Bois",
            id: 8,
            lodges: [
                {
                    name:"Maison du Néant",
                    id: 700
                },
                {
                    name:"Chalet du Mont-Bleu",
                    id: 701
                }
            ]
        },
        {
            name:"Bushrangers Run",
            id: 9,
            lodges: [
                {
                    name:"Copper Hills",
                    id: 800
                },
                {
                    name:"Walkabout Creek",
                    id: 801
                }
            ]
        },
        {
            name:"Whiterime Ridge",
            id: 10,
            lodges: [
                {
                    name:"Afterland Lodge",
                    id: 900
                },
                {
                    name:"Danforth's Refuge",
                    id: 901
                }
            ]
        },
        {
            name:"Timbergold Trails",
            id: 11,
            lodges: [
                {
                    name:"Everfall Lodge",
                    id: 1000
                },
                {
                    name:"Goldhorn Pass",
                    id: 1001
                }
            ]
        },
        {
            name:"Piccabeen Bay",
            id: 12,
            lodges: [
                {
                    name:"Cicada Cove",
                    id: 1100
                },
                {
                    name:"Rooingong",
                    id: 1101
                }
            ]
        }
    ];

    const res = document.querySelectorAll("button.reserves");
    const lodge1=document.getElementById("hunt-lodge-1");
    const lodge2=document.getElementById("hunt-lodge-2");

    function updateGameSession() {
        const res = document.querySelector("button.reserves.selected-reserve");
        const data = reserves[parseInt(res.dataset.idx)];
        const lodge = document.querySelector("div.col.hunt-lodge-selected").querySelector("p.hunt-lodge-name");

        game.type="LODGE";
        game.location = data.lodges[parseInt(lodge.dataset.lodge)].id;
        game.reserve=data.id;
        
        const time = document.getElementById("drp-start-time");
        game.start_time = start_times[parseInt(time.children[time.selectedIndex].value)];
    }

    res.forEach(r=>{
        r.addEventListener("click", function() {
            if (!LAUNCHER.isLauncher())
                return;
            
            const selectedRes = document.querySelector("button.reserves.selected-reserve");
            if (selectedRes!=null)
                selectedRes.classList.remove("selected-reserve");

            this.classList.add("selected-reserve");
            const reserveData = reserves[parseInt(this.dataset.idx)];

            document.getElementById("reserve-title").innerText = reserveData.name;
            lodge1.innerText = reserveData.lodges[0].name;
            lodge2.innerText = reserveData.lodges[1].name;

            updateGameSession();
        });
    });

    function selectLodge(obj) {
        const currentlySelected = document.querySelector("div.col.hunt-lodge-selected");
        if (currentlySelected)
            currentlySelected.classList.remove("hunt-lodge-selected");

        obj.parentElement.classList.add("hunt-lodge-selected");
        updateGameSession();
    }

    lodge1.addEventListener("click", ()=>selectLodge(lodge1));
    lodge2.addEventListener("click", ()=>selectLodge(lodge2));
    document.getElementById("drp-start-time").addEventListener("change", ()=>updateGameSession());

    async function init() {
        const defaultReserve = document.querySelector('button.reserves[data-reserve-id="1"]');
        if (!defaultReserve)
            return;

        defaultReserve.classList.add("selected-reserve");
        const idx = parseInt(defaultReserve.dataset.idx);
        const lodgeData = reserves[idx].lodges;
        lodge1.innerText=lodgeData[0].name;
        lodge2.innerText=lodgeData[1].name;

        selectLodge(lodge1);

        await Profile.create();

        [...document.querySelectorAll('[data-bs-tooltip="tooltip"]')].map(t=>new bootstrap.Tooltip(t));
    }

    document.getElementById("btn-play").addEventListener("click", function(){
        if (LAUNCHER.isLauncher()) {
            if (Profile.get().isLoggedIn())
                window.location.hash="#hunt";
            else document.getElementById("btn-login").click();
        } else window.location.href="https://github.com/CreCraft-Studios/HunterRebornLauncher/releases";

    });

    let loginWindow;
    document.getElementById("btn-login").addEventListener("click", ()=>{
        loginWindow = window.open("https://api-hr.crecraftstudios.com/account/login", "HunterRebornLogin", "width=700,height=350");
    });

    window.addEventListener("message", async (e)=>{
        if (e.origin!=="https://api-hr.crecraftstudios.com")
            return;

        if (e.source!== loginWindow)
            return;

        if (e.data?.type==="LOGIN_SUCCESS") {
            const profile = Profile.get();
            await profile.init();

            loginWindow=null;
        }
    });

    init();

    return {
        game
    }
})();

(async function(){
    let game_settings;


    function saveSettings() {
        const parent = document.getElementById("modGameSettings");

        const checks = parent.querySelectorAll('[data-gs-type="bool"]');
        const selects = parent.querySelectorAll('[data-gs-type="select"]');

        checks.forEach(item =>{
            game_settings[item.dataset.gsKey]=item.checked;
        });

        selects.forEach(item=>{
            game_settings[item.dataset.gsKey]=item.selectedIndex;
        });

        const resHolder = document.getElementById("gsResolution");
        const res = resHolder.options[resHolder.selectedIndex];

        game_settings.selected_resolution.width=parseInt(res.dataset.width);
        game_settings.selected_resolution.height=parseInt(res.dataset.height);
        game_settings.selected_resolution.rate=parseInt(res.dataset.rate);

        const new_game_settings=game_settings;
        delete new_game_settings.resolutions;
        const json = JSON.stringify(new_game_settings);
        console.log(json);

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

        game_settings.resolutions.forEach(reso =>{
            const d = document.createElement("option");
            d.dataset.width = reso.width;
            d.dataset.height=reso.height;
            d.dataset.rate=reso.rate;

            d.innerText=`${reso.width} x ${reso.height} ${reso.rate}Hz`;

            if (game_settings.selected_resolution.width == reso.width &&
                game_settings.selected_resolution.height == reso.height &&
                game_settings.selected_resolution.rate == reso.rate
            )
                d.selected=true;

            gsReso.appendChild(d);
        });

        gsFS.checked=game_settings.fullscreen;
        gsVS.checked=game_settings.vertical_sync;
        gsCtx.checked=game_settings.context_help;
        gsAudio.checked=game_settings.audio_memory;

        gsScene.selectedIndex = game_settings.scene_complexity;
        gsTexture.selectedIndex = game_settings.texture_quality;
        gsShadow.selectedIndex = game_settings.shadow_quality;
        gsAnti.selectedIndex = game_settings.anti_aliasing;
        gsFilter.selectedIndex=game_settings.anisotropic_filtering;

        document.getElementById("modGSBTNCancel").addEventListener("click", loadSettings);
        document.getElementById("modGSBTNSave").addEventListener("click", saveSettings);
    }

    async function loadGameSettings() {
        if (!LAUNCHER.isLauncher())
            return;

        const json = await chrome.webview.hostObjects.GameSettings.Get();
        game_settings = JSON.parse(json);
        console.log(game_settings);
        loadSettings();
    }

    await loadGameSettings();
})();