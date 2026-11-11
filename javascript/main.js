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

    init();

    return {
        game
    }
})();

/*(function(){
    function loadGameSettings() {
        if (!LAUNCHER.isLauncher())
            return;


    }
})();*/