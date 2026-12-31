//Yes this looks like a dogs breakfast. But you know what? It works! So sue me (don't really!!)
const STORE = (function(){
    const catalog = {
        parentKeys: new Map(),
        item_ids: [],
        owned_items: new Map()
    };

    const shop = {
        index:0,
        selectedCategory:0,
        page:0
    }

    let hasInit=false;

    const storeCatalogTemplate = `<div class="item">
                                        <div class="item-inner">
                                                <a class="details-link" data-item-id="" href="/store/item/{id}">
                                                    <img class="item-image" src="${HR.urls.static}/static/img/items/256/{img-source}">
                                                    <div class="info"></div>
                                                </a>

                                            <div class="item-name">{name}</div>
                                            <div class="item-var-name">
                                                <span class="var-name">{var-name}</span>
                                            </div>
                                            <div class="item-var-name" style="height: 5px !important;">
                                                <p class="var-name item-display-count" style="color: #f9370d;">{count}</p>
                                            </div>
                                            <div class="item-price-container">
                                                <div class="item-price">
                                                    <span class="price">{price}</span>
                                                </div>
                                            </div>
                                            <button class="btn btn-primary store-btn-buy" data-item-id="{id}" data-is-catalog="true">BUY</button>
                                        </div>
                                    </div>`;

    const storePermittedAniamlTemplate = `<table class="hr-table">
    <thead>
        <tr>
            <th scope="col">Animal</th>
            <th scope="col">Permitted</th>
        </tr>
    </thead>
    <tbody>
        <tr><td>ALPINE IBEX</td><td class="species_ammo A_19" data-id="19"></td></tr>
        <tr><td>AMERICAN BLACK DUCK</td><td class="species_ammo A_28" data-id="28"></td></tr>
        <tr><td>ARCTIC FOX</td><td class="species_ammo A_23" data-id="23"></td></tr>
        <tr><td>AXIS DEER</td><td class="species_ammo A_54" data-id="54"></td></tr>
        <tr><td>BANTENG</td><td class="species_ammo A_46" data-id="46"></td></tr>
        <tr><td>BIGHORN SHEEP</td><td class="species_ammo A_39" data-id="39"></td></tr>
        <tr><td>BISON</td><td class="species_ammo A_24" data-id="24"></td></tr>
        <tr><td>BLACK BEAR</td><td class="species_ammo A_9" data-id="9"></td></tr>
        <tr><td>BLACKTAIL DEER (NON TYPICAL)</td><td class="species_ammo A_106" data-id="106"></td></tr>
        <tr><td>BLACKTAIL DEER (TYPICAL)</td><td class="species_ammo A_6" data-id="6"></td></tr>
        <tr><td>BOBCAT</td><td class="species_ammo A_43" data-id="43"></td></tr>
        <tr><td>BROWN BEAR</td><td class="species_ammo A_13" data-id="13"></td></tr>
        <tr><td>CANADA GOOSE</td><td class="species_ammo A_16" data-id="16"></td></tr>
        <tr><td>COTTONTAIL RABBIT</td><td class="species_ammo A_17" data-id="17"></td></tr>
        <tr><td>COYOTE</td><td class="species_ammo A_4" data-id="4"></td></tr>
        <tr><td>DALL SHEEP</td><td class="species_ammo A_41" data-id="41"></td></tr>
        <tr><td>EURASIAN LYNX</td><td class="species_ammo A_49" data-id="49"></td></tr>
        <tr><td>EUROPEAN RABBIT</td><td class="species_ammo A_20" data-id="20"></td></tr>
        <tr><td>FALLOW DEER</td><td class="species_ammo A_55" data-id="55"></td></tr>
        <tr><td>FERAL GOAT</td><td class="species_ammo A_40" data-id="40"></td></tr>
        <tr><td>FERAL HOG</td><td class="species_ammo A_5" data-id="5"></td></tr>
        <tr><td>GADWALL</td><td class="species_ammo A_29" data-id="29"></td></tr>
        <tr><td>GREY WOLF</td><td class="species_ammo A_36" data-id="36"></td></tr>
        <tr><td>GRIZZLY BEAR</td><td class="species_ammo A_37" data-id="37"></td></tr>
        <tr><td>MAGPIE GOOSE</td><td class="species_ammo A_47" data-id="47"></td></tr>
        <tr><td>MALLARD</td><td class="species_ammo A_15" data-id="15"></td></tr>
        <tr><td>MOOSE</td><td class="species_ammo A_8" data-id="8"></td></tr>
        <tr><td>MULE DEER (NON TYPICAL)</td><td class="species_ammo A_101" data-id="101"></td></tr>
        <tr><td>MULE DEER (TYPICAL)</td><td class="species_ammo A_1" data-id="1"></td></tr>
        <tr><td>NORTHERN PINTAIL</td><td class="species_ammo A_27" data-id="27"></td></tr>
        <tr><td>PHEASANT</td><td class="species_ammo A_7" data-id="7"></td></tr>
        <tr><td>POLAR BEAR</td><td class="species_ammo A_30" data-id="30"></td></tr>
        <tr><td>PUMA</td><td class="species_ammo A_52" data-id="52"></td></tr>
        <tr><td>RED DEER</td><td class="species_ammo A_12" data-id="12"></td></tr>
        <tr><td>RED FOX</td><td class="species_ammo A_14" data-id="14"></td></tr>
        <tr><td>RED KANGAROO</td><td class="species_ammo A_21" data-id="21"></td></tr>
        <tr><td>REINDEER</td><td class="species_ammo A_18" data-id="18"></td></tr>
        <tr><td>ROCK PTARMIGAN</td><td class="species_ammo A_34" data-id="34"></td></tr>
        <tr><td>ROCKY MOUNTAIN ELK</td><td class="species_ammo A_38" data-id="38"></td></tr>
        <tr><td>ROE BIT</td><td class="species_ammo A_53" data-id="53"></td></tr>
        <tr><td>ROE DEER</td><td class="species_ammo A_11" data-id="11"></td></tr>
        <tr><td>ROOSEVELT ELK</td><td class="species_ammo A_3" data-id="3"></td></tr>
        <tr><td>RUSA DEER</td><td class="species_ammo A_44" data-id="44"></td></tr>
        <tr><td>SAMBAR DEER</td><td class="species_ammo A_45" data-id="45"></td></tr>
        <tr><td>SITKA DEER</td><td class="species_ammo A_26" data-id="26"></td></tr>
        <tr><td>SNOW GOOSE</td><td class="species_ammo A_51" data-id="51"></td></tr>
        <tr><td>SNOWSHOE HARE</td><td class="species_ammo A_25" data-id="25"></td></tr>
        <tr><td>TURKEY</td><td class="species_ammo A_2" data-id="2"></td></tr>
        <tr><td>WATER BUFFALO</td><td class="species_ammo A_42" data-id="42"></td></tr>
        <tr><td>WENDIGO</td><td class="species_ammo A_58" data-id="58"></td></tr>
        <tr><td>WEREWOLF</td><td class="species_ammo A_50" data-id="50"></td></tr>
        <tr><td>WHITE TAILED PTARMIGAN</td><td class="species_ammo A_35" data-id="35"></td></tr>
        <tr><td>WHITETAIL DEER (NON TYPICAL)</td><td class="species_ammo A_100" data-id="100"></td></tr>
        <tr><td>WHITETAIL DEER (TYPICAL)</td><td class="species_ammo A_0" data-id="0"></td></tr>
        <tr><td>WILD BOAR</td><td class="species_ammo A_10" data-id="10"></td></tr>
        <tr><td>WILLOW PTARMIGAN</td><td class="species_ammo A_33" data-id="33"></td></tr>
        <tr><td>WOOD GROUSE</td><td class="species_ammo A_57" data-id="57"></td></tr>
    </tbody>
</table>`;

    async function purchaseItem(event) {
        const btn = event.currentTarget;
        btn.disabled=true;
        const itemId = parseInt(event.currentTarget.dataset.itemId);
        const item = catalog.items[`I_${itemId}`];

        if (item.price > Profile.get().gms) {
            alert("Not enough gm$");
            btn.disabled=false;
            return;
        }

        const response = await API.send(API.ENDPOINT.PROFILE.PURCHASE, {
            item_id:itemId,
            amount:1
        });
         
        const purchaseNotification = document.getElementById("modPurchase");
        const mod = new bootstrap.Modal(document.getElementById("modPurchase"));
        if (response.success) {
            Profile.get().setGmsBalance(response.balance);
            if (!item.canOwnMultiple){
                btn.innerText="Not Buyable";
                btn.classList.add("disabled");
            }
            const count = (item.units!=null ? item.units : 1) + (catalog.owned_items.get(itemId) ?? 0);
            catalog.owned_items.set(itemId, count);

            let countTxt;
            if (btn.hasAttribute("data-is-catalog"))
                countTxt = btn.parentElement.querySelector("p.item-display-count");
            else countTxt = btn.parentElement.parentElement.parentElement.querySelector("p.item-display-count");
            countTxt.innerText=`You have ${count}`;

            purchaseNotification.querySelector(".modal-title").innerText="Purchase Complete";
            purchaseNotification.querySelector("p").innerText=`Successfully purchased ${item.name}\n\nEnjoy your purchase`;
            mod.show();
        } else {
            purchaseNotification.querySelector(".modal-title").innerText="Purchase Failed";
            purchaseNotification.querySelector("p").innerText=`Failed to complete transaction.\n\nReason ${response.reason}`;
            mod.show();
        }

        btn.disabled=false;
    }


    async function initCatalog() {
        const json = await API.send(API.ENDPOINT.STORE.GET_CATALOG);
        catalog.json = json.catalog;
        catalog.total=json.total;

        for(const cat of json.catalog) {
            for(const children of cat.children) {
                if (!Number.isNaN(Number(children.id)))
                    catalog.parentKeys.set(`child_${children.id}`, cat.parent.subCategory);
                else catalog.parentKeys.set(`child_${children.id}`, children.id);
            }
        }

        catalog.items = await API.send(API.ENDPOINT.STORE.GET_ITEMS);
        catalog.categories = await API.send(API.ENDPOINT.STORE.GET_CATEGORIES);

        for(const item of Object.values(catalog.items)) {
            catalog.item_ids.push(item.id);
        }
    }

    function createStoreSubCat(children, selectedCatId, parentId) {
        const subCat = document.createElement("ul");
        subCat.className="sub-cat";

        for(child of children) {
            const li = document.createElement("li");
            const button = document.createElement("a");
            button.classList.add("toolbar-button");

            if (selectedCatId==child.id)
                button.classList.add("active");

            button.dataset.categoryChild=child.id;
            button.dataset.parent=parentId;
            button.innerText=child.name;
            button.href=`/store/${child.id}`;

            li.appendChild(button);
            subCat.appendChild(li);
        }

        return subCat;
    }

    async function initStore() {
        const parent = document.getElementById("store-sidebar");
        const div = document.createElement("div");
        parent.appendChild(div);

        for(const [idx, category] of catalog.json.entries()) {
            const btnToolbar = document.createElement("a");
            btnToolbar.classList.add("toolbar-button");
            btnToolbar.id=`cat${category.parent.subCategory}`;
            btnToolbar.dataset.category=category.parent.subCategory;
            btnToolbar.dataset.idx=idx;
            btnToolbar.href=`/store/${category.parent.subCategory}`;
            btnToolbar.innerText=category.parent.name;

            const wrapper = document.createElement("div");
            wrapper.appendChild(btnToolbar);

            if (category.parent.subCategory==catalog.json.default) {
                btnToolbar.classList.add("selected");
                history.replaceState({}, "", `/store/${category.parent.subCategory}`);
                const subCat = createStoreSubCat(category.children, category.parent.subCategory, `cat${category.parent.subCategory}`);
                btnToolbar.parentElement.appendChild(subCat);
            }
            div.appendChild(wrapper);
        }
    }

    function loadInvetoryItems() {
        for(const item of Object.values(Profile.get().inventory.items)) {
            const count = item.units ?? 1;
            catalog.owned_items.set(item.item_id, (catalog.owned_items.get(item.item_id) ?? 0) + count);
        }
    }

    async function init() {
        if (hasInit)
            return;
        hasInit=true;

        const modals_dom = document.getElementById("modals");
        const parser = new DOMParser();
        const doc = parser.parseFromString(modals.PURCHASE_COMPLETE, "text/html");
        modals_dom.appendChild(document.importNode(doc.body.firstElementChild, true));
        
        await initStore();

        const display = document.getElementById("store-item-display");
        display.querySelector(".store-btn-buy").addEventListener("click", async (e)=>{await purchaseItem(e)});
    }

    function isGun(itemId) {
        return (catalog.categories["0"].includes(itemId)
        || catalog.categories["1"].includes(itemId)
        || catalog.categories["2"].includes(itemId)
        || catalog.categories["3"].includes(itemId)
        || catalog.categories["4"].includes(itemId)
        || catalog.categories["101"].includes(itemId)
        || catalog.categories["106"].includes(itemId))
        || itemId == 960
        || itemId == 967
        || itemId == 974
        || itemId == 1215
        || itemId == 1214
        || itemId == 1212
        || itemId == 1213;
    }

    function createBanner(type) {
        const parent = document.createElement("div");
        const child = document.createElement("div");

        child.classList.add("banner-inner");
        child.innerText=type.toLocaleUpperCase();

        parent.classList.add("item-banner-label", type);
        parent.appendChild(child);
        return parent;
    }

    function createItemCatalogDOM(id, name, price, variation, img, notBuyable) {
        
        const html = storeCatalogTemplate
        .replaceAll("{id}", id)
        .replaceAll("{name}", name)
        .replaceAll("{var-name}", (variation!=null) ? variation : "")
        .replaceAll("{img-source}", `${img}.png`)
        .replaceAll("{price}", ((price!==null && price>0) ? `${price} gm$` : ""))
        .replaceAll("{count}", (catalog.owned_items.get(id) ?? 0 > 0 ? `You have ${catalog.owned_items.get(id)}` : ""));

        const temp = document.createElement("template");
        temp.innerHTML = html.trim();
        const btn = temp.content.querySelector(".btn.btn-primary.store-btn-buy");

        const label = temp.content.querySelector("div.item-banner-label");
        if (label) label.remove();

        const item = catalog.items[`I_${id}`];
        if (Object.hasOwn(item, "premium")) {
            if (item.premium)
                temp.content.querySelector(".item-inner").prepend(createBanner("premium"));
        }

        if (price==null || price==0 || !Profile.get().isLoggedIn() || notBuyable || (!item.canOwnMultiple && catalog.owned_items.get(item.id) > 0)) {
            if (price==null || price==0 || notBuyable || (!item.canOwnMultiple && catalog.owned_items.get(item.id) > 0))
                btn.innerText="Not Buyable";
            else btn.innerText="Login to Buy";

            btn.classList.add("disabled");
        } else btn.addEventListener("click", async (e)=>{await purchaseItem(e);});

        if ([0, 1, 2, 3, 4, 101, 106].includes(shop.selectedCategory) || isGun(id))
            temp.content.querySelector(".item").classList.add("type1");

        return temp.content.firstElementChild;
                                    /*<span class="sale-price">500 gm$</span>
                                                    <span class="old-price">1000 gm$</span>
                                                    <span class="price">12000 gm$</span>*/
    }

    function createItemFits(itemId) {
        const fitItem = catalog.items[`I_${itemId}`];
        const link = document.createElement("a");
        const img = document.createElement("img");
        const name = document.createElement("div");
        const holder = document.createElement("div");

        link.href=`/store/item/${itemId}`;
        img.src = `${HR.urls.static}/static/img/items/256/${fitItem.image}.png`;
        name.innerText=fitItem.name;

        name.classList.add("item-name");
        img.classList.add("item-img");
        link.classList.add("item-link");

        link.appendChild(img);
        link.appendChild(name);
        holder.appendChild(link);

        return holder;
    }

    function createItemDOM(item){
        const display = document.getElementById("store-item-display");
        display.querySelector(".item-display-name").innerText = item.name;
        display.querySelector(".item-display-var").innerText=item.variation;
        display.querySelector(".item-display-des-holder p").innerHTML=item.description.replaceAll("\n", "<br>");
        const itemData = display.querySelector(".item-display-data");

        if (catalog.owned_items.get(item.id) ?? 0 > 0)
            display.querySelector("p.item-display-count").innerText=`You have ${catalog.owned_items.get(item.id)}`;
        else display.querySelector("p.item-display-count").innerText="";

        const priceDisplay = document.createElement("p");
        priceDisplay.classList.add("price");
        priceDisplay.innerText = `${item.price} gm$`;
        const itemPrice = display.querySelector(".item-price");
        itemPrice.innerHTML="";
        itemPrice.appendChild(priceDisplay);

        const fitsLeft = document.getElementById("item-display-fits-left");
        const fitsRight = document.getElementById("item-display-fits-right");

        fitsLeft.innerHTML="";
        fitsRight.innerHTML="";

        if (Object.hasOwn(item, "fits")){

            if (Object.hasOwn(item.fits, "scopes")) {
                const title = document.createElement("p");
                title.innerText="Scopes";
                fitsLeft.appendChild(title);

                item.fits.scopes.forEach(scopeId => {
                    const fitItem = createItemFits(scopeId);
                    fitsLeft.appendChild(fitItem);
                });
            } else if (Object.hasOwn(item.fits, "weapons")) {
                const title = document.createElement("p");
                title.innerText="Weapons";
                fitsLeft.appendChild(title);

                item.fits.weapons.forEach(weaponId=>{
                    const fitItem = createItemFits(weaponId);
                    fitItem.querySelector("img").classList.add("weapon");
                    fitsLeft.appendChild(fitItem);
                })
            }

            if (Object.hasOwn(item.fits, "ammo")) {
                const title = document.createElement("p");
                title.innerText="Ammo";
                fitsRight.appendChild(title);

                item.fits.ammo.forEach(ammoId=>{
                    const fitItem = createItemFits(ammoId);
                    fitsRight.appendChild(fitItem);
                });
            } else if (Object.hasOwn(item.fits, "animals")) {
                const html = document.createElement("template");
                html.innerHTML = storePermittedAniamlTemplate.trim();

                const animals = html.content.querySelectorAll("td.species_ammo");
                animals.forEach(an => {
                    const id = parseInt(an.dataset.id);
                    if (item.fits.animals.includes(id)) {
                        an.classList.add("bi-check-circle", "permitted");
                        an.classList.remove("not-allowed", "bi-x-circle");
                    } else {
                        an.classList.remove("bi-check-circle", "permitted");
                        an.classList.add("not-allowed", "bi-x-circle");
                    }
                });

                fitsRight.appendChild(html.content.firstChild);
            }

            fitsLeft.style.display="block";
            fitsRight.style.display="block";

        } else {
            fitsLeft.style.display="none";
            fitsRight.style.display="none";
        }



        if (Object.hasOwn(item, "weight")) {
            if (item.weight>0) {
                const weight = item.weight / 1000;
                const format = Number.isInteger(weight) ? weight.toString() : Number(weight.toFixed(2)).toString();
                itemData.innerHTML=`<i class="bi bi-info-circle"></i> Capacity cost ${(format)}`;
                itemData.style="display: block;";
            } else itemData.style="display: none;"
        } else itemData.style="display: none;"

        if (isGun(item.id))
            display.querySelector(".item-display-img").src=`${HR.urls.static}/static/img/items/1024/${item.image}.png`;
        else display.querySelector(".item-display-img").src=`${HR.urls.static}/static/img/items/256/${item.image}.png`;

        const btn = display.querySelector(".store-btn-buy");
        btn.dataset.itemId=item.id;

        const label = display.querySelector("div.item-banner-label");
        if (label) label.remove();

        if (Object.hasOwn(item, "premium")) {
            if (item.premium)
                display.querySelector(".item-display-img-holder").appendChild(createBanner("premium"));
        }

        if (item.notBuyable || (!item.canOwnMultiple && catalog.owned_items.get(item.id) > 0)) {
            btn.innerText="Not Buyable";
            btn.classList.add("disabled");
        } else if (!Profile.get().isLoggedIn()) {
            btn.innerText="Login to Buy";
            btn.classList.add("disabled");
        } else if (Profile.get().gms < item.price) {
            btn.innerText="Not Enough gm$";
            btn.classList.add("disabled");
        } else {
            btn.innerText="BUY";
            btn.classList.remove("disabled");
        }

        window.scrollTo({top:0, behavior: "smooth"});
        document.title=`${item.name} • Hunter Reborn | theHunter Classic`;
    }

    function getItemIds() {
        return (shop.selectedCategory !== -1 ? catalog.categories[shop.selectedCategory.toString()] : catalog.item_ids);
    }

    function createItems() {
        document.getElementById("store-btn-group").replaceChildren();

        const itemIds = getItemIds();

        document.getElementById("store-items").replaceChildren();

        if(itemIds==null || itemIds.length<1) {
            const nothing = document.createElement("p");
            nothing.innerText="No items in this category";
            nothing.setAttribute("style", "padding-left: 10px; margin-left: 10px;");
            document.getElementById("store-items").appendChild(nothing);
            return;
        }

        const pageSize = catalog.total;
        const startIndex = catalog.total * shop.page;

        const maxLen = Math.min(pageSize, itemIds.length - startIndex);
        const totalPages = Math.ceil(itemIds.length / pageSize);

        for(let i=0; i<maxLen; i++) {
            const itemId = itemIds[startIndex + i];
            const item = catalog.items[`I_${itemId}`];

            document.getElementById("store-items").appendChild(
                createItemCatalogDOM(item.id, item.name,
                    (Object.hasOwn(item, "price") ? item.price : null),
                    item.variation, item.image, item.notBuyable));
        }

        createPagination(totalPages);

        window.scrollTo({top: 0, behavior: 'smooth'});
    }

    function changePage(e) {
        const newPage = parseInt(e.currentTarget.dataset.page, 10);
        shop.page=newPage;
        shop.index = catalog.total * newPage;

        createItems();
    }

    async function handleStore() {
        await init();

        const catId = window.location.pathname.substring(7);

        if (catId.startsWith("item/")) {
            const itemId = parseInt(window.location.pathname.substring(12));
            const item = catalog.items[`I_${itemId}`];
            createItemDOM(item);
            document.getElementById("store-catalog").style="display:none";
            document.getElementById("store-item-display").style="display:block";
            return;
        } else {
            document.getElementById("store-item-display").style="display:none";
            document.getElementById("store-catalog").style="display:block";
        }

        if (!Number.isNaN(Number(catId)) && catId.trim() === "")
            return;

        const preSelected = document.querySelector(".toolbar-button.selected");
        if (preSelected) {
            preSelected.classList.remove("selected");
            preSelected.parentElement.querySelector(".sub-cat").remove();
        }

        const selected = document.getElementById(`cat${catalog.parentKeys.get(`child_${catId}`)}`);
        selected.classList.add("selected");
        
        selected.parentElement.appendChild(
            createStoreSubCat(catalog.json[parseInt(selected.dataset.idx)].children, catId, selected.id
        ));

        shop.selectedCategory=(Number.isNaN(Number(catId)) ? (catId=="all" ? -1 : -2) : Number(catId));
        shop.index=0;
        shop.page=0;
        createItems();
        document.title="Store • Hunter Reborn | theHunter Classic";
    }

    function createPagination(totalPages) {
        const container = document.getElementById("store-btn-group");
        container.replaceChildren();

        if (totalPages<=1)
            return;

        const maxVisible = 10;
        let start = shop.page - Math.floor(maxVisible / 2);
        start = Math.max(0, start);
        start = Math.min(start, totalPages - maxVisible);
        if (start<0)
            start=0;

        let end = Math.min(totalPages, start + maxVisible);
        
        for (let i=start; i<end; i++) {
            const btn = document.createElement("button");
            btn.type="button";
            btn.classList.add("btn", "store-btn-group");

            if (shop.page===i)
                btn.classList.add("disabled");

            btn.innerText = i + 1;
            btn.dataset.page=i;

            btn.addEventListener("click", changePage);
            container.appendChild(btn);
        }
    }

    return {
        handleStore,
        loadInvetoryItems,
        catalog,
        initCatalog
    }
}());