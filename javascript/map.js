(function() {
    const container = document.getElementById("map-container");
    const map = document.getElementById("map");
    let zoom=1;

    const TILE_SIZE=256;
    const tileSet = {
        0: {
            columns:4,
            rows:4,
            path:"https://static-hr.crecraftstudios.com/content/v7/tiles/2/"
        },

        1: {
            columns:8,
            rows:8,
            path:"https://static-hr.crecarftstudios.com/content/v7/tiles/3/"
        }
    };

    let offsetX=0;
    let offsetY=0;

    function getZoomInfo(zoomLevel) {
        if (zoomLevel<=2) {
            return {
                tileSet:0,
                scale:zoomLevel
            };
        } else {
            return {
                tileSet:1,
                scale:zoomLevel-2
            };
        }
    }

    function renderMap() {
        map.innerHTML="";

        const info = getZoomInfo(zoom);

        const tiles = tileSet[info.tileSet];

        const mapWidth = tiles.columns * TILE_SIZE;
        const mapHeight = tiles.rows * TILE_SIZE;

        map.style.width = `${mapWidth}px`;
        map.style.height = `${mapHeight}px`;

        for(let y=0; y<tiles.rows; y++) {
            for(let x=0; x<tiles.columns; x++) {
                const tile = document.createElement("div");
                tile.className="map-tile";

                tile.style.left = `${(x * TILE_SIZE)}px`;
                tile.style.top = `${(tiles.rows - 1 - y) * TILE_SIZE}px`;

                tile.style.backgroundImage = `url("${tiles.path}${x}/${y}.jpg")`;
                map.appendChild(tile);
            }
        }

        updateMapPos();
    }

    function setZoom(newZoom, mouseX, mouseY) {

    newZoom = Math.max(1, Math.min(6, newZoom));

    if (newZoom === zoom) {
        return;
    }

    const oldInfo = getZoomInfo(zoom);
    const newInfo = getZoomInfo(newZoom);

    const oldTiles = tileSet[oldInfo.tileSet];
    const newTiles = tileSet[newInfo.tileSet];

    const oldScale = oldInfo.scale;
    const newScale = newInfo.scale;

    const oldWidth = oldTiles.columns * TILE_SIZE;
    const oldHeight = oldTiles.rows * TILE_SIZE;

    const newWidth = newTiles.columns * TILE_SIZE;
    const newHeight = newTiles.rows * TILE_SIZE;

    const oldMapX = (mouseX - offsetX) / oldScale;
    const oldMapY = (mouseY - offsetY) / oldScale;

    const normalizedX = oldMapX / oldWidth;
    const normalizedY = oldMapY / oldHeight;

    zoom = newZoom;

    const newMapX = normalizedX * newWidth;
    const newMapY = normalizedY * newHeight;

    offsetX = mouseX - newMapX * newScale;
    offsetY = mouseY - newMapY * newScale;

    if (oldInfo.tileSet !== newInfo.tileSet)
        renderMap();
    else
        updateMapPos();
}

    function updateMapPos() {
        const info = getZoomInfo(zoom);

        map.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${info.scale})`;
    }

    container.addEventListener("wheel", function(e) {
        event.preventDefault();

        const rect = container.getBoundingClientRect();

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        if (e.deltaY < 0) {
            scale = Math.max(5, Math.min(0));
            setZoom(zoom + 1, mouseX, mouseY);
        } else {
            scale--;
            setZoom(zoom - 1, mouseX, mouseY);
        }
    }, {
        passive: false
    });

    let dragging=false;
    let dragStartX=0;
    let dragStartY=0;

    let startOffsetX=0;
    let startOffsetY=0;

    container.addEventListener("mousedown", function(e) {
        if (event.button !== 0)
            return;

        dragging=true;

        container.classList.add("dragging");

        dragStartX=e.clientX;
        dragStartY=e.clientY;

        startOffsetX=offsetX;
        startOffsetY=offsetY;
    });

    window.addEventListener("mousemove", function(e){
        if (!dragging)
            return;

        const deltaX = e.clientX - dragStartX;
        const deltaY = e.clientY - dragStartY;

        offsetX = startOffsetX + deltaX;
        offsetY = startOffsetY + deltaY;

        updateMapPos();
    });

    window.addEventListener("mouseup", function() {
        dragging=false;
        container.classList.remove("dragging");
    });

    renderMap();
})();