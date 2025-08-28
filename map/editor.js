const imageCache = new Map(); //This is for map export
let currentTab = "objects";
let tileSize = 64;
let trueTile = 64;
let timeoutId;
let mapTimeout;
function search() {
    const input = document.getElementById("searchBar").value.trim().replaceAll(" ","_").toLowerCase();
    document.querySelectorAll(`#${currentTab} [data-name]`).forEach(obj=>{
        if(!obj.dataset.name.includes(input)) {
            obj.parentElement.style.display = "none"
        } else {
            obj.parentElement.style.display = ""
        }
    })
}

function switchTab(tab) {
    currentTab = tab;

    document.getElementById("objects").style.display = "none";
    document.getElementById("npcs").style.display = "none";
    document.getElementById("maps").style.display = "none";
    document.getElementById("paths").style.display = "none";

    document.getElementById(tab).style.display = "";
    if(tab === "paths" || tab === "maps") {
        document.getElementById("searchBar").style.display = "none";
    } else {
        document.getElementById("searchBar").style.display = "";
        document.getElementById("searchBar").value = "";
        search()
    }
}
let currentMap = {
    ingameId: "m1003_1001",
    displayName: "Everbrook Mayor Front Yard",
    upperImg: false,
    paths: [],
    structures: [],
    objects: [],
    npcs: []
}
function renderMap() {
	document.getElementById("mapBg").setAttribute("href", "https://flatmmo.com/images/maps/" + currentMap.ingameId + ".png");
    if(currentMap.upperImg) {
		document.getElementById("mapUpper").setAttribute("href", "https://flatmmo.com/images/maps/" + currentMap.ingameId + "_upper.png");
    } else {
        document.getElementById("mapUpper").setAttribute("href", "");
    }

    document.getElementById("mapNpcs").innerHTML = "";
    for (const npc of currentMap.npcs) {
        renderNpcs(npc)
    }

    document.getElementById("mapObjects").innerHTML = "";
    for (const obj of currentMap.objects) {
        renderObjects(obj);
    }

    for (const obj of currentMap.structures) {
        renderObjects(obj);
    }

    document.getElementById("mapPaths").innerHTML = "";
    for (const path of currentMap.paths) {
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", path.x1 * 64);
        rect.setAttribute("y", path.y1 * 64);
        rect.setAttribute("width", (path.x2 - path.x1 + 1) * 64);
        rect.setAttribute("height", (path.y2 - path.y1 + 1) * 64);
        rect.setAttribute("data", `${path.x1} ${path.y1} ${path.x2} ${path.y2}`)
        rect.setAttribute("dest", path.destination)
        rect.setAttribute("fill", "rgba(0,0,255,0.3)");
        
        document.getElementById("mapPaths").appendChild(rect);
    }
}

function renderObjects(obj) {
    const data = Objects[obj.name];
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("data-name", obj.name);
    group.setAttribute("data-type", "Object");

    if (data.shadow) {
        const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
        image.setAttribute("href", "https://flatmmo.com/images/objects/" + obj.name + "1_shadow.png");

        image.setAttribute("x", obj.x * 64);
        image.setAttribute("y", obj.y * 64);
        image.setAttribute("width", data.width || 64);
        image.setAttribute("height", data.height || 64);
        group.append(image);
    }

    if (!data.noLower) {
        const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
        if (data.url) {
            image.setAttribute("href", data.url);
        } else if(data.item) {
            image.setAttribute("href", "https://flatmmo.com/images/items/" + obj.name + ".png");
        } else {
            image.setAttribute("href", "https://flatmmo.com/images/objects/" + obj.name + "1_lower.png");
        }

        image.setAttribute("x", obj.x * 64);
        image.setAttribute("y", obj.y * 64);
        image.setAttribute("width", data.width || 64);
        image.setAttribute("height", data.height || 64);
        group.append(image);
    }

    if(data.upper) {
        const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
        image.setAttribute("href", "https://flatmmo.com/images/objects/" + obj.name + "1_upper.png");

        image.setAttribute("x", obj.x * 64);
        image.setAttribute("y", (obj.y * 64) + 1);
        image.setAttribute("width", data.width || 64);
        image.setAttribute("height", data.height || 64);
        group.append(image);
    }

    document.getElementById("mapObjects").appendChild(group);

    interact(group).draggable({
        listeners: {
            start(event) {
                group.parentNode.appendChild(group); //This place the object atop of every other object
            },
            move(event) {
                const map = document.querySelector('#mapSvg');
                const { x, y } = event.client;
                const pt = map.createSVGPoint();
                pt.x = x;
                pt.y = y;
                const svgCoords = pt.matrixTransform(map.getScreenCTM().inverse());

                const newX = Math.floor(svgCoords.x / 64) * 64
                const newY = Math.floor(svgCoords.y / 64) * 64
                for (let image of group.children) {
                    image.setAttribute("x", newX);
                    image.setAttribute("y", newY);
                }
            },
            end(event) {
                const { x, y } = event.client;

                const map = document.querySelector('#mapSvg');
                const mapBox = map.getBoundingClientRect();
                if (x >= mapBox.left && x <= mapBox.right && y >= mapBox.top && y <= mapBox.bottom) {
                    const mapX = Math.floor((x - mapBox.x) / trueTile);
                    const mapY = Math.floor((y - mapBox.y) / trueTile);
                    obj.x = mapX;
                    obj.y = mapY;

                    if(data.structure) {
                        const index = currentMap.structures.indexOf(obj);
                        currentMap.structures.push(currentMap.structures.splice(index, 1)[0]);
                    } else {
                        const index = currentMap.objects.indexOf(obj);
                        currentMap.objects.push(currentMap.objects.splice(index, 1)[0]);
                    }
                    renderMap();
                } else {
                    if(data.structure) {
                        const index = currentMap.structures.indexOf(obj);
                        currentMap.structures.splice(index, 1)
                    } else {
                        const index = currentMap.objects.indexOf(obj);
                        currentMap.objects.splice(index, 1)
                    }
                    renderMap();
                }
            }
        }
    })
}

function renderNpcs(npc) {
    const data = NPCs[npc.name];
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
    image.setAttribute("href", "https://flatmmo.com/images/npcs/" + npc.name + "_stand1.png");
    image.setAttribute("x", npc.x * 64);
    image.setAttribute("y", npc.y * 64);
    image.setAttribute("width", data.width || 64);
    image.setAttribute("height", data.height || 128);
    group.appendChild(image)
    group.setAttribute("data-name", npc.name);
    group.setAttribute("data-type", "NPC");

    document.getElementById("mapNpcs").appendChild(group);

    interact(group).draggable({
        listeners: {
            start(event) {
                group.parentNode.appendChild(group)
            },
            move(event) {
                const { x, y } = event.client;
                const map = document.querySelector('#mapSvg');
                const pt = map.createSVGPoint();
                pt.x = x;
                pt.y = y;
                const svgCoords = pt.matrixTransform(map.getScreenCTM().inverse());

                const newX = Math.floor(svgCoords.x / 64) * 64
                const newY = Math.floor(svgCoords.y / 64) * 64
                image.setAttribute("x", newX);
                image.setAttribute("y", newY);
            },
            end(event) {
                const { x, y } = event.client;

                const map = document.querySelector('#mapSvg');
                const mapBox = map.getBoundingClientRect();
                if (x >= mapBox.left && x <= mapBox.right && y >= mapBox.top && y <= mapBox.bottom) {
                    const mapX = Math.floor((x - mapBox.x) / trueTile);
                    const mapY = Math.floor((y - mapBox.y) / trueTile);
                    npc.x = mapX;
                    npc.y = mapY;

                    const index = currentMap.npcs.indexOf(npc);
                    currentMap.npcs.push(currentMap.npcs.splice(index, 1)[0]);
                    renderMap()
                } else {
                    const index = currentMap.npcs.indexOf(npc);
                    currentMap.npcs.splice(index, 1)
                    renderMap()
                }
            }
        }
    })
}

function loadMap(mapId) {
    mapId = mapId || document.getElementById("mapId").value.trim().replaceAll(" ", "_");
    if(mapId[0] !== "m") {
        mapId = "m" + mapId;
    }

    if(Maps.hasOwnProperty(mapId)) {
        currentMap = Maps[mapId];
        renderMap()
        document.getElementById("mapId").value = mapId.slice(1);
        document.getElementById("mapName").value = currentMap.displayName;
        document.getElementById("hasUpper").checked = currentMap.upperImg;
        document.getElementById("allPaths").innerHTML = ""
        currentMap.paths.forEach(path=>addPath(path));
    }
}

function debounce() {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(()=>{
        updateImageOption()
    }, 500)
}

function changeMapId() {
    clearTimeout(mapTimeout);
    mapTimeout = setTimeout(()=>{
        let mapId = document.getElementById("mapId").value.trim().replaceAll(" ", "_");
        if(mapId[0] !== "m") {
            mapId = "m" + mapId;
        }
        currentMap.ingameId = mapId;
        renderMap();
    }, 500)
}

function toggleOptions() {
    const options = document.getElementById("config");
    if (options.style.display === "none") {
        options.style.display = ""
    } else {
        options.style.display = "none"
    }
}

function updateImageOption() {
    const type = document.getElementById("editor-type").value;
    const width = document.getElementById("editor-width").value ? document.getElementById("editor-width").value : 64;
    const height = document.getElementById("editor-height").value ? document.getElementById("editor-height").value : type === "NPC" ? 128 : 64
    const name = document.getElementById("editor-name").value.trim().replaceAll(" ", "_");

    document.getElementById("editor-image").setAttribute("viewBox",`0 0 ${width} ${height}`)
    
    document.getElementById("editor-image-shadow").setAttribute("href", "");
    document.getElementById("editor-image-upper").setAttribute("href", "");
    document.getElementById("editor-image-lower").setAttribute("href", "");


    if(type === "NPC") {
        document.getElementById("editor-image-lower").setAttribute("href", "https://flatmmo.com/images/npcs/" + name + "_stand1.png");
        return;
    } else if(document.getElementById("editor-url").value) {
        document.getElementById("editor-image-lower").setAttribute("href", document.getElementById("editor-url").value);
        return;
    } else if (document.getElementById("editor-item").checked) {
        document.getElementById("editor-image-lower").setAttribute("href", "https://flatmmo.com/images/items/" + name + ".png");
        return;
    }
    
    let path = "https://flatmmo.com/images/objects/";

    if(document.getElementById("editor-shadow").checked) {
        document.getElementById("editor-image-shadow").setAttribute("href", path + name + "1_shadow.png");
    }

    if(document.getElementById("editor-upper").checked) {
        document.getElementById("editor-image-upper").setAttribute("href", path + name + "1_upper.png");
    }

    if(!document.getElementById("editor-noLower").checked) {
        document.getElementById("editor-image-lower").setAttribute("href", path + name + "1_lower.png");
    }
}

function updateItemOption(type, name) {
    const item = type === "NPC" ? NPCs[name] : Objects[name];
    document.getElementById("editor-type").value = type;
    document.getElementById("editor-name").value = name;
    document.getElementById("editor-label").value = item.label || "";
    document.getElementById("editor-description").value = item.description || "";
    document.getElementById("editor-itemPage").value = item.itemPage || "";
    document.getElementById("editor-url").value = item.url || "";
    document.getElementById("editor-width").value = item.width || "";
    document.getElementById("editor-height").value = item.height || "";
    document.getElementById("editor-structure").checked = item.structure || "";
    document.getElementById("editor-item").checked = item.item || "";
    document.getElementById("editor-upper").checked = item.upper || "";
    document.getElementById("editor-shadow").checked = item.shadow || "";
    document.getElementById("editor-noLower").checked = item.noLower || "";
    document.getElementById("editor-noInspect").checked = item.noInspect || "";
    updateImageOption()
}

function resetItemOptions() {
    document.getElementById("editor-type").value = "Object";
    document.getElementById("editor-name").value = "";
    document.getElementById("editor-label").value = "";
    document.getElementById("editor-description").value = "";
    document.getElementById("editor-itemPage").value = "";
    document.getElementById("editor-url").value = "";
    document.getElementById("editor-width").value = "";
    document.getElementById("editor-height").value = "";
    document.getElementById("editor-structure").checked = "";
    document.getElementById("editor-item").checked = "";
    document.getElementById("editor-upper").checked = "";
    document.getElementById("editor-shadow").checked = "";
    document.getElementById("editor-noLower").checked = "";
    document.getElementById("editor-noInspect").checked = "";
    updateImageOption()
}

function deleteItemOptions() {
    const type = document.getElementById("editor-type").value;
    const internalName = document.getElementById("editor-name").value.trim().replaceAll(" ", "_");
	
	if(internalName === "") return;
    if(type === "Object") {
        delete Objects[internalName];
        document.getElementById("objectList-" + internalName).remove();
        currentMap.objects = currentMap.objects.filter(o=>o.name !== internalName);
        currentMap.structures = currentMap.structures.filter(o=>o.name !== internalName);
    } else {
        delete NPCs[internalName];
        document.getElementById("npcList-" + internalName).remove()
        currentMap.npcs = currentMap.npcs.filter(o=>o.name !== internalName);
    }
    renderMap();
}

function saveItemOptions() {
    let item = {};

    const type = document.getElementById("editor-type").value;
    const internalName = document.getElementById("editor-name").value.trim().replaceAll(" ", "_");
	
	if(internalName === "") return;

    const displayName = document.getElementById("editor-label").value.trim();
    const description = document.getElementById("editor-description").value.trim();
    const itemPage = document.getElementById("editor-itemPage").value.trim();
    const url = document.getElementById("editor-url").value.trim();
    const width = document.getElementById("editor-width").value;
    const height = document.getElementById("editor-height").value;
    const structure = document.getElementById("editor-structure").checked;
    const isItem = document.getElementById("editor-item").checked;
    const upper = document.getElementById("editor-upper").checked;
    const shadow = document.getElementById("editor-shadow").checked;
    const noLower = document.getElementById("editor-noLower").checked;
    const noInspect = document.getElementById("editor-noInspect").checked;

    item.label = displayName || snakeToTitle(internalName);
	if (description !== "") {
		item.description = description;
	}
	if(itemPage !== "") {
		item.itemPage = itemPage;
	}
	if(url !== "") {
		item.url = url;
	}
	if(width !== "") {
		item.width = width;
	}
	if(height !== "") {
		item.height = height;
	}
    if(structure) {
        item.structure = true;
    }
    if(isItem) {
        item.isItem = true;
    }
    if(upper) {
        item.upper = true;
    }
    if(shadow) {
        item.shadow = true;
    }
    if(noLower) {
        item.noLower = true;
    }
    if(noInspect) {
        item.noInspect = true;
    }

    if(type === "Object") {
        Objects[internalName] = item;
        addObjectToList(internalName);
    } else {
        NPCs[internalName] = item;
        addNPCToList(internalName);
    }
    console.log("added", type, item)
}

function newMap() {
    currentMap = {
        ingameId: "",
        displayName: "",
        upperImg: false,
        paths: [],
        structures: [],
        objects: [],
        npcs: []
    }
    document.getElementById("mapId").value = "";
    document.getElementById("mapName").value = "";
    document.getElementById("hasUpper").checked = false;
    document.getElementById("allPaths").innerHTML = "";
    renderMap();
}

function addMap() {
    let mapId = document.getElementById("mapId").value.trim().replaceAll(" ","_");

    if(mapId === "") {return};

    if(mapId[0] !== "m") {
        mapId = "m" + mapId;
    }
    Maps[mapId] = currentMap;
    addMapToList(mapId);
}

function saveAllMaps() {
    const api = new mw.Api();
    const params = {
		action: 'edit',
		title: 'MediaWiki:InteractiveMap/Maps.js',
		text: 'const Maps = ' + JSON.stringify(Maps, null, "\t"),
        summary: "Maps data saved by Map Editor via API",
		format: 'json'
	};

    api.postWithToken( 'csrf', params ).done( function ( data ) {
        console.log( data );
    } );
}

function saveItems() {
    const api = new mw.Api();
    const objParams = {
		action: 'edit',
		title: 'MediaWiki:InteractiveMap/Objects.js',
		text: 'const Objects = ' + JSON.stringify(Objects, null, "\t"),
        summary: "Objects data saved by Map Editor via API",
		format: 'json'
	};
    api.postWithToken( 'csrf', objParams ).done( function ( data ) {
        console.log( data );
    } );

    const npcParams = {
		action: 'edit',
		title: 'MediaWiki:InteractiveMap/NPCs.js',
		text: 'const NPCs = ' + JSON.stringify(NPCs, null, "\t"),
        summary: "NPCs data saved by Map Editor via API",
		format: 'json'
	};

    api.postWithToken( 'csrf', npcParams ).done( function ( data ) {
        console.log( data );
    } );
}

function initStyle() {
    const style = document.createElement("style");
    style.innerHTML = `

        #mw-content-wrapper {
            width: -webkit-fill-available;
            max-width: 100%;
        }
        #mapEditor {
            display: flex;
            >div {
                height: 100vh;
            }
        }
        #items button {
            width: 100%;
        }
        .lists {
            display: grid;
            grid-template-columns: auto auto auto;
            align-content: start;
            justify-content: start;
            height: 90vh;
            overflow-x: hidden;
            overflow-y: scroll;
            scrollbar-width: thin;
            text-align: center;
            width: 322px;
        }
        .listItem {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100px;
            max-height: 100px;
            background-color: bisque;
            border: 2px solid black;
            border-radius: 10px;
            cursor: pointer;
            user-select: none;
        }
        #paths {
            display: block;
            width: 322px;
            background-color: wheat;
        }
        #allPaths{
            div {
                display: grid;
                grid-template-columns: 1fr 1fr;
                column-gap: 5px;
                height: min-content;
                margin: auto;
                padding: 5px;
            }
            div:not(:first-child) {
                border-top: 1px solid black;
            }
        }
        #maps div {
            width: 98px;
            min-height: 70px;
            margin: 1px;
            text-transform: capitalize;
        }
        .listItemSvg {
            width: 64px;
            height: 64px;
        }
        #map {
            width: 1536px;
        }
        #mapSvg>g {
            width: 64px;
            height: 64px;
        }
        #bottomBar {
            display: grid;
            grid-template-columns: repeat(5,auto);
            user-select: none;
        }
        rect.tile {
            width: 64px;
            height: 64px;
            fill: transparent;
            stroke: rgba(0,0,0,0.2);
            stroke-width: 1;
        }
        rect[fill^="url(#grid)"] {
            pointer-events: none;
        }
        .config {
            display: grid;
            grid-template-columns: auto auto;
            width: 430px;
            position:absolute;
            right: 0;
            padding: 10px;
            background-color: #323437;
            color: aquamarine;
        }
        .sliderCheckbox {
            -webkit-appearance: none;
            appearance: none;
            position: relative;
            width: 28px;
            height: 15px;
            border-radius: 15px;
            background-color: #ccc;
            outline: none;
            cursor: pointer;
            transition: background-color 0.3s;
            justify-self: anchor-center;
        }

        .sliderCheckbox::before {
            content: '';
            position: absolute;
            top: 2.5px;
            left: 3px;
            width: 10px;
            height: 10px;
            background-color: #fff;
            border-radius: 50%;
            transition: transform 0.3s;
        }

        .sliderCheckbox:checked {
            background-color: #4CAF50;
        }

        .sliderCheckbox:checked::before {
            transform: translateX(14px);
        }

        .bigSlider {
            width: 50px;
            height: 25px;
            margin-top: 1rem;

            &::before {
                width: 18px;
                height: 18px;
            }
            &:checked::before {
                transform: translateX(25px);
            }
        }
            
        .dragging {
            z-index: 1000;
        }`
        document.head.appendChild(style)
}

function initConfig() {
    const config = document.querySelector(".config");    
    config.innerHTML += `
        <button style="position: absolute;right: 10px;top: 10px;cursor: pointer;" onclick="toggleOptions()">X</button>
                    <div style="grid-column: 1 / span 2;text-align: center;">
                        <svg id="editor-image" viewBox="0 0 64 64" style="height:100px;max-width:430px">
                            <image id="editor-image-shadow" href=""></image>
                            <image id="editor-image-lower" href=""></image>
                            <image id="editor-image-upper" href="" y="1"></image>
                        </svg>
                    </div>
                    <label for="editor-type">Resource Type</label>
                    <select id="editor-type" onchange="debounce()">
                        <option value="Object">Object</option>
                        <option value="NPC">NPC</option>
                    </select>
                    <label for="editor-name">internal_name</label>
                    <input type="text" id="editor-name" placeholder="bamboo_bed" oninput="debounce()">
                    <label for="editor-label">Item Name</label>
                    <input type="text" id="editor-label" placeholder="Bamboo Bed">
                    <label for="editor-description">Description</label>
                    <input type="text" id="editor-description" placeholder="Restores the sleep">
                    <label for="editor-itemPage">Item Page</label>
                    <input type="text" id="editor-itemPage" placeholder="Sleep">
                    <label for="editor-url">Image URL (only if external)</label>
                    <input type="text" id="editor-url" placeholder="example.com/image.png" onchange="debounce()">
                    <label for="editor-width">Width (only if not 64)</label>
                    <input type="number" id="editor-width" oninput="debounce()" placeholder="Default is always 64">
                    <label for="editor-height">Height (only if not default)</label>
                    <input type="number" id="editor-height" placeholder="Default for npc is 128" oninput="debounce()">
                    <label for="editor-structure">Is Structure (has UI/does something)</label>
                    <input type="checkbox" id="editor-structure" class="sliderCheckbox bigSlider">
                    <label for="editor-item">Is Ground Item (image location)</label>
                    <input type="checkbox" id="editor-item" onchange="debounce()" class="sliderCheckbox bigSlider">
                    <label for="editor-upper">Has Upper Image</label>
                    <input type="checkbox" id="editor-upper" onchange="debounce()" class="sliderCheckbox bigSlider">
                    <label for="editor-shadow">Has Shadow</label>
                    <input type="checkbox" id="editor-shadow" onchange="debounce()" class="sliderCheckbox bigSlider">
                    <label for="editor-noLower">Doesn't have Lower Image</label>
                    <input type="checkbox" id="editor-noLower" onchange="debounce()" class="sliderCheckbox bigSlider">
                    <label for="editor-noInspect">Can't inspect (use it on doors/ladders)</label>
                    <input type="checkbox" id="editor-noInspect" class="sliderCheckbox bigSlider">
                    <div style="display: flex;grid-column: 1 / 2 span;flex-direction: column;">
                        <button type="button" onclick="resetItemOptions()">RESET</button>
                        <button type="button" onclick="deleteItemOptions()">DELETE</button>
                        <button type="button" onclick="saveItemOptions()">SAVE</button>
                    </div>`

}

function init() {
    initStyle()
    const mapSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    mapSvg.id = "mapSvg";
    mapSvg.setAttribute("viewBox", "0 0 1536 896");
    document.getElementById("map").insertAdjacentElement("afterbegin", mapSvg);

    initConfig();
    const objTabBtn = document.createElement("button");
    objTabBtn.innerText = "Objects";
    objTabBtn.onclick = () => switchTab("objects");

    const npcTabBtn = document.createElement("button");
    npcTabBtn.innerText = "NPCs";
    npcTabBtn.onclick = () => switchTab("npcs");

    const mapTabBtn = document.createElement("button");
    mapTabBtn.innerText = "MAPS";
    mapTabBtn.onclick = () => switchTab("maps");

    const pathTabBtn = document.createElement("button");
    pathTabBtn.innerText = "PATHS";
    pathTabBtn.onclick = () => switchTab("paths");

    const divBtns = document.querySelector("#items div");
    divBtns.appendChild(objTabBtn);
    divBtns.appendChild(npcTabBtn);
    divBtns.appendChild(mapTabBtn);
    divBtns.appendChild(pathTabBtn);

    const addPathBtn = document.createElement("button");
    addPathBtn.innerText = "Add Path";
    addPathBtn.onclick = () => addPath();

    const removePathBtn = document.createElement("button");
    removePathBtn.innerText = "Remove Path";
    removePathBtn.onclick = () => removePath();

    const pathsBtnDiv = document.querySelector("#paths div:last-child");
    pathsBtnDiv.appendChild(addPathBtn);
    pathsBtnDiv.appendChild(removePathBtn);

    const searchInput = document.createElement("input");
    searchInput.id = "searchBar";
    searchInput.type = "text";
    searchInput.placeholder = "Search";
    searchInput.style.width = "-webkit-fill-available";
    searchInput.oninput = () => search();
    document.getElementById("objects").insertAdjacentElement("beforebegin", searchInput);

    createLists();
    const svg = document.getElementById("mapSvg");

    const bg = document.createElementNS("http://www.w3.org/2000/svg", "image");
    bg.id = "mapBg";
	bg.setAttribute("href", "https://flatmmo.com/images/maps/m1001_1001.png");
	bg.setAttribute("x", 0);
	bg.setAttribute("y", 0);
	bg.setAttribute("width", 1536);
	bg.setAttribute("height", 896);
	svg.appendChild(bg);
    
    const upper = document.createElementNS("http://www.w3.org/2000/svg", "image");
    upper.id = "mapUpper";
	upper.setAttribute("href", "https://flatmmo.com/images/maps/m1001_1001_upper.png");
    upper.setAttribute("x", 0);
    upper.setAttribute("y", 1);
    upper.setAttribute("width", 1536);
    upper.setAttribute("height", 896);
    svg.appendChild(upper);
    
    const paths = document.createElementNS("http://www.w3.org/2000/svg", "g");
    paths.id = "mapPaths";
    svg.appendChild(paths);
    
    const objects = document.createElementNS("http://www.w3.org/2000/svg", "g");
    objects.id = "mapObjects";
    svg.appendChild(objects);

    const npcs = document.createElementNS("http://www.w3.org/2000/svg", "g");
    npcs.id = "mapNpcs";
    svg.appendChild(npcs);

    //This is the grid above the map
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const pattern = document.createElementNS("http://www.w3.org/2000/svg", "pattern");
    const rectGrid = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    pattern.id = "grid";
    pattern.setAttribute("width", 64);
    pattern.setAttribute("height", 64);
    pattern.setAttribute("patternUnits", "userSpaceOnUse");
    rectGrid.setAttribute("width", 64);
    rectGrid.setAttribute("height", 64);
    rectGrid.setAttribute("fill", "none");
    rectGrid.setAttribute("stroke", "black");
    rectGrid.setAttribute("stroke-width", 0.25);
    rect.setAttribute("width", "100%");
    rect.setAttribute("height", "100%");
    rect.setAttribute("fill", "url(#grid)");
    pattern.appendChild(rectGrid);
    defs.appendChild(pattern);
    svg.appendChild(defs);
    svg.appendChild(rect);

    tileSize = Number((mapSvg.getBoundingClientRect().width / 24).toFixed(2)) / 64;
    trueTile = tileSize * 64;
    
    

    svg.addEventListener("contextmenu", (e) => {
        const obj = e.target.closest("[data-name]");
        if (obj) {
            e.preventDefault();
            updateItemOption(obj.dataset.type, obj.dataset.name);
            document.getElementById("config").style.display = ""
        }
    })

    const bottomBar = document.getElementById("bottomBar");
    
    const newMapBtn = document.createElement("button");
    newMapBtn.innerText = "NEW MAP";
    newMapBtn.onclick = () => newMap();
    bottomBar.appendChild(newMapBtn);

    const saveMapBtn = document.createElement("button");
    saveMapBtn.innerText = "Add Map";
    saveMapBtn.onclick = () => addMap();
    bottomBar.appendChild(saveMapBtn);
    
    const mapIdInput = document.createElement("input");
    mapIdInput.type = "text";
    mapIdInput.id = "mapId";
    mapIdInput.oninput = () => changeMapId();
    mapIdInput.placeholder = "map_id (1001_1002)";
    bottomBar.appendChild(mapIdInput);
    
    const mapNameInput = document.createElement("input");
    mapNameInput.type = "text";
    mapNameInput.id = "mapName";
    mapNameInput.oninput = function() {
        currentMap.displayName = this.value
    };
    mapNameInput.placeholder = "Everbrook Bank";
    bottomBar.appendChild(mapNameInput);

    const upperDiv = document.createElement("div");
    upperDiv.style.cssText = "display: flex;align-items: center;";
    bottomBar.appendChild(upperDiv);


    const upperCheckbox = document.createElement("input");
    upperCheckbox.type = "checkbox";
    upperCheckbox.id = "hasUpper";
    upperCheckbox.className = "sliderCheckbox";
    upperCheckbox.onchange = function() {
        currentMap.upperImg = this.checked;
        renderMap();
    }
    upperDiv.appendChild(upperCheckbox);

    const upperLabel = document.createElement("label");
    upperLabel.setAttribute("for","hasUpper");
    upperLabel.innerText = "Has Upper Image";
    upperDiv.appendChild(upperLabel);

    const saveAllMapsBtn = document.createElement("button");
    saveAllMapsBtn.innerText = "Save All Maps";
    saveAllMapsBtn.onclick = () => saveAllMaps();
    bottomBar.appendChild(saveAllMapsBtn);

    const saveItemsBtn = document.createElement("button");
    saveItemsBtn.innerText = "Save Items";
    saveItemsBtn.onclick = () => saveItems();
    bottomBar.appendChild(saveItemsBtn);

    const exportImageBtn = document.createElement("button");
    exportImageBtn.innerText = "Export Image";
    exportImageBtn.onclick = () => exportMapImage();
    bottomBar.appendChild(exportImageBtn);

    const toggleOptionsBtn = document.createElement("button");
    toggleOptionsBtn.innerText = "TOGGLE OPTIONS";
    toggleOptionsBtn.onclick = () => toggleOptions();
    bottomBar.appendChild(toggleOptionsBtn);

    document.querySelectorAll("input").forEach(el=>el.setAttribute("autocomplete","off"))

    window.onresize = ()=>{
        tileSize = Number((mapSvg.getBoundingClientRect().width / 24).toFixed(2)) / 64;
        trueTile = tileSize * 64;
    }

    loadMap("m1001_1002")
}

function createLists() {
    for (const object in Objects) {
        addObjectToList(object);
    }
    for (const npc in NPCs) {
        addNPCToList(npc);
    }
    for (const map in Maps) {
        addMapToList(map);
    }
}

function addObjectToList(object) {
        const objectList = document.getElementById("objects");
        const data = Objects[object]

        const div = document.createElement("div");
        div.id = "objectList-" + object;
        div.classList = "listItem draggable";
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.classList = "listItemSvg";
        svg.setAttribute("viewBox", `0 0 ${data.width || 64} ${data.height || 64}`);
        svg.setAttribute("data-name", object)
        svg.setAttribute("data-type", data.structure ? "structures" : "objects");

        if (data.shadow) {
            const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
            image.setAttribute("href", "https://flatmmo.com/images/objects/" + object + "1_shadow.png");

            image.setAttribute("width", data.width || 64);
            image.setAttribute("height", data.height || 64);
            svg.append(image);
        }

        if (!data.noLower) {
            const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
            if (data.url) {
                image.setAttribute("href", data.url);
            } else if(data.item) {
                image.setAttribute("href", "https://flatmmo.com/images/items/" + object + ".png");
            } else {
                image.setAttribute("href", "https://flatmmo.com/images/objects/" + object + "1_lower.png");
            }

            image.setAttribute("width", data.width || 64);
            image.setAttribute("height", data.height || 64);
            svg.append(image);
        }

        if(data.upper) {
            const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
            image.setAttribute("href", "https://flatmmo.com/images/objects/" + object + "1_upper.png");

            image.setAttribute("y", 1);
            image.setAttribute("width", data.width || 64);
            image.setAttribute("height", data.height || 64);
            svg.append(image);
        }
        div.appendChild(svg);
        div.innerHTML += `<span>${data.label || object}</span>`;
        const oldEl = document.querySelector("#items #" + div.id)
        if(oldEl) {
            oldEl.replaceWith(div)
        } else {
            objectList.appendChild(div)
        }
}

function addNPCToList(npc) {
    const npcList = document.getElementById("npcs");
    const data = NPCs[npc];
    const div = document.createElement("div");
    div.id = "npcList-" + npc;
    div.classList = "listItem draggable";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("data-name", npc)
    svg.setAttribute("data-type", "npcs");
    svg.classList = "listItemSvg";
    svg.setAttribute("viewBox", `0 0 ${data.width || 64} ${data.height || 128}`);
    const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
    image.setAttribute("href", "https://flatmmo.com/images/npcs/" + npc + "_stand1.png");
    image.setAttribute("width", data.width || 64);
    image.setAttribute("height", data.height || 128);

    svg.appendChild(image)
    div.appendChild(svg)
    div.innerHTML += `<span>${data.label || object}</span>`;
    const oldEl = document.querySelector("#items #" + div.id)
    if(oldEl) {
        oldEl.replaceWith(div)
    } else {
        npcList.appendChild(div)
    }
}

function addMapToList(map) {
    if(document.getElementById("mapList-" + map)) {
        return
    }

    const mapList = document.getElementById("maps");
    const div = document.createElement("div");
    div.id = "mapList-" + map;
    div.className = "listItem";
    div.setAttribute("data-name", map)
    div.innerText = map.replaceAll("_", " ");
    div.onclick = () => loadMap(map);
    mapList.appendChild(div)
}

function updatePaths() {
    currentMap.paths = [];
    document.querySelectorAll("#allPaths div").forEach(el=>{
        const inputs = Array.from(el.querySelectorAll("input:not(:last-child)")).map(inp => inp.value);
        if(inputs.includes("")){return}

        let destination = inputs[4].trim().replaceAll(" ", "_");
        if (destination[0] !== "m") {
            destination = "m" + destination
        }
        
        const path = {
            x1: parseInt(inputs[0]),
            x2: parseInt(inputs[1]),
            y1: parseInt(inputs[2]),
            y2: parseInt(inputs[3]),
            destination,
            ignoreDraw: el.querySelector("input:last-child").checked,
        }
        currentMap.paths.push(path)
    })
    renderMap()
}

function addPath(path) {
    const pathDiv = document.createElement("div");
    const x1span = document.createElement("span");
    x1span.innerText = "X1";
    const x1input = document.createElement("input");
    x1input.type = "number";
    x1input.min = "0";
    x1input.max = "23";
    x1input.setAttribute("autocomplete","off");
    x1input.oninput = () => updatePaths();
    
    const x2span = document.createElement("span");
    x2span.innerText = "X2";
    const x2input = document.createElement("input");
    x2input.type = "number";
    x2input.min = "0";
    x2input.max = "23";
    x2input.setAttribute("autocomplete","off");
    x2input.oninput = () => updatePaths();
    
    const y1span = document.createElement("span");
    y1span.innerText = "Y1";
    const y1input = document.createElement("input");
    y1input.type = "number";
    y1input.min = "0";
    y1input.max = "13";
    y1input.setAttribute("autocomplete","off");
    y1input.oninput = () => updatePaths();
    
    const y2span = document.createElement("span");
    y2span.innerText = "Y2";
    const y2input = document.createElement("input");
    y2input.type = "number";
    y2input.min = "0";
    y2input.max = "13";
    y2input.setAttribute("autocomplete","off");
    y2input.oninput = () => updatePaths();
    
    const destspan = document.createElement("span");
    destspan.innerText = "Destination";
    const destinput = document.createElement("input");
    destinput.type = "text";
    destinput.min = "0";
    destinput.max = "13";
    destinput.setAttribute("autocomplete","off");
    destinput.oninput = () => updatePaths();

    const ignorespan = document.createElement("span");
    ignorespan.innerText = "Don't draw (used for ladders and doors)";
    const ignoreinput = document.createElement("input");
    ignoreinput.type = "checkbox";
    ignoreinput.className = "sliderCheckbox bigSlider"
    ignoreinput.oninput = () => updatePaths();

    if (path) {
        x1input.value = path.x1;
        x2input.value = path.x2;
        y1input.value = path.y1;
        y2input.value = path.y2;
        destinput.value = path.destination;
        ignoreinput.checked = path.ignoreDraw;
    }

    pathDiv.appendChild(x1span);
    pathDiv.appendChild(x1input);
    pathDiv.appendChild(x2span);
    pathDiv.appendChild(x2input);
    pathDiv.appendChild(y1span);
    pathDiv.appendChild(y1input);
    pathDiv.appendChild(y2span);
    pathDiv.appendChild(y2input);
    pathDiv.appendChild(destspan);
    pathDiv.appendChild(destinput);
    pathDiv.appendChild(ignorespan);
    pathDiv.appendChild(ignoreinput);
    document.getElementById("allPaths").appendChild(pathDiv);
}

function removePath() {
    document.querySelector("#allPaths div:last-child").remove();
    updatePaths();
}

function getWidthHeigh(type, object) {
    let w = 0;
    let h = 0;
    if(type === "structures" || type === "objects") {
        w = Objects[object]?.width || 64;
        h = Objects[object]?.height || 64;
    } else {
        w = NPCs[object]?.width || 64;
        h = NPCs[object]?.height || 128;
    }
    return [w * tileSize, h * tileSize]
}

function addToMap(type, item, x, y) {
    currentMap[type].push({
        name: item,
        x,
        y
    })

    if(type === "structures" || type === "objects") {
        renderObjects({
            name: item,
            x,
            y
        })
    } else {
        renderNpcs({
            name: item,
            x,
            y
        })
    }
}

function snakeToTitle (s) {
	return s.replace (/^[-_]*(.)/, (_, c) => c.toUpperCase()).replace (/[-_]+(.)/g, (_, c) => ' ' + c.toUpperCase());
}

async function exportMapImage() {
    const svgElement = document.getElementById('mapSvg');

    const clonedSvg = svgElement.cloneNode(true);
    const imageElements = clonedSvg.querySelectorAll('image');

    const conversionPromises = [];

    imageElements.forEach(image => {
      const originalUrl = image.getAttribute('href');
      if (originalUrl && originalUrl.startsWith('http')) {
        let base64Promise;

        if (imageCache.has(originalUrl)) {
          base64Promise = imageCache.get(originalUrl);
        } else {

          const proxyUrl = 'https://flatmmo.wiki/custom/proxyImages.php?url=' + encodeURIComponent(originalUrl);
          base64Promise = fetch(proxyUrl)
            .then(response => response.blob())
            .then(blob => new Promise(resolve => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result);
              reader.readAsDataURL(blob);
            }));

          imageCache.set(originalUrl, base64Promise);
        }

        conversionPromises.push(
          base64Promise.then(base64Data => {
            image.setAttribute('href', base64Data);
          })
        );
      }
    });

    await Promise.all(conversionPromises);

    const svgData = new XMLSerializer().serializeToString(clonedSvg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    const canvas = document.createElement('canvas');
    const img = new Image();

    await new Promise(resolve => {
      img.onload = () => {
        canvas.width = 1536;
        canvas.height = 896;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        resolve();
      };
      img.src = svgUrl;
    });

    URL.revokeObjectURL(svgUrl);
    
    const pngBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(pngBlob);
    downloadLink.download = 'customMap.png';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
}

init()
renderMap()

// todos os objetos e npcs ficam arrastáveis
interact('.draggable').draggable({
    listeners: {
        start(event) {
            const original = event.target;

            const clone = original.children[0].cloneNode(true);
            clone.classList.add('dragging');
            document.body.appendChild(clone);

            [clone.style.width, clone.style.height] = getWidthHeigh(clone.dataset.type, clone.dataset.name)

            event.interaction.clone = clone;
            clone.style.position = 'absolute';
        },
        move(event) {
            const clone = event.interaction.clone;
            if (!clone) return;
            const x = event.page.x;
            const y = event.page.y;

            clone.style.left = (x - tileSize * 32) + "px";
            clone.style.top = (y - tileSize * 32) + "px";
            clone.style.pointerEvents = 'none';
        },
        end(event) {
            const clone = event.interaction.clone;
            if (!clone) return;

            const { x, y } = event.client;

            const map = document.querySelector('#mapSvg');
            const mapBox = map.getBoundingClientRect();
            if (x >= mapBox.left && x <= mapBox.right && y >= mapBox.top && y <= mapBox.bottom) {
                const mapX = Math.floor((x - mapBox.x) / trueTile);
                const mapY = Math.floor((y - mapBox.y) / trueTile);
                addToMap(clone.dataset.type, clone.dataset.name, mapX, mapY)
            }
            
            clone.remove();
            event.interaction.clone = null;
        }
    }
});

interact('#config').draggable({
  listeners: {
    move: function (event) {
      const target = event.target;
      const x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx;
      const y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy;

      target.style.transform = `translate(${x}px, ${y}px)`;

      target.setAttribute('data-x', x);
      target.setAttribute('data-y', y);
    }
  }
});


