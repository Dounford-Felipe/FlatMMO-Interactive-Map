const Objects = {
	//Ores
	coal_rock: {
		label: "Coal Rock",
		description: "",
		itemPage: ""
	},
	copper_rock: {
		label: "Copper Rock",
		description: "A chunck of ore, drops 1 Copper Ore when mined<br>Can be mined at any level<br>Sells for 4 coins",
		itemPage: "Copper Ore"
	},
	iron_rock: {
		label: "IronRock",
		description: "",
		itemPage: "Iron Ore"
	},
	silver_rock: {
		label: "SilverRock",
		description: "",
		itemPage: "Silver Ore"
	},
	gold_rock: {
		label: "GoldRock",
		description: "",
		itemPage: "Gold Ore"
	},
	promethium_rock: {
		label: "Promethium Rock",
		description: "",
		itemPage: "Promethium Ore"
	},
	giant_coal_rock: {
		label: "Giant Coal Rock",
		description: "",
		itemPage: "Coal Ore",
		width: 128,
		height: 128
	},
	giant_copper_rock: {
		label: "Giant Copper Rock",
		description: "",
		itemPage: "Copper Ore",
		width: 128,
		height: 128
	},
	giant_iron_rock: {
		label: "Giant Iron Rock",
		description: "",
		itemPage: "Iron Ore",
		width: 128,
		height: 128
	},
	mystic_gemstone_rock: {
		label: "Mystic Gemstone Rock",
		description: "",
		itemPage: "Mystic Gemstone",
	},

	//Trees
	tree: {
		label: "tree",
		description: "",
		itemPage: "Tree",
		width: 256,
		height: 320,
		upper: true,
		shadow: true
	},
	oak_tree: {
		label: "OakTree",
		description: "",
		itemPage: "Oak Tree",
		width: 256,
		height: 320,
		upper: true,
		shadow: true
	},
	willow_tree: {
		label: "Willow Tree",
		description: "",
		itemPage: "Willow Tree",
		width: 256,
		height: 320,
		upper: true,
		shadow: true
	},
	maple_tree: {
		label: "MapleTree",
		description: "",
		itemPage: "Maple Tree",
		width: 256,
		height: 320,
		upper: true,
		shadow: true
	},
	magic_tree: {
		label: "Magic Tree",
		description: "",
		itemPage: "Magic Tree",
		width: 256,
		height: 320,
		upper: true,
		shadow: true
	},
	bamboo_tree: {
		label: "Bamboo Tree",
		description: "",
		itemPage: "Bamboo Tree",
		width: 256,
		height: 320,
		upper: true
	},
	mangrove_tree: {
		label: "Mangrove Tree",
		description: "",
		itemPage: "Mangrove Tree",
		width: 256,
		height: 320,
		upper: true,
	},

	//Sign
	general_sign: {
		label: "Sign",
		description: 'A sign that says "Travel left to enter the village of Everbrook."',
		itemPage: "",
		height: 128
	},
	bank_sign: {
		label: "Sign",
		description: "",
		itemPage: "",
		height: 128
	},
	fish_sign: {
		label: "Sign",
		description: "",
		itemPage: "",
		height: 128
	},
	cooking_shop_sign: {
		label: "Sign",
		description: "",
		itemPage: "",
		height: 128
	},
	staff_sign: {
		label: "Sign",
		description: "",
		itemPage: "",
		height: 128
	},
	general_store_sign: {
		label: "Sign",
		description: "",
		itemPage: "",
		height: 128
	},

	//Doors and ladders
	single_wooden_door: {
		label: "Wooden Door",
		height: 128,
		noInspect: true
	},
	double_wooden_door: {
		label: "Wooden Door",
		width: 128,
		height: 128,
		noInspect: true
	},
	triple_wooden_door: {
		label: "Wooden Door",
		width: 192,
		height: 128,
		noInspect: true
	},
	single_blue_door: {
		label: "Blue Door",
		height: 128,
		noInspect: true
	},
	double_blue_door: {
		label: "Blue Door",
		width: 128,
		height: 128,
		noInspect: true
	},
	triple_blue_door: {
		label: "Blue Door",
		width: 192,
		height: 128,
		noInspect: true
	},
	cast_iron_door: {
		label: "Iron Door",
		height: 128,
		noInspect: true
	},
	wall_entrance: {
		label: "Wall Hole",
		width: 128,
		height: 128,
		noInspect: true
	},
	single_entrance_hole: {
		label: "Entrance Hole",
		height: 128,
		noInspect: true
	},
	ladder: {
		label: "Ladder",
		noInspect: true
	},
	large_ladder: {
		label: "Ladder",
		height: 128,
		noInspect: true
	},
	sewers: {
		label: "Sewers",
		width: 128,
		noInspect: true
	},
	sewer_exit_ladder: {
		label: "Sewer Ladder",
		height: 128,
		noInspect: true
	},
	trapdoor: {
		label: "Trapdoor",
		noInspect: true
	},
	quicksand: {
		label: "Crab Quicksand",
		width: 128,
		height: 128,
		noInspect: true
	},
	dig_here: {
		label: "Dig Anywhere",
		url: "https://flatmmo.com/images/worship/dig.png",
		noInspect: true
	},

	//Fish spots
	anchovy_fish_spot: {
		label: "Anchovy Fish Spot",
		description: "",
		itemPage: "Anchovy"
	},
	shrimp_fish_spot: {
		label: "Shrimp Fish Spot",
		description: "",
		itemPage: "Shrimp"
	},
	sardine_fish_spot: {
		label: "Sardine Fish Spot",
		description: "",
		itemPage: "Sardine"
	},
	eel_fish_spot: {
		label: "Eel Fish Spot",
		description: "",
		itemPage: "Eel"
	},
	tuna_fish_spot: {
		label: "Tuna Fish Spot",
		description: "",
		itemPage: "Tuna"
	},
	piranha_fish_spot: {
		label: "Piranha Fish Spot",
		description: "",
		itemPage: "Piranha"
	},

	//Structures
	furnace: {
		label: "Furnace",
		description: "",
		itemPage: "Furnace",
		width: 256,
		height: 256,
		upper: true,
		shadow: true
	},
	anvil: {
		label: "Anvil",
		description: "",
		itemPage: "Anvil"
	},
	bed: {
		label: "Bed",
		description: "",
		itemPage: "Bed",
		width: 64,
		height: 128
	},
	bamboo_bed: {
		label: "Bamboo Bed",
		description: "",
		itemPage: "Bed",
		width: 64,
		height: 128
	},
	farming_none: {
		label: "Farming Patch",
		description: "",
		itemPage: "Farming",
		width: 320,
		height: 384
	},
	well: {
		label: "Well",
		description: "",
		itemPage: "Well",
		width: 128,
		height: 128
	},
	pile_of_sand: {
		label: "Pile Of Sand",
		description: "",
		itemPage: "",
		width: 192,
		height: 128
	},
	unpowered_orb_source: {
		label: "Unpowered Orb Source",
		description: "",
		itemPage: "",
		width: 256,
		height: 384
	},
	damage1_enchantment_area: {
		label: "Damage Enchantment Area",
		description: "",
		itemPage: "",
		width: 256,
		height: 256
	},
	grass_enchantment_area: {
		label: "Grass Enchantment Area",
		description: "",
		itemPage: "",
		width: 256,
		height: 256
	},
	water_enchantment_area: {
		label: "Water Enchantment Area",
		description: "",
		itemPage: "",
		width: 256,
		height: 256
	},
	bondfire_off: {
		label: "Bondfire",
		description: "",
		itemPage: "Bondfire",
		width: 320,
		height: 320
	},

	//Misc
	tombstone: {
		label: "Tombstone",
		description: "",
		itemPage: "",
		width: 128,
		height: 128
	},
	blue_tombstone: {
		label: "Blue Tombstone",
		description: "",
		itemPage: "",
		width: 128,
		height: 128
	},
	blue_broken_tombstone: {
		label: "Blue Broken Tombstone",
		description: "",
		itemPage: "",
		width: 128,
		height: 128
	},
	banker: {
		label: "Banker",
		description: "",
		itemPage: "Bank",
		noLower: true,
		upper: true
	},
	other_banker: {
		label: "Banker",
		description: "",
		itemPage: "Bank",
		noLower: true,
		upper: true
	},
	trible_banker: {
		label: "Trible Banker",
		description: "",
		itemPage: "Bank",
		noLower: true,
		upper: true
	},
	other_trible_banker: {
		label: "Trible Banker",
		description: "",
		itemPage: "Bank",
		noLower: true,
		upper: true
	},
	dead_mage: {
		label: "Dead Mage",
		description: "",
		itemPage: "",
		width: 128
	},
	fire_place_on: {
		label: "Fire Place",
		description: "undefined",
		itemPage: "undefined",
		width: 128,
		height: 192
	},
	wheat: {
		label: "Wheat",
		description: "A raw ingredient used for cooking",
		itemPage: "Wheat"
	},
	sugarcane: {
		label: "Sugarcane",
		description: "",
		itemPage: "Sugarcane"
	},
	bucket: {
		label: "Bucket",
		description: "",
		itemPage: "Bucket",
		width: 48,
		height: 48
	},
	barbed_wire: {
		label: "Barbed Wire",
		description: "",
		itemPage: "Barbed Wire",
		item: true
	},
	blue_flag: {
		label: "Blue Flag",
		description: "",
		itemPage: "",
		height: 192
	},
	white_flag: {
		label: "White Flag",
		description: "",
		itemPage: "",
		height: 192
	},
	red_flag: {
		label: "Red Flag",
		description: "",
		itemPage: "",
		height: 192
	},
	fire: {
		label: "Fire",
		description: "",
		itemPage: ""
	},
	damage_fire: {
		label: "Fire",
		description: "",
		itemPage: ""
	},
	row_boat: {
		label: "Row Boat",
		description: "",
		itemPage: "Row Boat",
		width: 256,
		height: 256,
		noInspect: true
	},
	sail_boat: {
		label: "Sail Boat",
		description: "",
		itemPage: "Sail Boat",
		width: 640,
		height: 256,
		noInspect: true
	},
	red_lit_chimney: {
		label: "Chimney",
		description: "",
		itemPage: "",
		noLower: true,
		upper: true
	},
	hay_cube: {
		label: "HayCube",
		description: "",
		itemPage: ""
	},
	everbrook_sewers_pipe: {
		label: "Sewers Pipe",
		description: "",
		itemPage: "",
		width: 128,
		height: 128
	},
	chest: {
		label: "Chest",
		description: "",
		itemPage: ""
	},
	jungle_torch_up: {
		label: "Torch",
		description: "",
		itemPage: "",
		width: 128,
		height: 192
	},
	jungle_cross: {
		label: "Jungle Cross",
		description: "",
		itemPage: "Jungle Cross",
	},
	wall_key: {
		label: "Wall Key",
		description: "",
		itemPage: "Thieves Hideout Key",
	},
}
const NPCs = {
	lumberjack_wife: {
		label: "Minty",
		description: "",
		itemPage: ""
	},
	chicken: {
		label: "Chicken",
		description: "",
		itemPage: ""
	},
	farmer: {
		label: "Farmer",
		description: "",
		itemPage: ""
	},
	everbrook_guard: {
		label: "EverbrookGuard",
		description: "",
		itemPage: ""
	},
	cat: {
		label: "Cat",
		description: "",
		itemPage: "",
		width: 128,
		height: 64
	},
	ned: {
		label: "Ned",
		description: "",
		itemPage: ""
	},
	cat_women: {
		label: "CatWomen",
		description: "",
		itemPage: ""
	},
	lumberjack: {
		label: "Lumberjack",
		description: "",
		itemPage: ""
	},
	villager_women_one: {
		label: "VillagerWomenOne",
		description: "",
		itemPage: ""
	},
	thief_lumberjack_chop: {
		label: "Thief Lumberjack",
		description: "",
		itemPage: "Thief Lumberjack"
	},
	milk_farmer: {
		label: "MilkFarmer",
		description: "",
		itemPage: ""
	},
	cow: {
		label: "Cow",
		description: "",
		itemPage: "Cow",
		width: 128
	},
	bob_the_farmer: {
		label: "BobTheFarmer",
		description: "",
		itemPage: ""
	},
	dwarf: {
		label: "Dwarf",
		description: "",
		itemPage: ""
	},
	dwarf_gemstone_main: {
		label: "Researcher",
		description: "",
		itemPage: ""
	},
	rocky: {
		label: "Rocky",
		description: "",
		itemPage: ""
	},
	everbrook_mayor: {
		label: "EverbrookMayor",
		description: "",
		itemPage: ""
	},
	merchant: {
		label: "Merchant",
		description: "",
		itemPage: ""
	},
	everbrook_child: {
		label: "EverbrookChild",
		description: "",
		itemPage: ""
	},
	sewer_man: {
		label: "SewerMan",
		description: "",
		itemPage: ""
	},
	demon: {
		label: "Demon",
		description: "",
		itemPage: "Demon",
		width: 192,
		height: 192
	},
	spider: {
		label: "Spider",
		description: "",
		itemPage: ""
	},
	hunting_guide: {
		label: "HuntingGuide",
		description: "",
		itemPage: ""
	},
	snake: {
		label: "Snake",
		description: "",
		itemPage: ""
	},
	goblin: {
		label: "Goblin",
		description: "",
		itemPage: ""
	},
	rat: {
		label: "Rat",
		description: "",
		itemPage: ""
	},
	giant_rat: {
		label: "Giant Rat",
		description: "",
		itemPage: "Giant Rat",
		width: 128
	},
	giant_spider: {
		label: "Giant Spider",
		description: "",
		itemPage: "Giant Spider",
		width: 128
	},
	monk: {
		label: "Monk",
		description: "",
		itemPage: ""
	},
	everbrook_child_cemetery: {
		label: "EverbrookChildCemetery",
		description: "",
		itemPage: ""
	},
	ghost: {
		label: "Ghost",
		description: "",
		itemPage: ""
	},
	fish_salesmen: {
		label: "FishSalesmen",
		description: "",
		itemPage: ""
	},
	chicken_hunter: {
		label: "ChickenHunter",
		description: "",
		itemPage: ""
	},
	chef: {
		label: "Chef",
		description: "",
		itemPage: ""
	},
	archer_goblin: {
		label: "ArcherGoblin",
		description: "",
		itemPage: ""
	},
	beach_child: {
		label: "BeachChild",
		description: "",
		itemPage: ""
	},
	bear: {
		label: "Bear",
		description: "",
		itemPage: "",
		width: 128
	},
	thief: {
		label: "Thief",
		description: "",
		itemPage: ""
	},
	great_thief: {
		label: "GreatThief",
		description: "",
		itemPage: ""
	},
	head_thief: {
		label: "HeadThief",
		description: "",
		itemPage: ""
	},
	retired_thief: {
		label: "RetiredThief",
		description: "",
		itemPage: ""
	},
	archer_thief: {
		label: "Archer Thief",
		description: "",
		itemPage: ""
	},
	baby_thief: {
		label: "Baby Thief",
		description: "",
		itemPage: "Baby Thief",
		height: 64
	},
	bully_thief: {
		label: "Bully Thief",
		description: "",
		itemPage: "Bully Thief",
		width: 128
	},
	thief_archer_shop: {
		label: "Thief Archer Shop",
		description: "",
		itemPage: "Thief Archer Shop",
	},
	bank_thief: {
		label: "Bank Thief",
		description: "",
		itemPage: "Bank Thief",
	},
	mage: {
		label: "Mage",
		description: "",
		itemPage: ""
	},
	head_mage: {
		label: "Head Mage",
		description: "",
		itemPage: "Head Mage"
	},
	guard_mage: {
		label: "GuardMage",
		description: "",
		itemPage: ""
	},
	general_store_owner: {
		label: "GeneralStoreOwner",
		description: "",
		itemPage: ""
	},
	farm_mage: {
		label: "FarmMage",
		description: "",
		itemPage: ""
	},
	red_mage: {
		label: "RedMage",
		description: "",
		itemPage: ""
	},
	deranged_mage: {
		label: "Deranged Mage",
		description: "",
		itemPage: "Deranged Mage"
	},
	beetle: {
		label: "Beetle",
		description: "",
		itemPage: "Beetle",
		height: 64
	},
	tiger: {
		label: "Tiger",
		description: "",
		itemPage: "Tiger",
		width: 128
	},
	gorilla: {
		label: "Gorilla",
		description: "",
		itemPage: "Gorilla",
		width: 128
	},
	fire_spirit: {
		label: "Fire Spirit",
		description: "",
		itemPage: "Fire Spirit",
		width: 128
	},
	trible_fishermen: {
		label: "Trible Fishermen",
		description: "",
		itemPage: "Trible Fishermen",
	},
	triblemen: {
		label: "Triblemen",
		description: "",
		itemPage: "Triblemen",
	},
	tribleman_shop: {
		label: "Triblemen Shop",
		description: "",
		itemPage: "Triblemen Shop",
	},
	beach_child_2: {
		label: "Beach Child",
		description: "",
		itemPage: "Beach Child 2",
	},
	beach_child_dig: {
		label: "Beach Child",
		description: "",
		itemPage: "Beach Child",
	},
	beach_supervisor: {
		label: "Beach Supervisor",
		description: "",
		itemPage: "Beach Supervisor",
	},
	crab: {
		label: "Crab",
		description: "",
		itemPage: "Crab",
	},
	dockhaven_captain: {
		label: "Dockhaven Captain",
		description: "",
		itemPage: "Dockhaven Captain",
	},
}
const Maps = {
	m1001_1001: {
		ingameId: "m1001_1001",
		displayName: "Everbrook Mayor Front Yard",
		upperImg: true,
		height: 14,
		width: 24,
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
	},
	m1001_1002: {
		ingameId: "m1001_1002",
		displayName: "Everbrook Row Boat",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 4,
				y1: 13,
				x2: 6,
				y2: 13,
				destination: "m1001_1001"
			},
			{
				x1: 17,
				y1: 3,
				x2: 20,
				y2: 4,
				destination: "m1000_1100"
			}
		],
		structures: [
			{
				name: "pile_of_sand",
				x: 13,
				y: 5
			},
			{
				name: "pile_of_sand",
				x: 6,
				y: 4
			}
		],
		objects: [
			{
				name: "row_boat",
				x: 17,
				y: 2
			},
			{
				name: "sardine_fish_spot",
				x: 10,
				y: 3
			}
		],
		npcs: [
			{
				name: "cat",
				x: 17,
				y: 9
			},
			{
				name: "ned",
				x: 18,
				y: 6
			}
		]
	},
	m1001_1000: {
		ingameId: "m1001_1000",
		displayName: "Everbrook Cat Lady",
		upperImg: true,
		height: 14,
		width: 24,
		paths: [
			{
				x1: 9,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1001_999"
			},
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 10,
				destination: "m1000_1000"
			},
			{
				x1: 9,
				y1: 0,
				x2: 13,
				y2: 0,
				destination: "m1001_1001"
			},
			{
				x1: 23,
				y1: 9,
				x2: 23,
				y2: 10,
				destination: "m1002_1000"
			},
			{
				x1: 19,
				y1: 3,
				x2: 19,
				y2: 4,
				destination: "m1001_1000_inside",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "coal_rock",
				x: 21,
				y: 8
			},
			{
				name: "copper_rock",
				x: 19,
				y: 11
			},
			{
				name: "coal_rock",
				x: 15,
				y: 12
			},
			{
				name: "general_store_sign",
				x: 21,
				y: 4
			},
			{
				name: "tree",
				x: 2,
				y: 2
			},
			{
				name: "tree",
				x: 5,
				y: 1
			},
			{
				name: "tree",
				x: 21,
				y: 1
			},
			{
				name: "single_wooden_door",
				x: 19,
				y: 3
			}
		],
		npcs: [
			{
				name: "cat_women",
				x: 13,
				y: 8
			}
		]
	},
	m1001_1000_inside: {
		ingameId: "m1001_1000_inside",
		displayName: "Everbrook General Store",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 8,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1001_1000"
			},
			{
				x1: 14,
				y1: 7,
				x2: 14,
				y2: 7,
				destination: "m1001_1000_inside_basement",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "ladder",
				x: 14,
				y: 7
			}
		],
		npcs: [
			{
				name: "general_store_owner",
				x: 11,
				y: 7
			},
			{
				name: "general_store_owner",
				x: 7,
				y: 8
			}
		]
	},
	m1001_1000_inside_basement: {
		ingameId: "m1001_1000_inside_basement",
		displayName: "Everbrook General Store Basement",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 14,
				y1: 6,
				x2: 14,
				y2: 7,
				destination: "m1001_1000_inside",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "large_ladder",
				x: 14,
				y: 6
			}
		],
		npcs: [
			{
				name: "spider",
				x: 3,
				y: 4
			},
			{
				name: "spider",
				x: 5,
				y: 9
			},
			{
				name: "spider",
				x: 10,
				y: 3
			},
			{
				name: "spider",
				x: 12,
				y: 11
			},
			{
				name: "spider",
				x: 20,
				y: 4
			},
			{
				name: "spider",
				x: 21,
				y: 12
			}
		]
	},
	m1000_1000: {
		ingameId: "m1000_1000",
		displayName: "Lumberjack House Front Yard",
		upperImg: true,
		height: 14,
		width: 24,
		paths: [
			{
				x1: 19,
				y1: 3,
				x2: 20,
				y2: 4,
				destination: "m1000_1000_inside1",
				ignoreDraw: true
			},
			{
				x1: 23,
				y1: 7,
				x2: 23,
				y2: 9,
				destination: "m1001_1000"
			}
		],
		structures: [],
		objects: [
			{
				name: "red_lit_chimney",
				x: 17,
				y: 1
			},
			{
				name: "tree",
				x: 1,
				y: 1
			},
			{
				name: "tree",
				x: 6,
				y: 2
			},
			{
				name: "double_wooden_door",
				x: 19,
				y: 3
			}
		],
		npcs: [
			{
				name: "lumberjack",
				x: 14,
				y: 3
			},
			{
				name: "chicken",
				x: 19,
				y: 12
			}
		]
	},
	m1001_999: {
		ingameId: "m1001_999",
		displayName: "Everbrook Well",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 9,
				y1: 0,
				x2: 13,
				y2: 0,
				destination: "m1001_1000"
			},
			{
				x1: 10,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1001_998"
			}
		],
		structures: [
			{
				name: "well",
				x: 9,
				y: 5
			}
		],
		objects: [
			{
				name: "tree",
				x: 2,
				y: 1
			},
			{
				name: "tree",
				x: 19,
				y: 7
			},
			{
				name: "oak_tree",
				x: 1,
				y: 4
			},
			{
				name: "coal_rock",
				x: 17,
				y: 1
			},
			{
				name: "coal_rock",
				x: 23,
				y: 3
			}
		],
		npcs: [
			{
				name: "villager_women_one",
				x: 14,
				y: 6
			},
			{
				name: "thief_lumberjack_chop",
				x: 18,
				y: 11
			}
		]
	},
	m1001_998: {
		ingameId: "m1001_998",
		displayName: "Everbrook Entrance",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 2,
				x2: 0,
				y2: 5,
				destination: "m1000_998"
			},
			{
				x1: 0,
				y1: 9,
				x2: 0,
				y2: 12,
				destination: "m1000_998"
			},
			{
				x1: 23,
				y1: 5,
				x2: 23,
				y2: 9,
				destination: "m1002_998"
			},
			{
				x1: 10,
				y1: 0,
				x2: 13,
				y2: 0,
				destination: "m1001_999"
			}
		],
		structures: [],
		objects: [
			{
				name: "tree",
				x: 18,
				y: 1
			},
			{
				name: "bucket",
				x: 9,
				y: 7
			}
		],
		npcs: [
			{
				name: "chicken",
				x: 1,
				y: 5
			},
			{
				name: "chicken",
				x: 2,
				y: 1
			},
			{
				name: "chicken",
				x: 6,
				y: 3
			},
			{
				name: "farmer",
				x: 13,
				y: 7
			},
			{
				name: "farmer",
				x: 14,
				y: 4
			}
		]
	},
	m1002_1000: {
		ingameId: "m1002_1000",
		displayName: "Everbrook Furnace",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 13,
				destination: "m1001_1000"
			},
			{
				x1: 21,
				y1: 12,
				x2: 21,
				y2: 12,
				destination: "m1002_1000_inside1",
				ignoreDraw: false
			}
		],
		structures: [
			{
				name: "furnace",
				x: 14,
				y: 0
			}
		],
		objects: [
			{
				name: "copper_rock",
				x: 7,
				y: 6
			},
			{
				name: "copper_rock",
				x: 8,
				y: 7
			},
			{
				name: "copper_rock",
				x: 8,
				y: 9
			},
			{
				name: "coal_rock",
				x: 16,
				y: 7
			},
			{
				name: "coal_rock",
				x: 17,
				y: 10
			},
			{
				name: "coal_rock",
				x: 22,
				y: 6
			},
			{
				name: "coal_rock",
				x: 20,
				y: 8
			},
			{
				name: "giant_coal_rock",
				x: 21,
				y: 1
			},
			{
				name: "ladder",
				x: 21,
				y: 12
			}
		],
		npcs: [
			{
				name: "dwarf",
				x: 10,
				y: 3
			}
		]
	},
	m1000_1000_inside1: {
		ingameId: "m1000_1000_inside1",
		displayName: "Lumberjack's House",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1000_1000"
			}
		],
		structures: [
			{
				name: "bed",
				x: 17,
				y: 6
			}
		],
		objects: [
			{
				name: "fire_place_on",
				x: 6,
				y: 4
			}
		],
		npcs: [
			{
				name: "lumberjack_wife",
				x: 10,
				y: 5
			}
		]
	},
	m1002_998: {
		ingameId: "m1002_998",
		displayName: "Starting Area",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 5,
				x2: 0,
				y2: 9,
				destination: "m1001_998"
			}
		],
		structures: [],
		objects: [
			{
				name: "general_sign",
				x: 3,
				y: 4
			},
			{
				name: "wheat",
				x: 5,
				y: 2
			},
			{
				name: "wheat",
				x: 6,
				y: 3
			},
			{
				name: "wheat",
				x: 18,
				y: 11
			},
			{
				name: "wheat",
				x: 19,
				y: 11
			},
			{
				name: "wheat",
				x: 20,
				y: 12
			}
		],
		npcs: []
	},
	m1000_998: {
		ingameId: "m1000_998",
		displayName: "Everbrook Cow Farm",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 23,
				y1: 2,
				x2: 23,
				y2: 5,
				destination: "m1001_998"
			},
			{
				x1: 23,
				y1: 9,
				x2: 23,
				y2: 12,
				destination: "m1001_998"
			},
			{
				x1: 3,
				y1: 3,
				x2: 3,
				y2: 4,
				destination: "m1000_998_inside",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "hay_cube",
				x: 6,
				y: 4
			},
			{
				name: "hay_cube",
				x: 7,
				y: 4
			},
			{
				name: "wheat",
				x: 1,
				y: 5
			},
			{
				name: "wheat",
				x: 1,
				y: 6
			},
			{
				name: "wheat",
				x: 1,
				y: 7
			},
			{
				name: "wheat",
				x: 1,
				y: 8
			},
			{
				name: "wheat",
				x: 1,
				y: 9
			},
			{
				name: "wheat",
				x: 1,
				y: 10
			},
			{
				name: "single_wooden_door",
				x: 3,
				y: 3
			}
		],
		npcs: [
			{
				name: "milk_farmer",
				x: 12,
				y: 4
			},
			{
				name: "cow",
				x: 12,
				y: 2
			},
			{
				name: "cow",
				x: 16,
				y: 4
			},
			{
				name: "cow",
				x: 4,
				y: 8
			},
			{
				name: "cow",
				x: 13,
				y: 10
			},
			{
				name: "cow",
				x: 17,
				y: 7
			}
		]
	},
	m1000_998_inside: {
		ingameId: "m1000_998_inside",
		displayName: "Bob's House",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 9,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_998"
			}
		],
		structures: [
			{
				name: "bed",
				x: 6,
				y: 4
			}
		],
		objects: [
			{
				name: "hay_cube",
				x: 14,
				y: 4
			},
			{
				name: "hay_cube",
				x: 15,
				y: 4
			}
		],
		npcs: [
			{
				name: "bob_the_farmer",
				x: 11,
				y: 7
			}
		]
	},
	m1002_1000_inside1: {
		ingameId: "m1002_1000_inside1",
		displayName: "Everbrook Anvil",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 21,
				y1: 11,
				x2: 21,
				y2: 12,
				destination: "m1002_1000"
			}
		],
		structures: [
			{
				name: "anvil",
				x: 16,
				y: 2
			},
			{
				name: "anvil",
				x: 12,
				y: 1
			}
		],
		objects: [
			{
				name: "large_ladder",
				x: 21,
				y: 11
			},
			{
				name: "giant_copper_rock",
				x: 1,
				y: 2
			},
			{
				name: "giant_coal_rock",
				x: 14,
				y: 9
			},
			{
				name: "iron_rock",
				x: 5,
				y: 3
			},
			{
				name: "iron_rock",
				x: 4,
				y: 7
			},
			{
				name: "iron_rock",
				x: 4,
				y: 10
			},
			{
				name: "iron_rock",
				x: 9,
				y: 5
			},
			{
				name: "iron_rock",
				x: 11,
				y: 10
			},
			{
				name: "silver_rock",
				x: 8,
				y: 8
			},
			{
				name: "gold_rock",
				x: 19,
				y: 5
			},
			{
				name: "gold_rock",
				x: 22,
				y: 2
			},
			{
				name: "promethium_rock",
				x: 18,
				y: 2
			},
		],
		npcs: [
			{
				name: "rocky",
				x: 17,
				y: 8
			},
			{
				name: "rocky",
				x: 10,
				y: 1
			},
			{
				name: "dwarf_gemstone_main",
				x: 20,
				y: 6
			},
		]
	},
	m1001_1001_inside1: {
		ingameId: "m1001_1001_inside1",
		displayName: "Everbrook Mayor House",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 6,
				y1: 13,
				x2: 8,
				y2: 13,
				destination: "m1001_1001"
			}
		],
		structures: [
			{
				name: "bed",
				x: 19,
				y: 3
			}
		],
		objects: [
			{
				name: "large_ladder",
				x: 21,
				y: 5
			}
		],
		npcs: [
			{
				name: "everbrook_mayor",
				x: 5,
				y: 8
			}
		]
	},
	m1002_1001: {
		ingameId: "m1002_1001",
		displayName: "Everbrook Center",
		upperImg: true,
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 9,
				destination: "m1001_1001"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 12,
				destination: "m1003_1001"
			},
			{
				x1: 10,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1002_1002"
			},
			{
				x1: 5,
				y1: 1,
				x2: 6,
				y2: 1,
				destination: "m1002_1001_sewers",
				ignoreDraw: false
			},
			{
				x1: 18,
				y1: 5,
				x2: 19,
				y2: 6,
				destination: "m1002_1001_inside1",
				ignoreDraw: true
			},
			{
				x1: 4,
				y1: 5,
				x2: 4,
				y2: 6,
				destination: "m1002_1001_inside2",
				ignoreDraw: true
			}
		],
		structures: [
			{
				name: "well",
				x: 10,
				y: 4
			}
		],
		objects: [
			{
				name: "double_wooden_door",
				x: 18,
				y: 5
			},
			{
				name: "sewers",
				x: 5,
				y: 1
			},
			{
				name: "bank_sign",
				x: 21,
				y: 6
			},
			{
				name: "fish_sign",
				x: 6,
				y: 6
			},
			{
				name: "single_wooden_door",
				x: 4,
				y: 5
			}
		],
		npcs: [
			{
				name: "merchant",
				x: 19,
				y: 11
			},
			{
				name: "everbrook_guard",
				x: 9,
				y: 6
			},
			{
				name: "everbrook_child",
				x: 14,
				y: 11
			}
		]
	},
	m1002_1001_sewers: {
		ingameId: "m1002_1001_sewers",
		displayName: "Everbrook Sewers Entrance",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 7,
				y1: 0,
				x2: 7,
				y2: 1,
				destination: "m1002_1001"
			},
			{
				x1: 15,
				y1: 13,
				x2: 17,
				y2: 13,
				destination: "m1002_1000_sewers"
			}
		],
		structures: [],
		objects: [
			{
				name: "sewer_exit_ladder",
				x: 7,
				y: 0
			}
		],
		npcs: [
			{
				name: "sewer_man",
				x: 13,
				y: 2
			},
			{
				name: "demon",
				x: 18,
				y: 2
			},
			{
				name: "spider",
				x: 2,
				y: 4
			},
			{
				name: "spider",
				x: 6,
				y: 9
			},
			{
				name: "spider",
				x: 18,
				y: 6
			}
		]
	},
	m1002_1000_sewers: {
		ingameId: "m1002_1000_sewers",
		displayName: "Sewers Hunting Guide",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 15,
				y1: 0,
				x2: 17,
				y2: 0,
				destination: "m1002_1001_sewers"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 12,
				destination: "m1003_1000_sewers"
			},
			{
				x1: 16,
				y1: 13,
				x2: 18,
				y2: 13,
				destination: "m1002_999_sewers"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "hunting_guide",
				x: 11,
				y: 9
			},
			{
				name: "snake",
				x: 9,
				y: 3
			},
			{
				name: "snake",
				x: 3,
				y: 1
			},
			{
				name: "snake",
				x: 18,
				y: 4
			}
		]
	},
	m1002_999_sewers: {
		ingameId: "m1002_999_sewers",
		displayName: "Sewers Pipes",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 16,
				y1: 0,
				x2: 18,
				y2: 0,
				destination: "m1002_1000_sewers"
			},
			{
				x1: 23,
				y1: 7,
				x2: 23,
				y2: 9,
				destination: "m1003_999_sewers"
			}
		],
		structures: [],
		objects: [
			{
				name: "everbrook_sewers_pipe",
				x: 9,
				y: 9
			},
			{
				name: "gold_rock",
				x: 7,
				y: 4
			}
		],
		npcs: [
			{
				name: "sewer_man",
				x: 6,
				y: 1
			},
			{
				name: "goblin",
				x: 17,
				y: 8
			},
			{
				name: "goblin",
				x: 19,
				y: 8
			}
		]
	},
	m1003_1000_sewers: {
		ingameId: "m1003_1000_sewers",
		displayName: "Sewers Giant Rat",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1002_1000_sewers"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "rat",
				x: 6,
				y: 3
			},
			{
				name: "rat",
				x: 5,
				y: 2
			},
			{
				name: "rat",
				x: 9,
				y: 7
			},
			{
				name: "rat",
				x: 13,
				y: 1
			},
			{
				name: "rat",
				x: 15,
				y: 10
			},
			{
				name: "rat",
				x: 15,
				y: 3
			},
			{
				name: "rat",
				x: 2,
				y: 1
			},
			{
				name: "rat",
				x: 3,
				y: 10
			},
			{
				name: "rat",
				x: 14,
				y: 1
			},
			{
				name: "rat",
				x: 16,
				y: 13
			},
			{
				name: "giant_rat",
				x: 18,
				y: 5
			}
		]
	},
	m1003_999_sewers: {
		ingameId: "m1003_999_sewers",
		displayName: "Sewers Goblins",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 9,
				destination: "m1002_999_sewers"
			},
			{
				x1: 23,
				y1: 7,
				x2: 23,
				y2: 9,
				destination: "m1004_999_sewers"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "goblin",
				x: 17,
				y: 6
			},
			{
				name: "goblin",
				x: 11,
				y: 4
			},
			{
				name: "goblin",
				x: 5,
				y: 9
			},
			{
				name: "goblin",
				x: 4,
				y: 9
			}
		]
	},
	m1004_999_sewers: {
		ingameId: "m1004_999_sewers",
		displayName: "Sewers Giant Spiders",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 9,
				destination: "m1003_999_sewers"
			},
			{
				x1: 23,
				y1: 5,
				x2: 23,
				y2: 6,
				destination: "m1005_999_sewers"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "giant_spider",
				x: 18,
				y: 7
			},
			{
				name: "giant_spider",
				x: 12,
				y: 3
			},
			{
				name: "giant_spider",
				x: 2,
				y: 9
			},
			{
				name: "giant_spider",
				x: 2,
				y: 1
			}
		]
	},
	m1005_999_sewers: {
		ingameId: "m1005_999_sewers",
		displayName: "Sewers Eel",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 5,
				x2: 0,
				y2: 6,
				destination: "m1004_999_sewers"
			}
		],
		structures: [],
		objects: [
			{
				name: "eel_fish_spot",
				x: 14,
				y: 3
			},
			{
				name: "eel_fish_spot",
				x: 13,
				y: 7
			}
		],
		npcs: [
			{
				name: "sewer_man",
				x: 11,
				y: 1
			}
		]
	},
	m1002_1002: {
		ingameId: "m1002_1002",
		displayName: "Everbrook Graveyard",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1002_1001"
			}
		],
		structures: [],
		objects: [
			{
				name: "tombstone",
				x: 2,
				y: 2
			},
			{
				name: "tombstone",
				x: 6,
				y: 2
			},
			{
				name: "tombstone",
				x: 10,
				y: 2
			},
			{
				name: "tombstone",
				x: 14,
				y: 2
			},
			{
				name: "tombstone",
				x: 18,
				y: 2
			},
			{
				name: "tombstone",
				x: 4,
				y: 5
			},
			{
				name: "tombstone",
				x: 8,
				y: 5
			},
			{
				name: "tombstone",
				x: 12,
				y: 5
			},
			{
				name: "tombstone",
				x: 16,
				y: 5
			},
			{
				name: "tombstone",
				x: 20,
				y: 5
			}
		],
		npcs: [
			{
				name: "monk",
				x: 5,
				y: 9
			},
			{
				name: "everbrook_child_cemetery",
				x: 9,
				y: 3
			},
			{
				name: "ghost",
				x: 5,
				y: 4
			},
			{
				name: "ghost",
				x: 14,
				y: 4
			},
			{
				name: "ghost",
				x: 18,
				y: 1
			},
			{
				name: "ghost",
				x: 18,
				y: 9
			}
		]
	},
	m1002_1001_inside2: {
		ingameId: "m1002_1001_inside2",
		displayName: "Everbrook Fish Shop",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 14,
				y2: 13,
				destination: "m1002_1001"
			}
		],
		structures: [
			{
				name: "bed",
				x: 4,
				y: 5
			}
		],
		objects: [],
		npcs: [
			{
				name: "fish_salesmen",
				x: 7,
				y: 7
			}
		]
	},
	m1002_1001_inside1: {
		ingameId: "m1002_1001_inside1",
		displayName: "Everbrook Bank",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1002_1001"
			}
		],
		structures: [],
		objects: [
			{
				name: "banker",
				x: 7,
				y: 4
			},
			{
				name: "banker",
				x: 9,
				y: 4
			},
			{
				name: "other_banker",
				x: 14,
				y: 4
			},
			{
				name: "other_banker",
				x: 16,
				y: 4
			}
		],
		npcs: []
	},
	m1003_1001: {
		ingameId: "m1003_1001",
		displayName: "Everbrook Chicken Farm",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1002_1001"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 12,
				destination: "m1004_1001"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "chicken",
				x: 7,
				y: 4
			},
			{
				name: "chicken",
				x: 11,
				y: 4
			},
			{
				name: "chicken",
				x: 5,
				y: 2
			},
			{
				name: "chicken",
				x: 9,
				y: 1
			},
			{
				name: "chicken_hunter",
				x: 16,
				y: 7
			}
		]
	},
	m1004_1001: {
		ingameId: "m1004_1001",
		displayName: "Everbrook Farming",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1003_1001"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 12,
				destination: "m1005_1001"
			}
		],
		structures: [
			{
				name: "farming_none",
				x: 4,
				y: 1
			}
		],
		objects: [
			{
				name: "wheat",
				x: 15,
				y: 1
			},
			{
				name: "wheat",
				x: 15,
				y: 2
			},
			{
				name: "wheat",
				x: 15,
				y: 3
			},
			{
				name: "wheat",
				x: 15,
				y: 4
			},
			{
				name: "wheat",
				x: 15,
				y: 5
			},
			{
				name: "wheat",
				x: 15,
				y: 6
			},
			{
				name: "wheat",
				x: 16,
				y: 1
			},
			{
				name: "wheat",
				x: 16,
				y: 2
			},
			{
				name: "wheat",
				x: 16,
				y: 3
			},
			{
				name: "wheat",
				x: 16,
				y: 4
			},
			{
				name: "wheat",
				x: 16,
				y: 5
			},
			{
				name: "wheat",
				x: 16,
				y: 6
			},
			{
				name: "wheat",
				x: 17,
				y: 1
			},
			{
				name: "wheat",
				x: 17,
				y: 2
			},
			{
				name: "wheat",
				x: 17,
				y: 3
			},
			{
				name: "wheat",
				x: 17,
				y: 4
			},
			{
				name: "wheat",
				x: 17,
				y: 5
			},
			{
				name: "wheat",
				x: 17,
				y: 6
			},
			{
				name: "wheat",
				x: 18,
				y: 1
			},
			{
				name: "wheat",
				x: 18,
				y: 2
			},
			{
				name: "wheat",
				x: 18,
				y: 3
			},
			{
				name: "wheat",
				x: 18,
				y: 4
			},
			{
				name: "wheat",
				x: 18,
				y: 5
			},
			{
				name: "wheat",
				x: 18,
				y: 6
			},
			{
				name: "wheat",
				x: 19,
				y: 1
			},
			{
				name: "wheat",
				x: 19,
				y: 2
			},
			{
				name: "wheat",
				x: 19,
				y: 3
			},
			{
				name: "wheat",
				x: 19,
				y: 4
			},
			{
				name: "wheat",
				x: 19,
				y: 5
			},
			{
				name: "wheat",
				x: 19,
				y: 6
			},
			{
				name: "wheat",
				x: 20,
				y: 1
			},
			{
				name: "wheat",
				x: 20,
				y: 2
			},
			{
				name: "wheat",
				x: 20,
				y: 3
			},
			{
				name: "wheat",
				x: 20,
				y: 4
			},
			{
				name: "wheat",
				x: 20,
				y: 5
			},
			{
				name: "wheat",
				x: 20,
				y: 6
			},
			{
				name: "wheat",
				x: 21,
				y: 1
			},
			{
				name: "wheat",
				x: 21,
				y: 2
			},
			{
				name: "wheat",
				x: 21,
				y: 3
			},
			{
				name: "wheat",
				x: 21,
				y: 4
			},
			{
				name: "wheat",
				x: 21,
				y: 5
			},
			{
				name: "wheat",
				x: 21,
				y: 6
			},
			{
				name: "wheat",
				x: 22,
				y: 1
			},
			{
				name: "wheat",
				x: 22,
				y: 2
			},
			{
				name: "wheat",
				x: 22,
				y: 3
			},
			{
				name: "wheat",
				x: 22,
				y: 4
			},
			{
				name: "wheat",
				x: 22,
				y: 5
			},
			{
				name: "wheat",
				x: 22,
				y: 6
			},
			{
				name: "wheat",
				x: 23,
				y: 1
			},
			{
				name: "wheat",
				x: 23,
				y: 2
			},
			{
				name: "wheat",
				x: 23,
				y: 3
			},
			{
				name: "wheat",
				x: 23,
				y: 4
			},
			{
				name: "wheat",
				x: 23,
				y: 5
			},
			{
				name: "wheat",
				x: 23,
				y: 6
			},
			{
				name: "wheat",
				x: 19,
				y: 7
			}
		],
		npcs: [
			{
				name: "farmer",
				x: 12,
				y: 10
			}
		]
	},
	m1005_1001: {
		ingameId: "m1005_1001",
		displayName: "Everbrook Wheat Field",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1004_1001"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 12,
				destination: "m1006_1001"
			},
			{
				x1: 16,
				y1: 4,
				x2: 17,
				y2: 5,
				destination: "m1005_1001_inside",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "wheat",
				x: 0,
				y: 1
			},
			{
				name: "wheat",
				x: 0,
				y: 2
			},
			{
				name: "wheat",
				x: 0,
				y: 3
			},
			{
				name: "wheat",
				x: 0,
				y: 4
			},
			{
				name: "wheat",
				x: 0,
				y: 5
			},
			{
				name: "wheat",
				x: 0,
				y: 6
			},
			{
				name: "wheat",
				x: 1,
				y: 1
			},
			{
				name: "wheat",
				x: 1,
				y: 2
			},
			{
				name: "wheat",
				x: 1,
				y: 3
			},
			{
				name: "wheat",
				x: 1,
				y: 4
			},
			{
				name: "wheat",
				x: 1,
				y: 5
			},
			{
				name: "wheat",
				x: 1,
				y: 6
			},
			{
				name: "wheat",
				x: 2,
				y: 1
			},
			{
				name: "wheat",
				x: 2,
				y: 2
			},
			{
				name: "wheat",
				x: 2,
				y: 3
			},
			{
				name: "wheat",
				x: 2,
				y: 4
			},
			{
				name: "wheat",
				x: 2,
				y: 5
			},
			{
				name: "wheat",
				x: 2,
				y: 6
			},
			{
				name: "wheat",
				x: 3,
				y: 1
			},
			{
				name: "wheat",
				x: 3,
				y: 2
			},
			{
				name: "wheat",
				x: 3,
				y: 3
			},
			{
				name: "wheat",
				x: 3,
				y: 4
			},
			{
				name: "wheat",
				x: 3,
				y: 5
			},
			{
				name: "wheat",
				x: 3,
				y: 6
			},
			{
				name: "wheat",
				x: 4,
				y: 1
			},
			{
				name: "wheat",
				x: 4,
				y: 2
			},
			{
				name: "wheat",
				x: 4,
				y: 3
			},
			{
				name: "wheat",
				x: 4,
				y: 4
			},
			{
				name: "wheat",
				x: 4,
				y: 5
			},
			{
				name: "wheat",
				x: 4,
				y: 6
			},
			{
				name: "wheat",
				x: 5,
				y: 1
			},
			{
				name: "wheat",
				x: 5,
				y: 2
			},
			{
				name: "wheat",
				x: 5,
				y: 3
			},
			{
				name: "wheat",
				x: 5,
				y: 4
			},
			{
				name: "wheat",
				x: 5,
				y: 5
			},
			{
				name: "wheat",
				x: 5,
				y: 6
			},
			{
				name: "wheat",
				x: 6,
				y: 1
			},
			{
				name: "wheat",
				x: 6,
				y: 2
			},
			{
				name: "wheat",
				x: 6,
				y: 3
			},
			{
				name: "wheat",
				x: 6,
				y: 4
			},
			{
				name: "wheat",
				x: 6,
				y: 5
			},
			{
				name: "wheat",
				x: 6,
				y: 6
			},
			{
				name: "wheat",
				x: 7,
				y: 1
			},
			{
				name: "wheat",
				x: 7,
				y: 2
			},
			{
				name: "wheat",
				x: 7,
				y: 3
			},
			{
				name: "wheat",
				x: 7,
				y: 4
			},
			{
				name: "wheat",
				x: 7,
				y: 5
			},
			{
				name: "wheat",
				x: 7,
				y: 6
			},
			{
				name: "wheat",
				x: 8,
				y: 1
			},
			{
				name: "wheat",
				x: 8,
				y: 2
			},
			{
				name: "wheat",
				x: 8,
				y: 3
			},
			{
				name: "wheat",
				x: 8,
				y: 4
			},
			{
				name: "wheat",
				x: 8,
				y: 5
			},
			{
				name: "wheat",
				x: 8,
				y: 6
			},
			{
				name: "wheat",
				x: 9,
				y: 1
			},
			{
				name: "wheat",
				x: 9,
				y: 2
			},
			{
				name: "wheat",
				x: 9,
				y: 3
			},
			{
				name: "wheat",
				x: 9,
				y: 4
			},
			{
				name: "wheat",
				x: 9,
				y: 5
			},
			{
				name: "wheat",
				x: 9,
				y: 6
			},
			{
				name: "wheat",
				x: 4,
				y: 7
			},
			{
				name: "wheat",
				x: 9,
				y: 7
			},
			{
				name: "wheat",
				x: 5,
				y: 8
			},
			{
				name: "double_wooden_door",
				x: 16,
				y: 4
			},
			{
				name: "cooking_shop_sign",
				x: 19,
				y: 5
			}
		],
		npcs: [
			{
				name: "farmer",
				x: 15,
				y: 9
			},
			{
				name: "farmer",
				x: 13,
				y: 11
			}
		]
	},
	m1005_1001_inside: {
		ingameId: "m1005_1001_inside",
		displayName: "Everbrook Cooking Shop",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 11,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1005_1001"
			}
		],
		structures: [
			{
				name: "bed",
				x: 18,
				y: 5
			}
		],
		objects: [],
		npcs: [
			{
				name: "chef",
				x: 12,
				y: 7
			}
		]
	},
	m1006_1001: {
		ingameId: "m1006_1001",
		displayName: "Willow Forest",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1005_1001"
			},
			{
				x1: 23,
				y1: 7,
				x2: 23,
				y2: 9,
				destination: "m1007_1001"
			},
			{
				x1: 14,
				y1: 13,
				x2: 16,
				y2: 13,
				destination: "m1006_1000"
			}
		],
		structures: [],
		objects: [
			{
				name: "willow_tree",
				x: 5,
				y: 1
			},
			{
				name: "willow_tree",
				x: 11,
				y: 0
			},
			{
				name: "willow_tree",
				x: 17,
				y: 1
			}
		],
		npcs: [
			{
				name: "archer_goblin",
				x: 17,
				y: 9
			}
		]
	},
	m1006_1000: {
		ingameId: "m1006_1000",
		displayName: "Bridge",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 14,
				y1: 0,
				x2: 16,
				y2: 0,
				destination: "m1006_1001"
			},
			{
				x1: 14,
				y1: 13,
				x2: 16,
				y2: 13,
				destination: "m1006_999"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "beach_child",
				x: 7,
				y: 2
			}
		]
	},
	m1006_999: {
		ingameId: "m1006_999",
		displayName: "Beach",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 14,
				y1: 0,
				x2: 16,
				y2: 0,
				destination: "m1006_1000",
				ignoreDraw: false
			},
			{
				x1: 23,
				y1: 1,
				x2: 23,
				y2: 8,
				destination: "m1007_999",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "mangrove_tree",
				x: 14,
				y: 8
			},
			{
				name: "mangrove_tree",
				x: 17,
				y: 10
			},
			{
				name: "pile_of_sand",
				x: 3,
				y: 5
			}
		],
		npcs: [
			{
				name: "beach_child_2",
				x: 15,
				y: 6
			},
			{
				name: "beach_child_dig",
				x: 2,
				y: 5
			},
			{
				name: "beach_supervisor",
				x: 20,
				y: 2
			}
		]
	},
	m1007_999: {
		ingameId: "m1007_999",
		displayName: "Beach Quicksand",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 1,
				x2: 0,
				y2: 8,
				destination: "m1006_999",
				ignoreDraw: false
			},
			{
				x1: 23,
				y1: 4,
				x2: 23,
				y2: 6,
				destination: "m1008_999",
				ignoreDraw: false
			},
			{
				x1: 18,
				y1: 1,
				x2: 19,
				y2: 2,
				destination: "m1007_999_under1",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "mangrove_tree",
				x: 17,
				y: 9
			},
			{
				name: "quicksand",
				x: 18,
				y: 1
			}
		],
		npcs: [
			{
				name: "crab",
				x: 12,
				y: 4
			}
		]
	},
	m1008_999: {
		ingameId: "m1008_999",
		displayName: "Beach Docks",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 4,
				x2: 0,
				y2: 6,
				destination: "m1007_999",
				ignoreDraw: false
			},
			{
				x1: 12,
				y1: 9,
				x2: 14,
				y2: 9,
				destination: "m1008_990",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "mangrove_tree",
				x: 18,
				y: 4
			},
			{
				name: "sail_boat",
				x: 8,
				y: 6
			}
		],
		npcs: [
			{
				name: "dockhaven_captain",
				x: 15,
				y: 10
			}
		]
	},
	m1008_990: {
		ingameId: "m1008_990",
		displayName: "Dock Haven",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 8,
				y1: 7,
				x2: 10,
				y2: 7,
				destination: "m1008_999",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "water_enchantment_area",
				x: 16,
				y: 3
			},
			{
				name: "mangrove_tree",
				x: 20,
				y: 8
			},
			{
				name: "mangrove_tree",
				x: 2,
				y: 6
			},
			{
				name: "mangrove_tree",
				x: 0,
				y: 1
			},
			{
				name: "sail_boat",
				x: 4,
				y: 4
			}
		],
		npcs: [
			{
				name: "dockhaven_captain",
				x: 13,
				y: 9
			}
		]
	},
	m1007_999_under1: {
		ingameId: "m1007_999_under1",
		displayName: "Beach Cave",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 0,
				x2: 13,
				y2: 0,
				destination: "m1007_1000_under1",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "crab",
				x: 4,
				y: 5
			},
			{
				name: "crab",
				x: 19,
				y: 6
			},
			{
				name: "crab",
				x: 10,
				y: 6
			}
		]
	},
	m1007_1000_under1: {
		ingameId: "m1007_1000_under1",
		displayName: "Beach Cave Crabs",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1007_999_under1",
				ignoreDraw: false
			},
			{
				x1: 2,
				y1: 0,
				x2: 5,
				y2: 0,
				destination: "m1007_1001_under1",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "crab",
				x: 6,
				y: 4
			},
			{
				name: "crab",
				x: 14,
				y: 11
			},
			{
				name: "crab",
				x: 9,
				y: 10
			},
			{
				name: "crab",
				x: 3,
				y: 10
			},
			{
				name: "crab",
				x: 19,
				y: 4
			},
			{
				name: "crab",
				x: 16,
				y: 10
			},
			{
				name: "crab",
				x: 11,
				y: 11
			}
		]
	},
	m1007_1001_under1: {
		ingameId: "m1007_1001_under1",
		displayName: "Beach Cave Spiders",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 2,
				y1: 13,
				x2: 5,
				y2: 13,
				destination: "m1007_1000_under1",
				ignoreDraw: false
			},
			{
				x1: 18,
				y1: 0,
				x2: 21,
				y2: 0,
				destination: "m1007_1002_under1",
				ignoreDraw: false
			},
			{
				x1: 13,
				y1: 0,
				x2: 13,
				y2: 1,
				destination: "m1007_1001",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "silver_rock",
				x: 1,
				y: 5
			},
			{
				name: "silver_rock",
				x: 5,
				y: 6
			},
			{
				name: "silver_rock",
				x: 0,
				y: 9
			},
			{
				name: "gold_rock",
				x: 21,
				y: 7
			},
			{
				name: "gold_rock",
				x: 19,
				y: 11
			},
			{
				name: "gold_rock",
				x: 19,
				y: 7
			},
			{
				name: "sewer_exit_ladder",
				x: 13,
				y: 0
			}
		],
		npcs: [
			{
				name: "giant_spider",
				x: 13,
				y: 5
			},
			{
				name: "giant_spider",
				x: 13,
				y: 10
			}
		]
	},
	m1007_1002_under1: {
		ingameId: "m1007_1002_under1",
		displayName: "Beach Cave Ores",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 18,
				y1: 13,
				x2: 21,
				y2: 13,
				destination: "m1007_1001_under1",
				ignoreDraw: false
			},
			{
				x1: 15,
				y1: 0,
				x2: 19,
				y2: 0,
				destination: "m1007_1003_under1",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "giant_copper_rock",
				x: 2,
				y: 5
			},
			{
				name: "giant_iron_rock",
				x: 8,
				y: 3
			},
			{
				name: "iron_rock",
				x: 20,
				y: 8
			},
			{
				name: "iron_rock",
				x: 19,
				y: 11
			},
			{
				name: "iron_rock",
				x: 22,
				y: 12
			},
			{
				name: "iron_rock",
				x: 17,
				y: 12
			}
		],
		npcs: []
	},
	m1007_1003_under1: {
		ingameId: "m1007_1003_under1",
		displayName: "Beach Cave Hideout Entrance",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 15,
				y1: 13,
				x2: 19,
				y2: 13,
				destination: "m1007_1002_under1",
				ignoreDraw: false
			},
			{
				x1: 13,
				y1: 2,
				x2: 13,
				y2: 3,
				destination: "m1007_1003_thieves_hideout",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "wall_key",
				x: 6,
				y: 3
			},
			{
				name: "sewer_exit_ladder",
				x: 13,
				y: 2
			}
		],
		npcs: [
			{
				name: "thief",
				x: 18,
				y: 4
			}
		]
	},
	m1007_1001: {
		ingameId: "m1007_1001",
		displayName: "Forest Bear",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 17,
				y1: 0,
				x2: 18,
				y2: 0,
				destination: "m1007_1002"
			},
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 9,
				destination: "m1006_1001"
			},
			{
				x1: 7,
				y1: 13,
				x2: 17,
				y2: 13,
				destination: "m1007_1000"
			},
			{
				x1: 23,
				y1: 6,
				x2: 23,
				y2: 8,
				destination: "m1008_1001"
			}
		],
		structures: [],
		objects: [
			{
				name: "willow_tree",
				x: 6,
				y: 1
			},
			{
				name: "willow_tree",
				x: 12,
				y: 0
			},
			{
				name: "oak_tree",
				x: 19,
				y: 1
			}
		],
		npcs: [
			{
				name: "bear",
				x: 11,
				y: 8
			}
		]
	},
	m1007_1000: {
		ingameId: "m1007_1000",
		displayName: "Forest Maple",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 7,
				y1: 0,
				x2: 17,
				y2: 0,
				destination: "m1007_1001"
			}
		],
		structures: [],
		objects: [
			{
				name: "maple_tree",
				x: 1,
				y: 1
			},
			{
				name: "oak_tree",
				x: 2,
				y: 6
			},
			{
				name: "oak_tree",
				x: 7,
				y: 8
			},
			{
				name: "oak_tree",
				x: 17,
				y: 2
			},
			{
				name: "tree",
				x: 18,
				y: 8
			}
		],
		npcs: [
			{
				name: "bear",
				x: 9,
				y: 4
			},
			{
				name: "bear",
				x: 13,
				y: 3
			}
		]
	},
	m1007_1002: {
		ingameId: "m1007_1002",
		displayName: "Forest Thieves",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 17,
				y1: 13,
				x2: 18,
				y2: 13,
				destination: "m1007_1001"
			},
			{
				x1: 17,
				y1: 0,
				x2: 18,
				y2: 0,
				destination: "m1007_1003"
			}
		],
		structures: [],
		objects: [
			{
				name: "tree",
				x: 2,
				y: 1
			},
			{
				name: "tree",
				x: 0,
				y: 5
			},
			{
				name: "tree",
				x: 7,
				y: 1
			}
		],
		npcs: [
			{
				name: "thief_lumberjack_chop",
				x: 6,
				y: 4
			},
			{
				name: "thief",
				x: 11,
				y: 8
			},
			{
				name: "thief",
				x: 16,
				y: 5
			}
		]
	},
	m1007_1003: {
		ingameId: "m1007_1003",
		displayName: "Forest Hideout Entrance",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 7,
				y1: 2,
				x2: 7,
				y2: 2,
				destination: "m1007_1003_thieves_hideout",
				ignoreDraw: false
			},
			{
				x1: 17,
				y1: 13,
				x2: 18,
				y2: 13,
				destination: "m1007_1002"
			}
		],
		structures: [],
		objects: [
			{
				name: "trapdoor",
				x: 7,
				y: 2
			}
		],
		npcs: [
			{
				name: "thief",
				x: 12,
				y: 9
			},
			{
				name: "thief",
				x: 17,
				y: 6
			},
			{
				name: "thief",
				x: 3,
				y: 3
			},
			{
				name: "thief",
				x: 7,
				y: 7
			},
			{
				name: "great_thief",
				x: 10,
				y: 4
			},
			{
				name: "head_thief",
				x: 6,
				y: 2
			}
		]
	},
	m1007_1003_thieves_hideout: {
		ingameId: "m1007_1003_thieves_hideout",
		displayName: "Thieves Hideout",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 7,
				y1: 1,
				x2: 7,
				y2: 2,
				destination: "m1007_1003",
				ignoreDraw: false
			},
			{
				x1: 23,
				y1: 7,
				x2: 23,
				y2: 8,
				destination: "m1008_1003_thieves_hideout"
			}
		],
		structures: [
			{
				name: "bed",
				x: 15,
				y: 12
			},
			{
				name: "bed",
				x: 17,
				y: 12
			},
			{
				name: "bed",
				x: 19,
				y: 12
			},
			{
				name: "bed",
				x: 21,
				y: 12
			}
		],
		objects: [
			{
				name: "large_ladder",
				x: 7,
				y: 1
			},
		],
		npcs: [
			{
				name: "thief",
				x: 10,
				y: 4
			},
			{
				name: "thief",
				x: 14,
				y: 6
			},
			{
				name: "thief",
				x: 20,
				y: 5
			},
			{
				name: "retired_thief",
				x: 15,
				y: 2
			}
		]
	},
	m1008_1003_thieves_hideout: {
		ingameId: "m1008_1003_thieves_hideout",
		displayName: "Thieves Hideout Flags",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 8,
				destination: "m1007_1003_thieves_hideout",
				ignoreDraw: false
			},
			{
				x1: 18,
				y1: 5,
				x2: 18,
				y2: 5,
				destination: "m1008_1003_thieves_hideout_2",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "red_flag",
				x: 12,
				y: 0
			},
			{
				name: "red_flag",
				x: 10,
				y: 0
			},
			{
				name: "ladder",
				x: 18,
				y: 5
			},
			{
				name: "cast_iron_door",
				x: 11,
				y: 0
			}
		],
		npcs: [
			{
				name: "great_thief",
				x: 5,
				y: 5
			},
			{
				name: "great_thief",
				x: 17,
				y: 8
			}
		]
	},
	m1008_1003_thieves_hideout_2: {
		ingameId: "m1008_1003_thieves_hideout_2",
		displayName: "Thieves Hideout Hall",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 6,
				x2: 0,
				y2: 8,
				destination: "m1007_1003_thieves_hideout_2",
				ignoreDraw: false
			},
			{
				x1: 23,
				y1: 8,
				x2: 23,
				y2: 11,
				destination: "m1009_1003_thieves_hideout_2",
				ignoreDraw: false
			},
			{
				x1: 18,
				y1: 4,
				x2: 18,
				y2: 5,
				destination: "m1008_1003_thieves_hideout",
				ignoreDraw: false
			},
			{
				x1: 7,
				y1: 0,
				x2: 8,
				y2: 1,
				destination: "m1008_1004_thieves_hideout_2",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "large_ladder",
				x: 18,
				y: 4
			},
			{
				name: "wall_entrance",
				x: 7,
				y: 0
			}
		],
		npcs: [
			{
				name: "archer_thief",
				x: 10,
				y: 4
			},
			{
				name: "archer_thief",
				x: 14,
				y: 6
			},
			{
				name: "archer_thief",
				x: 18,
				y: 11
			},
			{
				name: "retired_thief",
				x: 6,
				y: 2
			}
		]
	},
	m1007_1003_thieves_hideout_2: {
		ingameId: "m1007_1003_thieves_hideout_2",
		displayName: "Thieves Hideout Hungry Thief",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 23,
				y1: 6,
				x2: 23,
				y2: 8,
				destination: "m1008_1003_thieves_hideout_2",
				ignoreDraw: false
			},
			{
				x1: 9,
				y1: 5,
				x2: 9,
				y2: 5,
				destination: "m1007_1003_thieves_hideout_3",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "ladder",
				x: 9,
				y: 5
			}
		],
		npcs: [
			{
				name: "bully_thief",
				x: 3,
				y: 5
			}
		]
	},
	m1007_1003_thieves_hideout_3: {
		"ingameId": "m1007_1003_thieves_hideout_3",
		"displayName": "Thieves Hideout Bullies",
		"height": 14,
		"width": 24,
		"paths": [
			{
				"x1": 9,
				"y1": 5,
				"x2": 9,
				"y2": 6,
				"destination": "m1007_1003_thieves_hideout_2",
				"ignoreDraw": false
			}
		],
		"structures": [],
		"objects": [
			{
				"name": "large_ladder",
				"x": 9,
				"y": 5
			},
			{
				"name": "barbed_wire",
				"x": 14,
				"y": 2
			},
			{
				"name": "barbed_wire",
				"x": 15,
				"y": 2
			},
			{
				"name": "barbed_wire",
				"x": 16,
				"y": 2
			},
			{
				"name": "barbed_wire",
				"x": 17,
				"y": 2
			}
		],
		"npcs": [
			{
				"name": "bully_thief",
				"x": 15,
				"y": 4
			},
			{
				"name": "bully_thief",
				"x": 3,
				"y": 8
			},
			{
				"name": "bully_thief",
				"x": 3,
				"y": 2
			},
			{
				"name": "bully_thief",
				"x": 21,
				"y": 10
			}
		]
	},
	m1009_1003_thieves_hideout_2: {
		ingameId: "m1009_1003_thieves_hideout_2",
		displayName: "Thieves Hideout Shops",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 8,
				x2: 0,
				y2: 11,
				destination: "m1008_1003_thieves_hideout_2",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "eel_fish_spot",
				x: 21,
				y: 12
			}
		],
		npcs: [
			{
				name: "thief_archer_shop",
				x: 6,
				y: 6
			},
			{
				name: "bank_thief",
				x: 17,
				y: 6
			}
		]
	},
	m1008_1004_thieves_hideout_2: {
		ingameId: "m1008_1004_thieves_hideout_2",
		displayName: "Thieves Hideout Demon",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 5,
				y1: 13,
				x2: 6,
				y2: 13,
				destination: "m1008_1003_thieves_hideout_2",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "chest",
				x: 13,
				y: 5
			}
		],
		npcs: [
			{
				name: "demon",
				x: 18,
				y: 4
			}
		]
	},
	m1008_1001: {
		ingameId: "m1008_1001",
		displayName: "Damage Enchanting Area",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 6,
				x2: 0,
				y2: 8,
				destination: "m1007_1001"
			},
			{
				x1: 10,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1008_1000"
			},
			{
				x1: 23,
				y1: 5,
				x2: 23,
				y2: 8,
				destination: "m1009_1001"
			}
		],
		structures: [
			{
				name: "damage1_enchantment_area",
				x: 6,
				y: 2
			}
		],
		objects: [
			{
				name: "fire",
				x: 8,
				y: 11
			},
			{
				name: "fire",
				x: 13,
				y: 10
			},
			{
				name: "fire",
				x: 15,
				y: 13
			}
		],
		npcs: [
			{
				name: "mage",
				x: 17,
				y: 5
			}
		]
	},
	m1008_1000: {
		ingameId: "m1008_1000",
		displayName: "Derranged Mage",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 0,
				x2: 13,
				y2: 0,
				destination: "m1008_1001",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "deranged_mage",
				x: 11,
				y: 6
			}
		]
	},
	m1009_1001: {
		ingameId: "m1009_1001",
		displayName: "Mystic Vale Guard",
		upperImg: true,
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 5,
				x2: 0,
				y2: 8,
				destination: "m1008_1001"
			},
			{
				x1: 15,
				y1: 0,
				x2: 18,
				y2: 0,
				destination: "m1009_1002"
			},
			{
				x1: 17,
				y1: 13,
				x2: 19,
				y2: 13,
				destination: "m1009_1000"
			},
			{
				x1: 9,
				y1: 3,
				x2: 9,
				y2: 4,
				destination: "m1009_1001_inside"
			}
		],
		structures: [],
		objects: [
			{
				name: "single_blue_door",
				x: 9,
				y: 3
			},
			{
				name: "magic_tree",
				x: 19,
				y: 5
			}
		],
		npcs: [
			{
				name: "mage",
				x: 12,
				y: 4
			},
			{
				name: "guard_mage",
				x: 14,
				y: 8
			}
		]
	},
	m1009_1001_inside: {
        "ingameId": "m1009_1001_inside",
		displayName: "Mystic Vale Locked House",
        "height": 14,
        "width": 24,
        "paths": [
            {
                "x1": 12,
                "y1": 13,
                "x2": 14,
                "y2": 13,
                "destination": "m1009_1001",
                "ignoreDraw": false
            }
        ],
        "structures": [],
        "objects": [
            {
                "name": "chest",
                "x": 13,
                "y": 6
            },
            {
                "name": "dead_mage",
                "x": 8,
                "y": 6
            },
            {
                "name": "damage_fire",
                "x": 8,
                "y": 8
            },
            {
                "name": "damage_fire",
                "x": 17,
                "y": 9
            }
        ],
        "npcs": []
    },
	m1009_1000: {
		ingameId: "m1009_1000",
		displayName: "Mystic Vale Graveyard",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 17,
				y1: 0,
				x2: 19,
				y2: 0,
				destination: "m1009_1001"
			},
			{
				x1: 22,
				y1: 12,
				x2: 22,
				y2: 12,
				destination: "m1009_1000_dug",
			}
		],
		structures: [],
		objects: [
			{
				name: "blue_broken_tombstone",
				x: 4,
				y: 4
			},
			{
				name: "blue_tombstone",
				x: 11,
				y: 4
			},
			{
				name: "blue_tombstone",
				x: 5,
				y: 7
			},
			{
				name: "blue_tombstone",
				x: 10,
				y: 7
			},
			{
				name: "magic_tree",
				x: 14,
				y: 2
			},
			{
				name: "magic_tree",
				x: 0,
				y: 7
			},
			{
				name: "dig_here",
				x: 22,
				y: 12
			},
		],
		npcs: [
			{
				name: "ghost",
				x: 9,
				y: 6
			},
			{
				name: "mage",
				x: 18,
				y: 3
			}
		]
	},
	m1009_1000_dug: {
        "ingameId": "m1009_1000_dug",
        "displayName": "",
        "height": 14,
        "width": 24,
        "paths": [
            {
                "x1": 8,
                "y1": 2,
                "x2": 8,
                "y2": 3,
                "destination": "m1009_1000",
                "ignoreDraw": false
            }
        ],
        "structures": [],
        "objects": [
            {
                "name": "sewer_exit_ladder",
                "x": 8,
                "y": 2
            },
            {
                "name": "mystic_gemstone_rock",
                "x": 14,
                "y": 5
            }
        ],
        "npcs": [
            {
                "name": "red_mage",
                "x": 15,
                "y": 9
            }
        ]
    },
	m1009_1002: {
		ingameId: "m1009_1002",
		displayName: "Mystic Vale",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 15,
				y1: 13,
				x2: 18,
				y2: 13,
				destination: "m1009_1001"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 11,
				destination: "m1010_1002"
			},
			{
				x1: 0,
				y1: 8,
				x2: 0,
				y2: 9,
				destination: "m1008_1002"
			},
			{
				x1: 10,
				y1: 5,
				x2: 11,
				y2: 6,
				destination: "m1009_1002_mayor",
				ignoreDraw: true
			},
			{
				x1: 19,
				y1: 6,
				x2: 19,
				y2: 7,
				destination: "m1009_1002_bank",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "blue_flag",
				x: 6,
				y: 5
			},
			{
				name: "double_blue_door",
				x: 10,
				y: 5
			},
			{
				name: "single_blue_door",
				x: 19,
				y: 6
			},
			{
				name: "bank_sign",
				x: 21,
				y: 7
			}
		],
		npcs: [
			{
				name: "mage",
				x: 14,
				y: 9
			}
		]
	},
	m1009_1002_mayor: {
		ingameId: "m1009_1002_mayor",
		displayName: "Mystic Vale Mayor House",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 14,
				y1: 13,
				x2: 17,
				y2: 13,
				destination: "m1009_1002"
			}
		],
		structures: [
			{
				name: "bed",
				x: 2,
				y: 3
			}
		],
		objects: [],
		npcs: [
			{
				name: "head_mage",
				x: 14,
				y: 6
			}
		]
	},
	m1009_1002_bank: {
		ingameId: "m1009_1002_bank",
		displayName: "Mystic Vale Bank",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1009_1002"
			}
		],
		structures: [],
		objects: [
			{
				name: "banker",
				x: 7,
				y: 4
			},
			{
				name: "banker",
				x: 9,
				y: 4
			},
			{
				name: "other_banker",
				x: 14,
				y: 4
			},
			{
				name: "other_banker",
				x: 16,
				y: 4
			}
		],
		npcs: []
	},
	m1008_1002: {
		ingameId: "m1008_1002",
		displayName: "Mystic Vale Orb Source",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 23,
				y1: 8,
				x2: 23,
				y2: 9,
				destination: "m1009_1002"
			}
		],
		structures: [
			{
				name: "unpowered_orb_source",
				x: 2,
				y: 2
			}
		],
		objects: [],
		npcs: [
			{
				name: "guard_mage",
				x: 13,
				y: 2
			},
			{
				name: "guard_mage",
				x: 17,
				y: 9
			},
			{
				name: "guard_mage",
				x: 20,
				y: 3
			}
		]
	},
	m1010_1002: {
		ingameId: "m1010_1002",
		displayName: "Mystic Vale Shops",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 20,
				y1: 4,
				x2: 20,
				y2: 4,
				destination: "m1010_1002_general_store"
			},
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 11,
				destination: "m1009_1002"
			},
			{
				x1: 23,
				y1: 10,
				x2: 23,
				y2: 12,
				destination: "m1011_1002"
			},
			{
				x1: 9,
				y1: 4,
				x2: 10,
				y2: 5,
				destination: "m1010_1002_magic_shop",
				ignoreDraw: true
			},
			{
				x1: 21,
				y1: 6,
				x2: 21,
				y2: 7,
				destination: "m1010_1002_general_store",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "chest",
				x: 18,
				y: 2
			},
			{
				name: "staff_sign",
				x: 7,
				y: 5
			},
			{
				name: "general_store_sign",
				x: 22,
				y: 7
			},
			{
				name: "double_blue_door",
				x: 9,
				y: 4
			},
			{
				name: "single_blue_door",
				x: 21,
				y: 6
			}
		],
		npcs: [
			{
				name: "guard_mage",
				x: 18,
				y: 11
			}
		]
	},
	m1010_1002_magic_shop: {
		ingameId: "m1010_1002_magic_shop",
		displayName: "Mystic Vale Magic Shop",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1010_1002"
			}
		],
		structures: [
			{
				name: "bed",
				x: 16,
				y: 6
			}
		],
		objects: [],
		npcs: [
			{
				name: "mage",
				x: 11,
				y: 7
			}
		]
	},
	m1010_1002_general_store: {
		ingameId: "m1010_1002_general_store",
		displayName: "Mystic Vale General Store",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 19,
				y1: 0,
				x2: 19,
				y2: 0,
				destination: "m1010_1002"
			},
			{
				x1: 9,
				y1: 13,
				x2: 9,
				y2: 13,
				destination: "m1010_1002"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "general_store_owner",
				x: 12,
				y: 8
			}
		]
	},
	m1011_1002: {
		ingameId: "m1011_1002",
		displayName: "Mystic Vale Field",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1010_1002"
			},
			{
				x1: 23,
				y1: 7,
				x2: 23,
				y2: 9,
				destination: "m1012_1002"
			},
			{
				x1: 11,
				y1: 8,
				x2: 11,
				y2: 8,
				destination: "m1011_1002_under"
			}
		],
		structures: [],
		objects: [
			{
				name: "ladder",
				x: 11,
				y: 8
			}
		],
		npcs: [
			{
				name: "mage",
				x: 17,
				y: 4
			}
		]
	},
	m1011_1002_under: {
		ingameId: "m1011_1002_under",
		displayName: "Mystic Vale Farming",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 10,
				x2: 0,
				y2: 12,
				destination: "m1010_1002"
			}
		],
		structures: [
			{
				name: "farming_none",
				x: 9,
				y: 0
			}
		],
		objects: [
			{
				name: "large_ladder",
				x: 11,
				y: 8
			}
		],
		npcs: [
			{
				name: "farm_mage",
				x: 18,
				y: 8
			}
		]
	},
	m1012_1002: {
		ingameId: "m1012_1002",
		displayName: "Mystic Vale Mage Barrier",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 7,
				x2: 0,
				y2: 9,
				destination: "m1011_1002"
			},
			{
				x1: 23,
				y1: 6,
				x2: 23,
				y2: 8,
				destination: "m1013_1002"
			}
		],
		structures: [],
		objects: [
			{
				name: "blue_flag",
				x: 4,
				y: 3
			},
			{
				name: "blue_flag",
				x: 4,
				y: 7
			},
			{
				name: "magic_tree",
				x: 12,
				y: 1
			},
			{
				name: "magic_tree",
				x: 18,
				y: 9
			}
		],
		npcs: [
			{
				name: "guard_mage",
				x: 6,
				y: 0
			},
			{
				name: "guard_mage",
				x: 6,
				y: 1
			},
			{
				name: "guard_mage",
				x: 6,
				y: 2
			},
			{
				name: "guard_mage",
				x: 6,
				y: 3
			},
			{
				name: "guard_mage",
				x: 6,
				y: 4
			},
			{
				name: "guard_mage",
				x: 6,
				y: 5
			},
			{
				name: "guard_mage",
				x: 6,
				y: 6
			},
			{
				name: "guard_mage",
				x: 6,
				y: 7
			},
			{
				name: "guard_mage",
				x: 6,
				y: 8
			},
			{
				name: "guard_mage",
				x: 6,
				y: 9
			},
			{
				name: "guard_mage",
				x: 6,
				y: 10
			},
			{
				name: "guard_mage",
				x: 6,
				y: 11
			},
			{
				name: "guard_mage",
				x: 6,
				y: 12
			},
			{
				name: "guard_mage",
				x: 6,
				y: 13
			}
		]
	},
	m1013_1002: {
		ingameId: "m1013_1002",
		displayName: "Mystic Vale Red Mages",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 6,
				x2: 0,
				y2: 8,
				destination: "m1012_1002"
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "red_mage",
				x: 8,
				y: 2
			},
			{
				name: "red_mage",
				x: 14,
				y: 7
			},
			{
				name: "red_mage",
				x: 19,
				y: 2
			}
		]
	},
	m1000_1100: {
		ingameId: "m1000_1100",
		displayName: "Jungle",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 14,
				y1: 0,
				x2: 16,
				y2: 0,
				destination: "m1000_1101",
				ignoreDraw: false
			},
			{
				x1: 6,
				y1: 9,
				x2: 9,
				y2: 10,
				destination: "m1001_1002",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "row_boat",
				x: 6,
				y: 8
			},
			{
				name: "tuna_fish_spot",
				x: 19,
				y: 12
			},
			{
				name: "tuna_fish_spot",
				x: 23,
				y: 11
			}
		],
		npcs: [
			{
				name: "ned",
				x: 8,
				y: 7
			}
		]
	},
	m1000_1101: {
		ingameId: "m1000_1101",
		displayName: "Jungle Beetles",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 14,
				y1: 13,
				x2: 16,
				y2: 13,
				destination: "m1000_1100",
				ignoreDraw: false
			},
			{
				x1: 11,
				y1: 0,
				x2: 13,
				y2: 0,
				destination: "m1000_1102",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "bamboo_tree",
				x: 1,
				y: 1
			},
			{
				name: "bamboo_tree",
				x: 18,
				y: 5
			}
		],
		npcs: [
			{
				name: "beetle",
				x: 8,
				y: 7
			},
			{
				name: "beetle",
				x: 9,
				y: 1
			},
			{
				name: "beetle",
				x: 14,
				y: 7
			}
		]
	},
	m1000_1102: {
		ingameId: "m1000_1102",
		displayName: "Jungle Baby Thief",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 13,
				y1: 0,
				x2: 15,
				y2: 0,
				destination: "m1000_1103",
				ignoreDraw: false
			},
			{
				x1: 11,
				y1: 13,
				x2: 13,
				y2: 13,
				destination: "m1000_1101",
				ignoreDraw: false
			},
			{
				x1: 23,
				y1: 0,
				x2: 23,
				y2: 2,
				destination: "m1001_1102",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "bamboo_tree",
				x: 1,
				y: 2
			},
			{
				name: "bamboo_tree",
				x: 0,
				y: 4
			},
			{
				name: "bamboo_tree",
				x: 7,
				y: 2
			},
			{
				name: "bamboo_tree",
				x: 0,
				y: 7
			},
			{
				name: "bamboo_tree",
				x: 5,
				y: 1
			},
			{
				name: "bamboo_tree",
				x: 18,
				y: 4
			},
			{
				name: "sugarcane",
				x: 20,
				y: 3
			},
			{
				name: "sugarcane",
				x: 21,
				y: 3
			},
			{
				name: "sugarcane",
				x: 22,
				y: 3
			}
		],
		npcs: [
			{
				name: "baby_thief",
				x: 13,
				y: 8
			}
		]
	},
	m1001_1102: {
		ingameId: "m1001_1102",
		displayName: "Jungle Sugarcane",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 0,
				y1: 0,
				x2: 0,
				y2: 2,
				destination: "m1000_1102",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "bamboo_tree",
				x: 4,
				y: 8
			},
			{
				name: "bamboo_tree",
				x: 5,
				y: 9
			},
			{
				name: "sugarcane",
				x: 6,
				y: 3
			},
			{
				name: "sugarcane",
				x: 8,
				y: 3
			},
			{
				name: "sugarcane",
				x: 15,
				y: 6
			},
			{
				name: "sugarcane",
				x: 17,
				y: 6
			},
			{
				name: "sugarcane",
				x: 18,
				y: 6
			},
			{
				name: "sugarcane",
				x: 19,
				y: 6
			},
			{
				name: "sugarcane",
				x: 1,
				y: 7
			},
			{
				name: "sugarcane",
				x: 17,
				y: 8
			}
		],
		npcs: [
			{
				name: "gorilla",
				x: 14,
				y: 11
			},
			{
				name: "trible_fishermen",
				x: 16,
				y: 2
			}
		]
	},
	m1000_1103: {
		ingameId: "m1000_1103",
		displayName: "Jungle Tigers",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 13,
				y1: 13,
				x2: 15,
				y2: 13,
				destination: "m1000_1102",
				ignoreDraw: false
			},
			{
				x1: 10,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1000_1104",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [],
		npcs: [
			{
				name: "tiger",
				x: 11,
				y: 5
			},
			{
				name: "tiger",
				x: 11,
				y: 7
			},
			{
				name: "tiger",
				x: 20,
				y: 3
			}
		]
	},
	m1000_1104: {
		ingameId: "m1000_1104",
		displayName: "Jungle Enchantment Area",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1103",
				ignoreDraw: false
			},
			{
				x1: 10,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1000_1105",
				ignoreDraw: false
			}
		],
		structures: [
			{
				name: "grass_enchantment_area",
				x: 10,
				y: 3
			}
		],
		objects: [],
		npcs: []
	},
	m1000_1105: {
		ingameId: "m1000_1105",
		displayName: "Jungle Sign",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1104",
				ignoreDraw: false
			},
			{
				x1: 10,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1000_1106",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "general_sign",
				x: 7,
				y: 2
			}
		],
		npcs: []
	},
	m1000_1106: {
		ingameId: "m1000_1106",
		displayName: "Jungle Maze",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1105",
				ignoreDraw: false
			},
			{
				x1: 0,
				y1: 4,
				x2: 0,
				y2: 6,
				destination: "m1000_1106",
				ignoreDraw: false
			},
			{
				x1: 23,
				y1: 4,
				x2: 23,
				y2: 6,
				destination: "m1000_1106",
				ignoreDraw: false
			},
			{
				x1: 9,
				y1: 0,
				x2: 11,
				y2: 0,
				destination: "m1000_1107",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "jungle_torch_up",
				x: 10,
				y: 3
			}
		],
		npcs: []
	},
	m1000_1107: {
		ingameId: "m1000_1107",
		displayName: "Omboko Entrance",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1106",
				ignoreDraw: false
			},
			{
				x1: 10,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1000_1108",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "jungle_torch_up",
				x: 8,
				y: 0
			},
			{
				name: "jungle_torch_up",
				x: 13,
				y: 0
			}
		],
		npcs: [
			{
				name: "triblemen",
				x: 15,
				y: 4
			}
		]
	},
	m1000_1108: {
		ingameId: "m1000_1108",
		displayName: "Omboko Bondfire",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1000_1109",
				ignoreDraw: false
			},
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1107",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "bondfire_off",
				x: 4,
				y: 4
			}
		],
		npcs: [
			{
				name: "triblemen",
				x: 13,
				y: 5
			},
			{
				name: "triblemen",
				x: 10,
				y: 6
			},
			{
				name: "triblemen",
				x: 2,
				y: 7
			},
			{
				name: "triblemen",
				x: 5,
				y: 1
			}
		]
	},
	m1000_1109: {
		ingameId: "m1000_1109",
		displayName: "Omboko Center",
		upperImg: true,
		height: 14,
		width: 24,
		paths: [
			{
				x1: 10,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1108",
				ignoreDraw: false
			},
			{
				x1: 9,
				y1: 0,
				x2: 12,
				y2: 0,
				destination: "m1000_1110",
				ignoreDraw: false
			},
			{
				x1: 0,
				y1: 5,
				x2: 0,
				y2: 8,
				destination: "m999_1109",
				ignoreDraw: false
			},
			{
				x1: 17,
				y1: 6,
				x2: 17,
				y2: 7,
				destination: "m1000_1109_bank",
				ignoreDraw: true
			}
		],
		structures: [],
		objects: [
			{
				name: "jungle_torch_up",
				x: 2,
				y: 2
			},
			{
				name: "jungle_torch_up",
				x: 21,
				y: 9
			},
			{
				name: "damage_fire",
				x: 9,
				y: 5
			},
			{
				name: "white_flag",
				x: 20,
				y: 6
			},
			{
				name: "bank_sign",
				x: 21,
				y: 6
			},
			{
				name: "single_entrance_hole",
				x: 17,
				y: 6
			}
		],
		npcs: [
			{
				name: "triblemen",
				x: 8,
				y: 4
			},
			{
				name: "gorilla",
				x: 5,
				y: 1
			},
			{
				name: "triblemen",
				x: 18,
				y: 10
			}
		]
	},
	m1000_1109_bank: {
		ingameId: "m1000_1109_bank",
		displayName: "Omboko Bank",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 9,
				y1: 13,
				x2: 12,
				y2: 13,
				destination: "m1000_1109",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "trible_banker",
				x: 7,
				y: 4
			},
			{
				name: "trible_banker",
				x: 9,
				y: 4
			},
			{
				name: "other_trible_banker",
				x: 14,
				y: 4
			},
			{
				name: "other_trible_banker",
				x: 12,
				y: 4
			}
		],
		npcs: []
	},
	m999_1109: {
		ingameId: "m999_1109",
		displayName: "Omboko Fire Spirit",
		height: 14,
		width: 24,
		paths: [
			{
				x1: 23,
				y1: 5,
				x2: 23,
				y2: 8,
				destination: "m1000_1109",
				ignoreDraw: false
			}
		],
		structures: [],
		objects: [
			{
				name: "jungle_torch_up",
				x: 5,
				y: 2
			},
			{
				name: "jungle_torch_up",
				x: 13,
				y: 2
			},
			{
				name: "jungle_torch_up",
				x: 5,
				y: 6
			},
			{
				name: "jungle_torch_up",
				x: 13,
				y: 6
			}
		],
		npcs: [
			{
				name: "gorilla",
				x: 2,
				y: 1
			},
			{
				name: "gorilla",
				x: 2,
				y: 4
			},
			{
				name: "gorilla",
				x: 2,
				y: 7
			},
			{
				name: "fire_spirit",
				x: 9,
				y: 4
			}
		]
	},
	m1000_1110: {
		"ingameId": "m1000_1110",
		"displayName": "Omboko North",
		"height": 14,
		"width": 24,
		"paths": [
			{
				"x1": 9,
				"y1": 13,
				"x2": 12,
				"y2": 13,
				"destination": "m1000_1109",
				"ignoreDraw": false
			},
			{
				"x1": 23,
				"y1": 6,
				"x2": 23,
				"y2": 8,
				"destination": "m1001_1110",
				"ignoreDraw": false
			},
			{
				"x1": 7,
				"y1": 4,
				"x2": 7,
				"y2": 5,
				"destination": "m1000_1110_shop",
				"ignoreDraw": true
			}
		],
		"structures": [],
		"objects": [
			{
				"name": "bamboo_bed",
				"x": 4,
				"y": 4
			},
			{
				"name": "bamboo_tree",
				"x": 13,
				"y": 0
			},
			{
				"name": "bamboo_tree",
				"x": 0,
				"y": 0
			},
			{
				"name": "single_entrance_hole",
				"x": 7,
				"y": 4
			}
		],
		"npcs": [
			{
				"name": "gorilla",
				"x": 17,
				"y": 7
			}
		]
	},
	m1000_1110_shop: {
		"ingameId": "m1000_1110_shop",
		"displayName": "Omboko Shop",
		"height": 14,
		"width": 24,
		"paths": [
			{
				"x1": 9,
				"y1": 13,
				"x2": 12,
				"y2": 13,
				"destination": "m1000_1110",
				"ignoreDraw": false
			}
		],
		"structures": [],
		"objects": [],
		"npcs": [
			{
				"name": "tribleman_shop",
				"x": 8,
				"y": 5
			},
			{
				"name": "tribleman_shop",
				"x": 12,
				"y": 6
			},
			{
				"name": "gorilla",
				"x": 11,
				"y": 3
			}
		]
	},
	m1001_1110: {
		"ingameId": "m1001_1110",
		"displayName": "Omboko Graveyard",
		"height": 14,
		"width": 24,
		"paths": [
			{
				"x1": 0,
				"y1": 6,
				"x2": 0,
				"y2": 8,
				"destination": "m1000_1110",
				"ignoreDraw": false
			},
			{
				"x1": 3,
				"y1": 0,
				"x2": 4,
				"y2": 0,
				"destination": "m1001_1111",
				"ignoreDraw": false
			}
		],
		"structures": [],
		"objects": [
			{
				"name": "jungle_cross",
				"x": 12,
				"y": 4
			},
			{
				"name": "jungle_cross",
				"x": 14,
				"y": 4
			},
			{
				"name": "jungle_cross",
				"x": 16,
				"y": 4
			},
			{
				"name": "jungle_cross",
				"x": 18,
				"y": 4
			},
			{
				"name": "jungle_cross",
				"x": 20,
				"y": 4
			},
			{
				"name": "jungle_cross",
				"x": 13,
				"y": 6
			},
			{
				"name": "jungle_cross",
				"x": 15,
				"y": 6
			},
			{
				"name": "jungle_cross",
				"x": 17,
				"y": 6
			},
			{
				"name": "jungle_cross",
				"x": 19,
				"y": 6
			},
			{
				"name": "jungle_cross",
				"x": 21,
				"y": 6
			},
			{
				"name": "jungle_cross",
				"x": 12,
				"y": 8
			},
			{
				"name": "jungle_cross",
				"x": 14,
				"y": 8
			},
			{
				"name": "jungle_cross",
				"x": 16,
				"y": 8
			},
			{
				"name": "jungle_cross",
				"x": 18,
				"y": 8
			},
			{
				"name": "jungle_cross",
				"x": 20,
				"y": 8
			}
		],
		"npcs": [
			{
				"name": "monk",
				"x": 9,
				"y": 5
			}
		]
	},
	m1001_1111: {
		"ingameId": "m1001_1111",
		"displayName": "Omboko Farming",
		"height": 14,
		"width": 24,
		"paths": [
			{
				"x1": 3,
				"y1": 13,
				"x2": 4,
				"y2": 13,
				"destination": "m1001_1110",
				"ignoreDraw": false
			}
		],
		"structures": [],
		"objects": [
			{
				"name": "farming_none",
				"x": 3,
				"y": 0
			},
			{
				"name": "piranha_fish_spot",
				"x": 13,
				"y": 6
			}
		],
		"npcs": []
	}
}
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
			document.querySelector("#areasList button")?.click()
			return
		}
	}
	
	changeMap("m1002_1001");
}

window.addEventListener("load",()=>{
	initInteractiveMap()
})