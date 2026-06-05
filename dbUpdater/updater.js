let imageData;
let enemiesData;
let oldEnemies = []
let updatedEnemies = [];

async function init() {
	const dbResponse = await fetch('https://flatmmo.wiki/custom/proxyImages.php?url=https://flatmmo.com/db/', {
	    method: 'GET',
	});

	imageData = await dbResponse.text();

	//This data comes from the game server
	const monstersResponse = await fetch('https://flatmmo.com/data/monsters.json', {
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
}

async function updateEnemyDB() {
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
	oldEnemies.forEach(enemy => {
		try {
			const newIndex = updatedEnemies.findIndex(e => e[0] === enemy[0])
			updatedEnemies[newIndex][1] = enemy[1]; //This is the area
			if(enemy[10]) {
				updatedEnemies[newIndex][9] = enemy[9] || false; //In case it doesn't have it already
				updatedEnemies[newIndex][10] = enemy[10]; //This is the custom image path
			}
		} catch(error) {
			console.log(enemy)
		}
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
	let enemiesNavbox =`{| class="flat-navbox mw-collapsible" style="width:100%"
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
	const api = new mw.Api();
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
	const api = new mw.Api();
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
