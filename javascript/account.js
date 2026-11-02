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
        this.#loggedIn=true;

        if (this.displayName==null) {
            const mod = new bootstrap.Modal(document.getElementById("modUsername"));
            mod.show();

            document.getElementById("btnUsernameSave").addEventListener("click", async function() {
                const name = document.getElementById("intUsername").value;
                const res = await API.send(API.ENDPOINT.PROFILE.SET_DISPLAY_NAME, {
                    display_name: name
                });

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

        document.getElementById("btnLogout").addEventListener("click", async ()=>{
            await this.logout();
        });
    }

    isLoggedIn() {
        return this.#loggedIn;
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