class Icon {
    #name;
    #x;
    #y;
    #instance;

    constructor(name, x, y, instance) {
        this.#name=name;
        this.#x=x;
        this.#y=y;
        this.#instance=instance;
    }

    getX() {
        return this.#x;
    }

    getY() {
        return this.#y;
    }

    getInstance() {
        return this.#instance;
    }
}

class WorldMap {
    #container;
    #map;
    #icons;
    #holder;

    #zoom=1;

    #TILE_SIZE = 256;
    #MAP_SIZE = 32600;

    #OFFSET_X=0;
    #OFFSET_Y=0;

    #URL_BASE = `${HR.urls.static}/content/map/v7/tiles/`;

    #x=0;
    #y=0;

    #SETS = {
        lvl1: this.#URL_BASE+"2/",
        lvl2: this.#URL_BASE+"3/",
        lvl3: this.#URL_BASE+"4/",
        lvl4: this.#URL_BASE+"5/"
    };

    #dragging=false;
    #dragStartX=0;
    #dragStartY=0;
    #startOffsetX=0;
    #startOffsetY=0;

    constructor(container) {
        this.#container = document.getElementById(container);
        this.#holder = document.createElement("div");

        this.#map = document.createElement("div");
        this.#map.setAttribute("id", "map");
        this.#holder.appendChild(this.#map);
        this.#container.appendChild(this.#holder);

        this.#icons=[];

        this.setupEvents();

        this.render();
    }

    setupEvents() {
        this.#container.addEventListener("wheel", (e) => {
            e.preventDefault();

            const rect = this.#container.getBoundingClientRect();

            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            let oldZoom = this.#zoom;

            if (e.deltaY < 0)
                this.#zoom += 1;
            else this.#zoom -= 1;

            this.#zoom = Math.min(Math.max(this.#zoom, 1), 4);

            if (this.#zoom!=oldZoom)
                this.render();
        }, {
            passive: false
        });

        window.addEventListener("mousedown", (e) =>{
            if (e.button!==0)
                return;

            this.#dragging=true;
            this.#container.classList.add("dragging");
            this.#dragStartX=e.clientX;
            this.#dragStartY=e.clientY;

            this.#startOffsetX=this.#OFFSET_X;
            this.#startOffsetY=this.#OFFSET_Y;
        });

        window.addEventListener("mouseup", (e)=>{
            this.#dragging=false;
            this.#container.classList.remove("dragging");
        });

        this.#container.addEventListener("mousemove", (e)=>{
            if (!this.#dragging)
                return;

            const deltaX = e.clientX - this.#dragStartX;
            const deltaY = e.clientY - this.#dragStartY;

            this.#OFFSET_X = this.#startOffsetX + deltaX;
            this.#OFFSET_Y = this.#startOffsetY + deltaY;

            this.clampOffsets();

            const loc = this.getCenterWorldPosition();
            this.#x = loc.x;
            this.#y=loc.y;

            this.updateMapPos();
        });
    }

    getZoomInfo() {
        switch(this.#zoom) {
            case 1:
                return {
                    url: this.#SETS.lvl1,
                    columnsAndRows: 4,
                    size: 16
                };
            case 2:
                return {
                    url: this.#SETS.lvl2,
                    columnsAndRows: 8,
                    size: 16
                };
            case 3:
                return {
                    url: this.#SETS.lvl3,
                    columnsAndRows: 16,
                    size: 32
                };
            case 4:
                return {
                    url: this.#SETS.lvl4,
                    columnsAndRows: 32,
                    size: 32
                };
        }
    }

    clampOffsets() {
        const size = this.getZoomInfo().columnsAndRows * this.#TILE_SIZE;
        const width = this.#container.clientWidth - size;
        const height = this.#container.clientHeight - size;

        this.#OFFSET_X = Math.max(width - 500, Math.min(this.#OFFSET_X, 500));
        this.#OFFSET_Y = Math.max(height - 500, Math.min(this.#OFFSET_Y, 500));
    }

    getCenterWorldPosition() {
        const centerX = this.#container.clientWidth / 2;
        const centerY = this.#container.clientHeight / 2;

        const pixelX = centerX - this.#OFFSET_X;
        const pixelY = centerY - this.#OFFSET_Y;

        const size = this.getZoomInfo().columnsAndRows * this.#TILE_SIZE;
        const half = this.#MAP_SIZE / 2;

        return {
            x: (pixelX / size) * this.#MAP_SIZE - half,
            y: (pixelY / size) * this.#MAP_SIZE - half
        }
    }

    worldToMap(x, y) {
        const size = this.getZoomInfo().columnsAndRows * this.#TILE_SIZE;
        const half = this.#MAP_SIZE / 2;
        return {
            x: ((x +half) / this.#MAP_SIZE) * size,
            y: ((y +half) / this.#MAP_SIZE) * size
        }
    }

    centerOn(x, y) {
        const pixel = this.worldToMap(x, y);
        this.#OFFSET_X = (this.#container.clientWidth / 2) - pixel.x;
        this.#OFFSET_Y = (this.#container.clientHeight / 2) - pixel.y;

        this.#x=x;
        this.#y=y;
        this.updateMapPos();
    }

    moveToCurrentPos() {
        this.centerOn(this.#x, this.#y);
    }

    render() {
        this.#map.innerHTML="";

        const zoomInfo = this.getZoomInfo();

        const size = zoomInfo.columnsAndRows * this.#TILE_SIZE;

        this.#map.style.width = `${size}px`;
        this.#map.style.height = `${size}px`;

        for(let y=0; y<zoomInfo.columnsAndRows; y++) {
            for(let x=0; x<zoomInfo.columnsAndRows; x++) {
                const tile = document.createElement("div");
                tile.className="map-tile";

                tile.style.left = `${(x * this.#TILE_SIZE)}px`;
                tile.style.top = `${(zoomInfo.columnsAndRows - 1 - y) * this.#TILE_SIZE}px`;

                tile.style.backgroundImage = `url(${zoomInfo.url}${x}/${y}.jpg)`;
                this.#map.appendChild(tile);
            }
        }

        this.#icons.forEach(i=>{
            const pixels = this.worldToMap(i.getX(), i.getY());
            const _icon = i.getInstance();

            const zoomInfo = this.getZoomInfo();
            _icon.classList.remove("sprite_16");
            _icon.classList.remove("sprite_32");
            _icon.classList.add(`sprite_${zoomInfo.size}`);

            _icon.style.left = `${pixels.x - (zoomInfo.size / 2)}px`;
            _icon.style.top = `${pixels.y - (zoomInfo.size / 2)}px`;
        });

        this.centerOn(this.#x, this.#y);
    }

    updateMapPos() {
        const info = this.getZoomInfo();
        this.#holder.style.transform = `translate(${this.#OFFSET_X}px, ${this.#OFFSET_Y}px)`;
    }

    addIcon(name, x, y) {
        const icon = document.createElement("div");
        const zoomInfo = this.getZoomInfo();
        icon.classList.add(`sprite_${zoomInfo.size}`, "sprite", name);

        const pixels = this.worldToMap(x, y);
        icon.style.left = `${pixels.x - (zoomInfo.size / 2)}px`;
        icon.style.top = `${pixels.y - (zoomInfo.size / 2)}px`;

        this.#icons.push(new Icon(name, x, y, icon));

        this.#holder.appendChild(icon);

        return icon;
    }
}

