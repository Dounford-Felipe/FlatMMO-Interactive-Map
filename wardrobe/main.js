const drawingOrder = ["body","head","legs","gloves","boots","hair","hat","necklace","weapon"];
const animations = ["stand", "walk", "dig", "attack","chop_tree","fishing_net", "harpoon", "fishing_rod"];
const wardrobeItems = {
	hair: [
		"none",
		"long",
		"ignore"
	],
	hat: [
		"none",
		"• Magic •",
		"blue_mage_hat",
		"red_mage_hat",
		"druid_headband",
		"desert_mage_coif",

		"• Archery •",
		"noctyrix_ears",
		
		"• Others •",
		"chefs_hat",
		"straw_hat",
		"prospector_helmet",

		"• Events •",
		"blue_partyhat",
		"pink_partyhat",
		"green_partyhat",
		"white_partyhat",
		"yellow_partyhat",
		"red_partyhat",
		"bunny_ears",
	],
	head: [
		"none",
		"dark",
		"• Melee •",
		"bronze_helmet",
		"iron_helmet",
		"silver_helmet",
		"gold_helmet",
		"promethium_helmet",
		"titanium_helmet",
		"ancient_helmet",
		"rogue_warrior_helmet",

		"• Archery •",
		"snakeskin_mask",
		"bear_fur_mask",
		"wolf_fur_mask",
		"tiger_fur_mask",
		"crocodile_mask",
		"silkfang_mask",
		"noctyrix_mask",
		"rogue_archer_hood",

		"• Magic •",
		"deranged_mask",
		"phantos_deranged_mask",
		"rogue_mage_hood",

		"• Hunting •",
		"hunting_mask",
		"melee_hunting_mask",
		"magic_hunting_mask",
		"archery_hunting_mask",
		"gold_hunting_mask",
		"possessed_hunting_mask",
		
		"• Others •",
		"thieves_hood",
		"oxygen_tank",
		"pumpkin_mask",
		
		"ignore"
	],
	necklace: [
		"none",
		"• Damaged •",
		"damaged_sapphire_necklace",
		"damaged_emerald_necklace",
		"damaged_ruby_necklace",
		"damaged_diamond_necklace",

		"• Accuracy •",
		"sapphire_necklace",
		"emerald_necklace",
		"ruby_necklace",
		"diamond_necklace",
		"black_pearl_necklace",

		"• Others •",
		"miners_gem_beads_necklace",
		"gold_miners_gem_beads_necklace",
		"demonic_necklace"
	],
	body: [
		"none",
		"• Melee •",
		"bronze_body",
		"iron_body",
		"silver_body",
		"gold_body",
		"promethium_body",
		"titanium_body",
		"ancient_body",
		"rogue_warrior_body",

		"• Archery •",
		"snakeskin_body",
		"bear_fur_body",
    	"wolf_fur_body",
		"tiger_fur_body",
		"crocodile_body",
		"silkfang_body",
		"noctyrix_body",
		"rogue_archer_body",
		
		"• Magic •",
		"blue_mage_top",
		"red_mage_top",
		"desert_mage_top",
		"rogue_mage_top",

		"• Others •",
		"prospector_top",
		"ignore"
	],
	legs: [
		"none",
		"• Melee •",
		"bronze_legs",
		"iron_legs",
		"silver_legs",
		"gold_legs",
		"promethium_legs",
		"titanium_legs",
		"ancient_legs",
		"rogue_warrior_legs",

		"• Archery •",
		"snakeskin_legs",
		"bear_fur_legs",
		"wolf_fur_legs",
		"tiger_fur_legs",
		"crocodile_legs",
		"silkfang_legs",
		"noctyrix_legs",
		"rogue_archer_legs",

		"• Magic •",
		"blue_mage_skirt",
		"red_mage_skirt",
		"druid_skirt",
		"desert_mage_skirt",
		"rogue_mage_skirt",

		"• Others •",
		"prospector_pants",
		"ignore"
	],
	gloves: [
		"none",
		"dark",
		"• Melee •",
		"bronze_gloves",
		"iron_gloves",
		"silver_gloves",
		"gold_gloves",
		"promethium_gloves",
		"titanium_gloves",
		"ancient_gloves",
		"granite_gloves",

		"• Archery •",
		"snakeskin_gloves",
		"bear_fur_gloves",
		"tiger_fur_gloves",
		"crocodile_gloves",
		"silkfang_gloves",
		"noctyrix_gloves",
		
		"• Magic •",
		"blue_mage_gloves",
		"red_mage_gloves",
		"druid_gloves",
		"desert_mage_gloves",
		"zebeth_gloves",

		"• Others •",
		"silent_gloves",
		"leafy_gloves",
		"pyro_gloves",
		"soaked_gloves",
		"ignore"
	],
	boots: [
		"none",
		"dark",
		"• Melee •",
		"bronze_boots",
		"iron_boots",
		"silver_boots",
		"gold_boots",
		"promethium_boots",
		"stone_boots",
		"titanium_boots",
		"ancient_boots",
		"granite_boots",
		
		"• Archery •",
		"snakeskin_boots",
		"bear_fur_boots",
		"tiger_fur_boots",
		"crocodile_boots",
		"silkfang_boots",
		"noctyrix_boots",
		
		"• Magic •",
		"blue_mage_boots",
		"red_mage_boots",
		"druid_boots",
		"desert_mage_boots",
		"zebeth_boots",

		"• Others •",
		"flippers",
		"ignore"
	],
	weapon: [
		"none",
		"• Pickaxes •",
		"bronze_pickaxe",
		"iron_pickaxe",
		"silver_pickaxe",
		"gold_pickaxe",
		"promethium_pickaxe",
		"meteor_pickaxe",
		"titanium_pickaxe",
		"ancient_pickaxe",
		"dragon_pickaxe",

		"• Axes •",
		"bronze_axe",
		"iron_axe",
		"silver_axe",
		"gold_axe",
		"promethium_axe",
		"titanium_axe",
		"ancient_axe",

		"• Swords •",
		"bronze_sword",
		"iron_sword",
		"silver_sword",
		"gold_sword",
		"promethium_sword",
		"titanium_sword",
		"ancient_sword",
		"demonic_sword",

		"• Knives •",
		"bronze_knife",
		"iron_knife",
		"silver_knife",
		"gold_knife",
		"promethium_knife",
		"titanium_knife",

		"• Maces •",
		"bronze_mace",
		"iron_mace",
		"silver_mace",
		"gold_mace",
		"promethium_mace",
		"titanium_mace",
		"ancient_mace",
		"dragon_mace",

		"• Clubs •",
		"club",
		"ogre_club",
		"ice_ogre_club",

		"• Scimitar •",
		"bronze_scimitar",
		"iron_scimitar",
		"silver_scimitar",
		"gold_scimitar",
		"promethium_scimitar",
		"titanium_scimitar",
		"ancient_scimitar",
		"dragon_scimitar",

		"• Spears •",
		"bronze_spear",
		"iron_spear",
		"silver_spear",
		"gold_spear",
		"promethium_spear",
		"titanium_spear",
		"ancient_spear",
		"dragon_spear",
		
		"• Tridents •",
		"promethium_trident",
		"electric_promethium_trident",

		"• Staves •",
		"staff",
		"oak_staff",
		"willow_staff",
		"maple_staff",
		"mangrove_staff",
		"haunted_staff",
		"cactus_staff",
		"magic_staff",

		"• Bows •",
		"bow",
		"oak_bow",
		"willow_bow",
		"maple_bow",
		"mangrove_bow",
		"haunted_bow",
		"cactus_bow",
		"blessed_bow",
		"magic_bow",

		"• Fishing •",
		"fishing_net",
		"thick_fishing_net",
		"thickest_fishing_net",
		"fishing_rod",
		"harpoon",
		"nessie_fishing_net",
		"nessie_fishing_rod",
		"pirates_fishing_net",
		"pirates_thick_fishing_net",
		"pirates_thickest_fishing_net",
		"pirates_fishing_rod",
		"pirates_harpoon",

		"• Others •",
		"shovel",
		"hell_shovel",
		"rake",
		"clay_secateurs",
		"secateurs",
	]
}
const currentChar = {
    hair: 0,
    hat: 0,
	head: 0,
    necklace: 0,
	body: 0,
    legs: 0,
    gloves: 0,
    boots:0,
	weapon: 0,
};
const loadedImages = new Map();

let wardrobeAnimation = "stand";
let wardrobeAnimationFrame = 0;
let ticks = 0;
let dontAnimate = false;
let maxFrames = 2;

let canvas;
let ctx;

async function init() {
    canvas = document.createElement("canvas");
	canvas.width = 128;
	canvas.height = 136;
    ctx = canvas.getContext("2d");
	canvas.style.imageRendering = "pixelated";
	canvas.style.width = "500px"
    document.getElementById("wardrobeCanvas").appendChild(canvas);

    for (let piece in currentChar) {
		const label = document.createElement("span");
		label.innerText = piece;
		document.getElementById("pieceLabel").appendChild(label);
		
		const select = document.createElement("select");
		wardrobeItems[piece].forEach((item,index) => {
			const option = document.createElement("option");
			option.value = index;
			option.innerText = item.replaceAll("_", " ").toUpperCase();
			if(item.startsWith("•")) {
				option.disabled = true;
				option.style.fontWeight = 900;
			}
			select.appendChild(option);
		})
		select.id = "current-" + piece
		select.addEventListener("change", function(e){
			console.log(piece, this.value)
			changePiece(piece, this.value)
		})
		document.getElementById("pieceEquipped").appendChild(select);

		await loadImage(piece,currentChar[piece], wardrobeAnimation, 1)
		await loadImage(piece,currentChar[piece], wardrobeAnimation, 2)
    }

	const pauseBtn = document.createElement("button");
	pauseBtn.innerText = "PAUSE ANIMATION"
	pauseBtn.onclick = () => {
		wardrobeAnimationFrame = 0;
		dontAnimate = !dontAnimate;
	}
	const extras = document.getElementById("wardrobeExtras");
	extras.appendChild(pauseBtn);

	const animationSelect = document.createElement("select");
	animationSelect.onchange = function() {
		changeAnimation(this.value)
	}
	animations.forEach(ani => {
		const opt = document.createElement("option");
		opt.value = ani;
		opt.innerText = ani.replaceAll("_", " ").toUpperCase();
		animationSelect.appendChild(opt)
	})
	extras.appendChild(animationSelect)

	requestAnimationFrame(drawWardrobe);
}


async function changePiece(piece, newItem) {
	if(piece === "weapon") {
		maxFrames = wardrobeAnimation === "use" && newItem > 11 ? 3 : 2;
	}

	for (let index = 1; index < maxFrames + 1; index++) {
		await loadImage(piece, newItem, wardrobeAnimation, index);
	}
	currentChar[piece] = newItem;
}

async function changeAnimation(animation) {
	maxFrames = animation === "use" && currentChar.weapon > 11 ? 3 : 2;
	for (let piece in currentChar) {
		for (let index = 1; index < maxFrames + 1; index++) {
			await loadImage(piece, currentChar[piece], animation, index);			
		}
	}
	wardrobeAnimation = animation;
}

function drawWardrobe() {
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	drawingOrder.forEach(piece => {
		if(piece === "hair" && currentChar.head > 1) {return};
		if(wardrobeItems[piece][currentChar[piece]] === "ignore") {
			console.log(piece)
			return
		};
		let img = wardrobeAnimation + (wardrobeAnimationFrame + 1) + "-" + piece + "-" + wardrobeItems[piece][currentChar[piece]];
		if(loadedImages.has(img)) {
			ctx.drawImage(loadedImages.get(img),0,piece === "hat" ? 0 : 8)
		}

	})

	ticks++
	if(ticks % 30 === 0 && dontAnimate === false) {
		ticks = 0;
		wardrobeAnimationFrame = ++wardrobeAnimationFrame % maxFrames
	}
	requestAnimationFrame(drawWardrobe)
}

async function loadImage(piece, index, animation, frame) {
	const item = wardrobeItems[piece][index];
	if(item === "ignore") return;
	const key = animation + frame + "-" + piece + "-" + item;
	if (loadedImages.has(key)) {
		return
	} else {
		return new Promise((resolve, reject) => {
			const img = new Image();
			let src = `https://flatmmo.com/images/animations/${animation}/${piece}_${item}${frame}.png`;
			img.onload = () => {
				loadedImages.set(key, img);
				resolve()
			};
			img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
			img.src = src;
		});
	}
}

init()