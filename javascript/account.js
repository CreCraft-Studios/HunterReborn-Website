class Profile {
    #loggedIn=false;
    static #instance=null;

    constructor() {
        if (Profile.#instance!=null)
            throw new Error("Can't have multiple instances");

        Profile.#instance=this;
    }

    static get() {
        return Profile.#instance;
    }

    async init() {
        const data = await API.send(API.ENDPOINT.PROFILE.GET_PROFILE);

        if (!data.success)
            return;

        this.displayName = data.profile.display_name;
        this.hunterscore=data.profile.hunterscore;
        this.gms=data.profile.gms;
        this.tokens=data.profile.tokens;
        this.avatar_url=data.profile.avatar_url;
        this.avatar=data.profile.avatar;
        this.hostname=data.profile.hostname;
        this.#loggedIn=true;

        this.#onLogin();

        if (this.displayName==null) {
            const mod_dom = document.getElementById("modals");
            const parser = new DOMParser();
            const doc = parser.parseFromString(modals.SET_USERNAME, "text/html");
            mod_dom.appendChild(document.importNode(doc.body.firstElementChild, true));

            const mod = new bootstrap.Modal(document.getElementById("modUsername"));
            mod.show();

            document.getElementById("btnUsernameSave").addEventListener("click", async function() {
                const name = document.getElementById("intUsername").value;
                const res = await API.send(API.ENDPOINT.PROFILE.SET_DISPLAY_NAME, {
                    display_name: name
                });
                console.log(res);
                if (res.success) {
                    mod.hide();
                    this.displayName=name;
                    document.getElementById("profileDisplayName").innerText=this.displayName;
                } else {
                    const err = document.getElementById("dnErr");
                    err.innerText = res.reason;
                }
            });
        }

        document.getElementById("navLogin").style='display:none;';

        document.getElementById("profileDisplayName").innerText=this.displayName;
        this.updateGmsBalance();
        document.getElementById("navProfile").style='display:flex;';

        const profileImgs = document.querySelectorAll("img.profile-avatar");
        profileImgs.forEach(i=>{
            i.src=`${HR.urls.static}/static/img/avatar/${this.avatar}.png`;
        });
        document.querySelector("a.hr-nav-profile-container.profile").href=`#profile/${this.hostname}`;

        document.getElementById("btnLogout").addEventListener("click", async ()=>{
            await this.logout();
        });

        const inventoryData = await API.send(API.ENDPOINT.PROFILE.GET_INVENTORY);

        if (!inventoryData.success)
            return;

        this.inventory = inventoryData.inventory;
        this.inventory.items = JSON.parse(this.inventory.items);
        this.inventory.deployables = {};

        for(const item of Object.values(this.inventory.items)) {
            if (item.slot!=23)
                continue;

            for(const [type, id] of Object.entries(ITEM_TYPES)) {
                if (id.has(item.item_id)) {
                    (this.inventory.deployables[type] ??=[]).push(item);
                    break;
                }
            }
        }

        STORE.loadInvetoryItems();
    }

    isLoggedIn() {
        return this.#loggedIn;
    }

    #onLogin() {
        window.dispatchEvent(new CustomEvent("onProfileLoggedIn"), {});
    }
    #onLogout() {
        window.dispatchEvent(new CustomEvent("onProfileLogout"), {});
    }

    async logout() {
        const data = await API.send(API.ENDPOINT.PROFILE.LOGOUT);
        console.log(data);
        if (!data.success) {
            alert(`Failed to log you out as server responded with ${data.reason}`);
            return;
        }

        window.location.reload();
    }

    setGmsBalance(amount) {
        this.gms = amount;
        this.updateGmsBalance();
    }

    updateGmsBalance() {
        document.getElementById("profileGmsBalance").innerText = this.gms;
    }

    static async create() {
        const profile = new Profile();
        await profile.init();
        return profile;
    }
}