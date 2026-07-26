const api = new mw.Api();

let imageData;
let enemiesData;
let oldEnemies = []
let updatedEnemies = [];
let newEnemies = [];

async function init() {
	const dbResponse = await fetch('https://flatmmo.wiki/custom/proxyImages.php?url=https://flatmmo.com/db/', {
	    method: 'GET',
	});

	imageData = await dbResponse.text();

	//This data comes from the game server
	const monstersResponse = await fetch('https://flatmmo.wiki/custom/proxyImages.php?url=https://flatmmo.com/data/monsters.json', {
	    method: 'GET',
	    headers: {
	        'Content-Type': 'application/json',
	    },
	});
	enemiesData = await monstersResponse.json();

	//Fetch the enemy list from Module:Enemies_DB
	const oldEnemiesResponse = await fetch('https://flatmmo.wiki/index.php/Module:Enemies_DB?action=raw', {
	    method: 'GET',
	    headers: {
	        'Content-Type': 'application/json',
	    },
	});
	const luaString = await oldEnemiesResponse.text();

	//Turn it from a Lua table to a js array
	oldEnemies = JSON.parse(luaString.replace(/(.|[\r\n])*?return {/,"[") //Remove the return {
	.replaceAll("{","[")
	.replaceAll("}","]"));

	const dbDiv = document.getElementById("enemiesDB");
	const fetchBtn = document.createElement("button");
	fetchBtn.innerText = "Fetch and Update";
	fetchBtn.addEventListener("click", ()=> {updateEnemyDB()});
	dbDiv.appendChild(fetchBtn);

	enemiesData.forEach((enemy, index) => {
		const enemyInfo = [enemy.name, "Others", enemy.max_hit, enemy.accuracy, enemy.defence, enemy.magic_defence, enemy.hp, enemy.weakness, []]
		if(enemy.collection_log === "boss") {
			enemyInfo.push(true)
		}
		enemy.drops.forEach((drop, i) => {
			enemyInfo[8][i] = [drop.item, drop.min, drop.max, drop.chance + 1]
			if(drop.unique) {
				enemyInfo[8][i].push(true)
			}
		})
		updatedEnemies[index] = enemyInfo
	})

	//Add info that is not auto generated
	updatedEnemies.forEach(enemy => {
		try {
			const oldIndex = oldEnemies.findIndex(e => e[0] === enemy[0])
			if(oldIndex !== -1) {
				enemy[1] = oldEnemies[oldIndex][1]; //This is the area
				if(oldEnemies[oldIndex][10]) {
					enemy[9] = oldEnemies[oldIndex][9] || false; //In case it doesn't have it already
					enemy[10] = oldEnemies[oldIndex][10]; //This is the custom image path
				}
			} else {
				newEnemies.push(enemy);
			}
		} catch(err) {
			console.log(enemy, err.message);
		}
	})

	const areaEnemies = document.getElementById("areaEnemies");
	areaEnemies.innerHTML = `<table>
		<tbody>
			<tr>
				<th>Enemy</th>
				<th>Area</th>
			</tr>
			${updatedEnemies.map(enemy => {
				return `<tr data-name="${enemy[0]}"><td>${titleCase(enemy[0])}</td><td><input value="${enemy[1]}"></td></tr>`
			}).join("")}
		</tbody>
	</table>`
}

async function updateEnemyDB() {
	const enemiesTr = document.querySelectorAll("tr:not(:first-child)");
	enemiesTr.forEach(tr => {
		const enemyName = tr.getAttribute("data-name")
		const area = tr.querySelector("input").value;

		const enemy = updatedEnemies.find(e => e[0] === enemyName);
		enemy[1] = area;
	})

	newEnemies.forEach(enemy => {
		const params = {
			action: 'edit',
			title: titleCase(enemy[0]),
			text: `{{Enemy_Infobox}}
{{Enemy_Loot}}
{{Enemy_Category}}`,
			summary: `Added ${enemy[0]} page using game files via API`,
			format: "json"
		};

		api.postWithToken( 'csrf', params ).done( function ( data ) {
			console.log( data );
		} );
		console.log(enemy)
	})

	
	const luaEnemies = `-- Format: {Name, Area, Damage, Accuracy, Defence, Magic Defence, HP, Weakness, {Loot1,Loot2}, Is Boss(optional), Image Path(optional)}
-- Drop Format: {Name, Min, Max, Chance, Unique (optional)}
return ` + JSON.stringify(updatedEnemies).replaceAll("[","{") 
		.replaceAll("]","}") //Turn [] into {}
		.replaceAll(/}}(.*?)},{"/g, `}}$1},\n{"`); //Adds new lines between each enemy, just to make it easier to edit the file

	await postWithAPI("Module:Enemies_DB", luaEnemies)
	updateEnemiesNavbox()
	document.getElementById("enemiesDBStatus").innerText = "UPDATED";
}

async function updateEnemiesNavbox() {
	const areas = {};
	let enemiesNavbox =`{| class="wikitable mw-collapsible mw-collapsed enemiesNavbox" style="width:100%"
! colspan="2"| [[File:Silkfang.png|25px|link=]] [[Enemies]] [[File:Silkfang.png|25px|link=]]`
	updatedEnemies.forEach(enemy => {
		const area = enemy[1] || "Others";
		if(!areas.hasOwnProperty(area)) {
			areas[area] = [];
		}
		areas[area].push(enemy);
	})
	for(area in areas) {
		enemiesNavbox += `\n|-\n!${area}\n|`
		areas[area].forEach((enemy, index) => {
			enemiesNavbox += `[[File:${[enemy[0]]}.png|25px|link=${titleCase(enemy[0])}]] [[${titleCase(enemy[0])}]]`
			if(index + 1 !== areas[area].length) {
				enemiesNavbox += " • "
			}
		})
	}
	enemiesNavbox += "\n|}";
	postWithAPI("Template:Navbox_Enemies", enemiesNavbox);

	updateImages();
}

async function postWithAPI(title, Content) {
    const params = {
		action: 'edit',
		title: title,
		text: Content,
        summary: "Updated using game files via API",
		format: "json"
	};

    api.postWithToken( 'csrf', params ).done( function ( data ) {
        console.log( data );
    } );
}

async function updateImages() {
	let images = [];

	const items = imageData.matchAll(/src="..\/images(.*?).png/g);

	items.forEach(item => {
		obj = {}
		const file = item[1].match(/.*\/(.*)$/);
		obj.file = file[1].replaceAll("_stand1", "") + ".png";
		obj.path = "https://flatmmo.com/images" + item[1] + ".png"
		images.push(obj)
	})

	images.forEach(image => {
		const params = {
			action: 'upload',
			filename: image.file,
			url: image.path,
			ignorewarnings: '1',
			format: 'json'
		}
		api.postWithToken( 'csrf', params ).done( function ( data ) {
			console.log( data );
		} );
	})
}

const titleCase = (s) => {
	return s.replace (/^[-_]*(.)/, (_, c) => c.toUpperCase())
	.replace (/[-_]+(.)/g, (_, c) => ' ' + c.toUpperCase())
}
init()
