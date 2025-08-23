const drawingOrder = ["body","head","legs","gloves","boots","hair","hat","necklace","weapon"];
const animations = ["stand", "walk", "use"];
const wardrobeItems = {
	hair: ["none","long"],
	hat: ["none","chefs_hat","blue_mage_hat","red_mage_hat"],
	head: ["none", "dark","bronze_helmet","iron_helmet","silver_helmet","gold_helmet","promethium_helmet","titanium_helmet","snakeskin_mask","bear_fur_mask","tiger_fur_mask","crocodile_mask","silkfang_mask","hunting_mask","thieves_hood"],
	necklace: ["none","sapphire_necklace","emerald_necklace","ruby_necklace","diamond_necklace"],
	body: ["none","bronze_body","iron_body","silver_body","gold_body","promethium_body","titanium_body","snakeskin_body","bear_fur_body","tiger_fur_body","crocodile_body","silkfang_body","blue_mage_top","red_mage_top"],
	legs: ["none","bronze_legs","iron_legs","silver_legs","gold_legs","promethium_legs","titanium_legs","snakeskin_legs","bear_fur_legs","tiger_fur_legs","crocodile_legs","silkfang_legs","blue_mage_skirt","red_mage_skirt"],
	gloves: ["none", "dark","bronze_gloves","iron_gloves","silver_gloves","gold_gloves","promethium_gloves","titanium_gloves","snakeskin_gloves","bear_fur_gloves","tiger_fur_gloves","crocodile_gloves","silkfang_gloves","blue_mage_gloves","red_mage_gloves"],
	boots: ["none", "dark","bronze_boots","iron_boots","silver_boots","gold_boots","promethium_boots","titanium_boots","snakeskin_boots","bear_fur_boots","tiger_fur_boots","crocodile_boots","silkfang_boots","blue_mage_boots","red_mage_boots", "stone_boots"],
	weapon: ["none", "bronze_pickaxe", "iron_pickaxe", "silver_pickaxe", "gold_pickaxe", "promethium_pickaxe", "titanium_pickaxe", "bronze_axe", "iron_axe", "silver_axe", "gold_axe", "promethium_axe", "titanium_axe", "bronze_sword", "iron_sword", "silver_sword", "gold_sword", "promethium_sword", "titanium_sword", "bronze_knife", "iron_knife", "silver_knife", "gold_knife", "promethium_knife", "titanium_knife", "bronze_mace", "iron_mace", "silver_mace", "gold_mace", "promethium_mace", "titanium_mace", "staff", "oak_staff", "willow_staff", "maple_staff", "mangrove_staff", "haunted_staff", "bow", "oak_bow", "willow_bow", "maple_bow", "mangrove_bow", "haunted_bow","fishing_net","thick_fishing_net","fishing_rod","harpoon","shovel","hell_shovel"]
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
		
		const currentSpan = document.createElement("span");
		currentSpan.id = "current-" + piece
		currentSpan.innerText = wardrobeItems[piece][currentChar[piece]].replaceAll("_"," ").toUpperCase()
		document.getElementById("pieceEquipped").appendChild(currentSpan);

        const btnL = document.createElement("button");
        const btnR = document.createElement("button");
        btnL.innerText = "➤";
        btnR.innerText = "➤";
		btnL.title = piece.toUpperCase();
		btnR.title = piece.toUpperCase();
		btnL.style.transform = "rotateY(180deg)";
        btnL.onclick = ()=>{
            changePiece(piece, -1)
        }
        btnR.onclick = ()=>{
            changePiece(piece, 1)
        }
		document.getElementById("leftArrows").appendChild(btnL);
		document.getElementById("rightArrows").appendChild(btnR);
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


async function changePiece(piece, right) {
	const newItem = (currentChar[piece] + right + wardrobeItems[piece].length) % wardrobeItems[piece].length;
	if(piece === "weapon") {
		maxFrames = wardrobeAnimation === "use" && newItem > 11 ? 3 : 2;
	}

	for (let index = 1; index < maxFrames + 1; index++) {
		await loadImage(piece, newItem, wardrobeAnimation, index);
	}
	currentChar[piece] = newItem;
	document.getElementById("current-" + piece).innerText = wardrobeItems[piece][currentChar[piece]].replaceAll("_"," ").toUpperCase();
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
		if(piece === "hair" && currentChar.head > 1) {return}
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
			if(animation === "use") {
				if(currentChar.weapon < 6){
					src = `https://flatmmo.com/images/animations/mine_rock/${piece}_${item}${frame}.png`;
				} else if(currentChar.weapon < 12) {
					src = `https://flatmmo.com/images/animations/attack/${piece}_${item}${frame}.png`;
				} else {
					src = `https://flatmmo.com/images/animations/chop_tree/${piece}_${item}${frame}.png`;
				}
			}
			img.src = src;
		});
	}
}

init()