const imageCache = new Map(); //This is for map export
let currentTab = "objects";
let tileSize = 64;
let timeoutId;
function search() {
    const input = document.getElementById("searchBar").value.trim().replace(" ","_").toLowerCase();
    document.querySelectorAll(`#${currentTab} [data-name]`).forEach(obj=>{
        if(!obj.dataset.name.includes(input)) {
            obj.style.display = "none"
        } else {
            obj.style.display = ""
        }
    })
}

function switchTab(tab) {
    currentTab = tab;
    if(tab === "objects") {
        document.getElementById("objects").style.display = "";
        document.getElementById("npcs").style.display = "none";
    } else {
        document.getElementById("objects").style.display = "none";
        document.getElementById("npcs").style.display = "";
    }
}
let currentMap = {
    ingameId: "m1001_1001",
    displayName: "Everbrook Mayor Front Yard",
    upperImg: true,
    paths: [
        {
            x1: 8,
            y1: 13,
            x2: 13,
            y2: 13,
            destination: "m1001_1000"
        },
        {
            x1: 23,
            y1: 7,
            x2: 23,
            y2: 9,
            destination: "m1002_1001"
        },
        {
            x1: 4,
            y1: 0,
            x2: 6,
            y2: 0,
            destination: "m1001_1002"
        },
        {
            x1: 9,
            y1: 5,
            x2: 11,
            y2: 6,
            destination: "m1001_1001_inside1",
            ignoreDraw: true
        }
    ],
    structures: [],
    objects: [
        {
            name: "blue_flag",
            x: 15,
            y: 5
        },
        {
            name: "triple_wooden_door",
            x: 9,
            y: 5
        },
        {
            name: "anchovy_fish_spot",
            x: 1,
            y: 3
        },
        {
            name: "shrimp_fish_spot",
            x: 1,
            y: 6
        },
        {
            name: "shrimp_fish_spot",
            x: 3,
            y: 9
        },
        {
            name: "oak_tree",
            x: 18,
            y: 2
        }
    ],
    npcs: [
        {
            name: "everbrook_guard",
            x: 18,
            y: 10
        }
    ]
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
        //This is for ladders and pits
        if (!path.ignoreDraw) {
            rect.setAttribute("fill", "rgba(0,0,255,0.3)");
        } else {
            rect.setAttribute("fill", "transparent");
        }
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
                group.parentNode.appendChild(group)
            },
            move(event) {
                const map = document.querySelector('#mapSvg');
                const { x, y } = event.client;
                const pt = map.createSVGPoint();
                pt.x = x;
                pt.y = y;
                const svgCoords = pt.matrixTransform(map.getScreenCTM().inverse());
                const trueTile = tileSize * 64;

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
                    const mapX = Math.floor((x - mapBox.x) / (tileSize * 64));
                    const mapY = Math.floor((y - mapBox.y) / (tileSize * 64));
                    obj.x = mapX;
                    obj.y = mapY;

                    const index = currentMap.objects.indexOf(obj);
                    currentMap.objects.push(currentMap.objects.splice(index, 1)[0]);
                    renderMap();
                } else {
                    const index = currentMap.objects.indexOf(obj);
                    currentMap.objects.splice(index, 1)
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
                    const mapX = Math.floor((x - mapBox.x) / (tileSize * 64));
                    const mapY = Math.floor((y - mapBox.y) / (tileSize * 64));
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

function debounce() {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(()=>{
        updateImageOption()
    }, 500)
}

function updateImageOption() {
    const type = document.getElementById("editor-type").value;
    const width = document.getElementById("editor-width").value ? document.getElementById("editor-width").value : 64;
    const height = document.getElementById("editor-height").value ? document.getElementById("editor-height").value : type === "NPC" ? 128 : 64

    document.getElementById("editor-image").setAttribute("viewBox",`0 0 ${width} ${height}`)
    
    document.getElementById("editor-image-shadow").setAttribute("href", "");
    document.getElementById("editor-image-upper").setAttribute("href", "");
    document.getElementById("editor-image-lower").setAttribute("href", "");


    if(type === "NPC") {
        document.getElementById("editor-image-lower").setAttribute("href", "https://flatmmo.com/images/npcs/" + document.getElementById("editor-name").value + "_stand1.png");
        return;
    } else if(document.getElementById("editor-url").value) {
        document.getElementById("editor-image-lower").setAttribute("href", document.getElementById("editor-url").value);
        return;
    } else if (document.getElementById("editor-item").checked) {
        document.getElementById("editor-image-lower").setAttribute("href", "https://flatmmo.com/images/items/" + document.getElementById("editor-name").value + ".png");
        return;
    }
    
    let path = "https://flatmmo.com/images/objects/";

    if(document.getElementById("editor-shadow").checked) {
        document.getElementById("editor-image-shadow").setAttribute("href", path + document.getElementById("editor-name").value + "1_shadow.png");
    }

    if(document.getElementById("editor-upper").checked) {
        document.getElementById("editor-image-upper").setAttribute("href", path + document.getElementById("editor-name").value + "1_upper.png");
    }

    if(!document.getElementById("editor-noLower").checked) {
        document.getElementById("editor-image-lower").setAttribute("href", path + document.getElementById("editor-name").value + "1_lower.png");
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
    console.log(type, name)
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

function saveItemOptions() {
    let item;

    const type = document.getElementById("editor-type").value;
    const internalName = document.getElementById("editor-name").value;
	
	if(internalName === "") return;

    const displayName = document.getElementById("editor-label").value;
    const description = document.getElementById("editor-description").value;
    const itemPage = document.getElementById("editor-itemPage").value;
    const url = document.getElementById("editor-url").value;
    const width = document.getElementById("editor-width").value;
    const height = document.getElementById("editor-height").value;
    const structure = document.getElementById("editor-structure").checked;
    const isItem = document.getElementById("editor-item").checked;
    const upper = document.getElementById("editor-upper").checked;
    const shadow = document.getElementById("editor-shadow").checked;
    const noLower = document.getElementById("editor-noLower").checked;
    const noInspect = document.getElementById("editor-noInspect").checked;

    if(type === "Object") {
        Objects[internalName] = {};
        item = Objects[internalName];
    } else {
        NPCs[internalName] = {};
        item = NPCs[internalName];
    }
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
	if(itemPage !== "") {
		item.itemPage = itemPage;
	}
	if(itemPage !== "") {
		item.itemPage = itemPage;
	}


}

function init() {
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

    window.onresize = ()=>{
        tileSize = Number((mapSvg.getBoundingClientRect().width / 24).toFixed(2)) / 64;
    }

    svg.addEventListener("contextmenu", (e) => {
        const obj = e.target.closest("[data-name]");
        if (obj) {
            e.preventDefault();
            updateItemOption(obj.dataset.type, obj.dataset.name)
        }
    })
}

function createLists() {
    const objectList = document.getElementById("objects");
    const npcList = document.getElementById("npcs");
    for (const object in Objects) {
        const data = Objects[object]

        const div = document.createElement("div");
        div.id = "list-" + object;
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
        objectList.appendChild(div)
    }
    for (const npc in NPCs) {
        const data = NPCs[npc];
        const div = document.createElement("div");
        div.id = "list-" + npc;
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
        npcList.appendChild(div);
    }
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
            const x = event.client.x;
            const y = event.client.y;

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
                const mapX = Math.floor((x - mapBox.x) / (tileSize * 64));
                const mapY = Math.floor((y - mapBox.y) / (tileSize * 64));
                addToMap(clone.dataset.type, clone.dataset.name, mapX, mapY)
            }
            
            clone.remove();
            event.interaction.clone = null;
        }
    }
});
