const toggles = {
	object: true,
	structure: true,
	npc: true,
	path: true
}
let currentMap;

function changeMap(mapId) {
	currentMap = mapId;
	const map = Maps[mapId];
	const svg = document.getElementById("mapSvg");
	svg.innerHTML = '';

	document.getElementById("mapName").innerText = mapId

	//Bakcground Image
	//I hope Smitty never changes the resolution
	const bg = document.createElementNS("http://www.w3.org/2000/svg", "image");
	bg.setAttribute("href", "https://flatmmo.com/images/maps/" + mapId + ".png");
	bg.setAttribute("x", 0);
	bg.setAttribute("y", 0);
	bg.setAttribute("width", 1536);
	bg.setAttribute("height", 896);
	bg.setAttribute("data", "bg");
	svg.appendChild(bg);

	if (map.upperImg) {
		const upper = document.createElementNS("http://www.w3.org/2000/svg", "image");
		upper.setAttribute("href", "https://flatmmo.com/images/maps/" + mapId + "_upper.png");
		upper.setAttribute("x", 0);
		upper.setAttribute("y", 1);
		upper.setAttribute("width", 1536);
		upper.setAttribute("height", 896);
		upper.setAttribute("data", "bg");
		svg.appendChild(upper);
	}

	//It will try to add each object inside the svg
	if (toggles.object) {
		for (const obj of map.objects) {
			const data = Objects[obj.name];
			const group = document.createElementNS("http://www.w3.org/2000/svg", "g");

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

			if(!data.noInspect) {
				group.onclick = () => inspectItem(obj.name);
			}
			const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
			title.textContent = data.label;
			group.appendChild(title);
			svg.appendChild(group);
		}
	}

	if (toggles.structure) {
		//At first I was going to have structures and objects together, but it may be better to have them separeted if we will have toggles
		for (const obj of map.structures) {
			const data = Objects[obj.name];
			const group = document.createElementNS("http://www.w3.org/2000/svg", "g");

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
				image.setAttribute("href", "https://flatmmo.com/images/objects/" + obj.name + "1_lower.png");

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

			group.onclick = () => inspectItem(obj.name);
			const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
			title.textContent = data.label;
			group.appendChild(title);
			svg.appendChild(group);
		}
	}

	if (toggles.npc) {
		//I decided to have npc as their own thing, but to be honest I don't think they will have anything different
		for (const npc of map.npcs) {
			const data = NPCs[npc.name];
			console.log(data, npc)
			const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
			const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
			image.setAttribute("href", "https://flatmmo.com/images/npcs/" + npc.name + "_stand1.png");
			image.setAttribute("x", npc.x * 64);
			image.setAttribute("y", npc.y * 64);
			image.setAttribute("width", data.width || 64);
			image.setAttribute("height", data.height || 128);
			image.onclick = () => inspectNpc(npc.name);
			const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
			title.textContent = data.name;
			group.appendChild(image)
			group.appendChild(title);
			svg.appendChild(group);
		}
	}

	if (toggles.path) {
		for (const path of map.paths) {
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
			rect.setAttribute("stroke-width", "0.05");
			rect.style.cursor = "pointer";
			rect.onclick = () => changeMap(path.destination);
			const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
			title.textContent = `To: ${path.destination}`;
			rect.appendChild(title);
			svg.appendChild(rect);
		}
	}
}

function inspectItem(item) {
	const dialog = document.getElementById("inspectDialog");
	const image = document.getElementById("inspectImage");
	const description = document.getElementById("inspectDescription");
	const btn = document.getElementById("inspectButton");

	if(Objects[item].item) {
		image.src = "https://flatmmo.com/images/items/" + item + ".png";
	} else {
		image.src = "https://flatmmo.com/images/objects/" + item + "1_lower.png";
	}
	description.innerHTML = Objects[item].description
	if (Objects[item].itemPage) {
		btn.style.display = "";
		btn.onclick = () => window.location.href = "https://flatmmo.wiki/index.php/" + Objects[item].itemPage;
	} else {
		btn.style.display = "none";
	}
	dialog.showModal()
}

function inspectNpc(npc) {
	const dialog = document.getElementById("inspectDialog");
	const image = document.getElementById("inspectImage");
	const description = document.getElementById("inspectDescription");
	const btn = document.getElementById("inspectButton");
	image.src = "https://flatmmo.com/images/npcs/" + npc + "_stand1.png";
	description.innerHTML = NPCs[npc].description
	if (NPCs[npc].npcPage) {
		btn.style.display = "";
		btn.onclick = () => window.location.href = "https://flatmmo.wiki/index.php/" + NPCs[npc].npcPage;
	} else {
		btn.style.display = "none";
	}
	dialog.showModal()
}

function changeToggle(toggle) {
	toggles[toggle] = !toggles[toggle];
	changeMap(currentMap);
}

function searchResource() {
	const resource = document.getElementById("resourceInput").value.toLowerCase().replace(" ", "_");
	let mapArray = [];
	for (let map in Maps) {
		//Search objects
		for (let i = 0; i < Maps[map].objects.length; i++) {
			if(Maps[map].objects[i].name.toLowerCase().includes(resource) && !mapArray.includes(map)) {
				mapArray.push(map)
			}
		}
		//Search structures
		for (let i = 0; i < Maps[map].structures.length; i++) {
			if(Maps[map].structures[i].name.toLowerCase().includes(resource) && !mapArray.includes(map)) {
				mapArray.push(map)
			}
		}
		//Search npc
		for (let i = 0; i < Maps[map].npcs.length; i++) {
			if(Maps[map].npcs[i].name.toLowerCase().includes(resource) && !mapArray.includes(map)) {
				mapArray.push(map)
			}
		}
		//Search display name
		if(Maps[map].displayName.toLowerCase().includes(resource) && !mapArray.includes(map)) {
			mapArray.push(map)
		}
	}
	showMapButton(mapArray);
}

function showMapButton(mapArray) {
	const container = document.getElementById("areasList");
	container.innerHTML = "";
	mapArray.forEach(map => {
		const btn = document.createElement("button")
		btn.onclick = ()=>{changeMap(map)}
		btn.innerText = Maps[map].displayName || map;
		container.append(btn)
	});
}

function initInteractiveMap() {
	const div = document.getElementById("interactiveMap");
	const mapName = document.createElement("div");
	mapName.id = "mapName";
	mapName.style.cssText = "position: absolute;color: yellow;font-weight: bold;left: 5px;"
	div.append(mapName);

	const svgContainer = document.createElement("div");
	svgContainer.style.cssText = "display: inline-block;width: 80%;";
	const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg.id = "mapSvg";
	svg.setAttribute("viewBox", "0 0 1536 896");
	svgContainer.append(svg);
	div.append(svgContainer);

	const listContainer = document.createElement("div");
	listContainer.style.cssText = "display: inline-block;overflow: hidden scroll;width:20%;height: 440px;"

	const resourceInput = document.createElement("input");
	resourceInput.type = "text";
	resourceInput.id = "resourceInput"
	resourceInput.placeholder = "Resource/NPC/Area Name"
	resourceInput.oninput = () => {searchResource()}
	listContainer.append(resourceInput)

	const areasList = document.createElement("div");
	areasList.id = "areasList";
	areasList.style.cssText = "display: flex;flex-direction: column;"
	listContainer.append(areasList);
	
	div.append(listContainer);

	const togglesList = document.createElement("div");
	togglesList.style.cssText = "width: max-content;background-color: darkgray;padding: 10px;border-radius: 8px;border: 2px solid black;display: flex;align-items: center;"


	const objectToggle = document.createElement("input");
	objectToggle.type = "checkbox";
	objectToggle.checked = true;
	objectToggle.id = "objectToggle";
	objectToggle.onchange = ()=>{changeToggle("object")}
	togglesList.append(objectToggle);

	const objectLabel = document.createElement("label");
	objectLabel.htmlFor = "objectToggle";
	const objectToggleImg = document.createElement("img");
	objectToggleImg.src = "https://flatmmo.wiki/images/8/89/Copper_rock.png"
	objectToggleImg.height = "50";
	objectLabel.append(objectToggleImg);
	togglesList.append(objectLabel);


	const structureToggle = document.createElement("input");
	structureToggle.type = "checkbox";
	structureToggle.checked = true;
	structureToggle.id = "structureToggle";
	structureToggle.onchange = ()=>{changeToggle("structure")}
	togglesList.append(structureToggle);

	const structureLabel = document.createElement("label");
	structureLabel.htmlFor = "structureToggle";
	const structureToggleImg = document.createElement("img");
	structureToggleImg.src = "https://flatmmo.wiki/images/0/0f/Furnace.png"
	structureToggleImg.height = "50"
	structureLabel.append(structureToggleImg);
	togglesList.append(structureLabel);


	const npcToggle = document.createElement("input");
	npcToggle.type = "checkbox";
	npcToggle.checked = true;
	npcToggle.id = "npcToggle";
	npcToggle.onchange = ()=>{changeToggle("npc")}
	togglesList.append(npcToggle);

	const npcLabel = document.createElement("label");
	npcLabel.htmlFor = "npcToggle";
	const npcToggleImg = document.createElement("img");
	npcToggleImg.src = "https://flatmmo.wiki/images/0/05/Cat.png"
	npcToggleImg.height = "50"
	npcLabel.append(npcToggleImg);
	togglesList.append(npcLabel);


	const pathToggle = document.createElement("input");
	pathToggle.type = "checkbox";
	pathToggle.checked = true;
	pathToggle.id = "pathToggle";
	pathToggle.onchange = ()=>{changeToggle("path")}
	togglesList.append(pathToggle);
	
	const pathLabel = document.createElement("label");
	pathLabel.htmlFor = "pathToggle";
	const pathToggleImg = document.createElement("img");
	pathToggleImg.src = "https://flatmmo.wiki/images/5/5d/Path.png"
	pathToggleImg.height = "30";
	pathLabel.append(pathToggleImg);
	togglesList.append(pathLabel);

	
	div.append(togglesList)

	const dialog = document.createElement("dialog");
	const closeDialog = document.createElement("button");
	const dialogImg = document.createElement("img");
	const dialogDsc = document.createElement("p");
	const dialogPageBtn = document.createElement("button");

	dialog.id = "inspectDialog";
	closeDialog.innerText = "X"
	closeDialog.style.cssText = "position: absolute;right: 10px;top: 10px;";
	closeDialog.onclick = ()=>{dialog.close()};
	dialogImg.id = "inspectImage";
	dialogDsc.id = "inspectDescription";
	dialogPageBtn.type = "button";
	dialogPageBtn.id = "inspectButton";
	dialogPageBtn.innerText = "GO TO PAGE";

	dialog.append(closeDialog, dialogImg, dialogDsc, dialogPageBtn);
	document.body.append(dialog);

	showMapButton(Object.keys(Maps));

	const selector = document.URL.indexOf("$");
	if (selector > 0) {
		const param = document.URL.substring(selector-4, selector);
		if (param === "area") {
			let mapId = document.URL.substring(selector+1);
			if(!mapId.startsWith("m")) {
				mapId = "m" + mapId
			}
			if (mapId && Maps[mapId]) {
				changeMap(mapId);
				return;
			}
		} else if (param === "item") {
			document.getElementById("resourceInput").value = document.URL.substring(selector+1);
			searchResource();
			document.querySelector("#areasList button") ? document.querySelector("#areasList button").click() : changeMap("m1002_1001");
			return
		}
	}
	
	changeMap("m1002_1001");
}

window.addEventListener("load",()=>{
	initInteractiveMap()
})