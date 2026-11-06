//Yes this looks like a dogs breakfast. But you know what? It works! So sue me (don't really!!)
const STORE = (function(){
    const catalog = {
        parentKeys: new Map(),
        itemIdx: new Map()
    };

    const shop = {
        index:0,
        selectedCategory:0,
        page:0
    }

    const storeCatalogTemplate = `<div class="item">
                                        <div class="item-inner">
                                                <a class="details-link" data-item-id="" href="#store/item/{id}">
                                                    <img class="item-image" src="http://static.hunterreborn.localhost:81/static/img/items/256/{img-source}">
                                                    <div class="info"></div>
                                                </a>

                                            <div class="item-name">{name}</div>
                                            <div class="item-var-name">
                                                <span class="var-name">{var-name}</span>
                                            </div>
                                            <div class="item-price-container">
                                                <div class="item-price">
                                                    <span class="price">{price}</span>
                                                </div>
                                            </div>
                                            <button class="btn btn-primary store-btn-buy" data-item-id="{id}">BUY</button>
                                        </div>
                                    </div>`;

    const mod = new bootstrap.Modal(document.getElementById("modPurchase"));
    async function purchaseItem(event) {
        const btn = event.currentTarget;
        btn.disabled=true;
        const itemId = parseInt(event.currentTarget.dataset.itemId);
        const item = catalog.items[catalog.itemIdx.get(itemId)];

        if (item.price > Profile.get().gms) {
            alert("Not enough gm$");
            btn.disabled=false;
            return;
        }

        const response = await API.send(API.ENDPOINT.PROFILE.PURCHASE, {
            item_id:itemId,
            amount:1,
            index:catalog.itemIdx.get(itemId)
        });

        const purchaseNotification = document.getElementById("modPurchase");
        if (response.success) {
            Profile.get().setGmsBalance(response.balance);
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

        const items = await API.send(API.ENDPOINT.STORE.GET_ITEMS);
        const categories = await API.send(API.ENDPOINT.STORE.GET_CATEGORIES);

        for(const [idx, item] of items.entries()) {
            catalog.itemIdx.set(item.id, idx);
        }

        catalog.categories = categories;
        catalog.items=items;


        const display = document.getElementById("store-item-display");
        display.querySelector(".store-btn-buy").addEventListener("click", async (e)=>{await purchaseItem(e)});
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
            button.href=`#store/${child.id}`;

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
            btnToolbar.href=`#store/${category.parent.subCategory}`;
            btnToolbar.innerText=category.parent.name;

            const wrapper = document.createElement("div");
            wrapper.appendChild(btnToolbar);

            if (category.parent.subCategory==catalog.json.default) {
                btnToolbar.classList.add("selected");
                window.location.hash=`#store/${category.parent.subCategory}`;
                const subCat = createStoreSubCat(category.children, category.parent.subCategory, `cat${category.parent.subCategory}`);
                btnToolbar.parentElement.appendChild(subCat);
            }
            div.appendChild(wrapper);
        }
    }

    const init = (async function() {
        await initCatalog();
        await initStore();
    })();

    function isGun(itemId) {
        return (catalog.categories["0"].includes(itemId) || catalog.categories["1"].includes(itemId) || catalog.categories["2"].includes(itemId) || catalog.categories["3"].includes(itemId) || catalog.categories["4"].includes(itemId) || catalog.categories["101"].includes(itemId) || catalog.categories["106"].includes(itemId));
    }

    function createItemCatalogDOM(id, name, price, variation, img, notBuyable) {
        
        const html = storeCatalogTemplate
        .replaceAll("{id}", id)
        .replaceAll("{name}", name)
        .replaceAll("{var-name}", (variation!=null) ? variation : "")
        .replaceAll("{img-source}", `${img}.png`)
        .replaceAll("{price}", ((price!==null && price>0) ? `${price} gm$` : ""));

        const temp = document.createElement("template");
        temp.innerHTML = html.trim();
        const btn = temp.content.querySelector(".btn.btn-primary.store-btn-buy");

        if (price==null || price==0 || !Profile.get().isLoggedIn() || notBuyable) {
            if (price==null || price==0 || notBuyable)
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

    function createItemDOM(item){
        const display = document.getElementById("store-item-display");
        display.querySelector(".item-display-name").innerText = item.name;
        display.querySelector(".item-display-var").innerText=item.variation;
        display.querySelector(".item-display-des-holder p").innerHTML=item.description.replaceAll("\n", "<br>");
        const itemData = display.querySelector(".item-display-data");

        if (Object.hasOwn(item, "weight")) {
            if (item.weight>0) {
                const weight = item.weight / 1000;
                const format = Number.isInteger(weight) ? weight.toString() : Number(weight.toFixed(2)).toString();
                itemData.innerText=`Capacity cost ${(format)}`;
                itemData.style="display: block;";
            } else itemData.style="display: none;"
        } else itemData.style="display: none;"

        if (isGun(item.id))
            display.querySelector(".item-display-img").src=`http://static.hunterreborn.localhost:81/static/img/items/1024/${item.image}.png`;
        else display.querySelector(".item-display-img").src=`http://static.hunterreborn.localhost:81/static/img/items/256/${item.image}.png`;

        const btn = display.querySelector(".store-btn-buy");
        btn.dataset.itemId=item.id;

        if (!Profile.get().isLoggedIn()) {
            btn.innerText="Login to Buy";
            btn.classList.add("disabled");
        }else if (item.notBuyable) {
            btn.innerText="Not Buyable";
            btn.classList.add("disabled");
        } else if (Profile.get().gms < item.price) {
            btn.innerText="Not Enough gm$";
            btn.classList.add("disabled");
        } else {
            btn.innerText="BUY";
            btn.classList.remove("disabled");
        }

        window.scrollTo({top:0, behavior: "smooth"});
    }

    function getItemIds() {
        return (shop.selectedCategory !== -1 ? catalog.categories[shop.selectedCategory.toString()] : [...catalog.itemIdx.keys()]);
    }

    function createItems() {
        document.getElementById("store-btn-group").replaceChildren();

        const itemIds = getItemIds();

        document.getElementById("store-items").replaceChildren();

        const pageSize = catalog.total;
        const startIndex = catalog.total * shop.page;//shop.index;

        const maxLen = Math.min(pageSize, itemIds.length - startIndex);
        const totalPages = Math.ceil(itemIds.length / pageSize);

        for(let i=0; i<maxLen; i++) {
            const itemId = itemIds[startIndex + i];
            const item = catalog.items[catalog.itemIdx.get(itemId)];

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
        await init;

        const catId = window.location.hash.substring(7);

        if (catId.startsWith("item/")) {
            const itemId = parseInt(window.location.hash.substring(12));
            const item = catalog.items[catalog.itemIdx.get(itemId)];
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
        handleStore
    }
}());