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
		label: "Iron Rock",
		description: "",
		itemPage: "Iron Ore"
	},
	silver_rock: {
		label: "Silver Rock",
		description: "",
		itemPage: "Silver Ore"
	},
	gold_rock: {
		label: "Gold Rock",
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
		label: "Tree",
		description: "",
		itemPage: "Tree",
		width: 256,
		height: 320,
		upper: true,
		shadow: true
	},
	oak_tree: {
		label: "Oak Tree",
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
		label: "Maple Tree",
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
		shadow: true,
		structure: true
	},
	anvil: {
		label: "Anvil",
		description: "",
		itemPage: "Anvil",
		structure: true
	},
	bed: {
		label: "Bed",
		description: "",
		itemPage: "Bed",
		width: 64,
		height: 128,
		structure: true
	},
	bamboo_bed: {
		label: "Bamboo Bed",
		description: "",
		itemPage: "Bed",
		width: 64,
		height: 128,
		structure: true
	},
	farming_none: {
		label: "Farming Patch",
		description: "",
		itemPage: "Farming",
		width: 320,
		height: 384,
		structure: true
	},
	well: {
		label: "Well",
		description: "",
		itemPage: "Well",
		width: 128,
		height: 128,
		structure: true
	},
	pile_of_sand: {
		label: "Pile Of Sand",
		description: "",
		itemPage: "",
		width: 192,
		height: 128,
		structure: true
	},
	unpowered_orb_source: {
		label: "Unpowered Orb Source",
		description: "",
		itemPage: "",
		width: 256,
		height: 384,
		structure: true
	},
	damage1_enchantment_area: {
		label: "Damage Enchantment Area",
		description: "",
		itemPage: "",
		width: 256,
		height: 256,
		structure: true
	},
	grass_enchantment_area: {
		label: "Grass Enchantment Area",
		description: "",
		itemPage: "",
		width: 256,
		height: 256,
		structure: true
	},
	water_enchantment_area: {
		label: "Water Enchantment Area",
		description: "",
		itemPage: "",
		width: 256,
		height: 256,
		structure: true
	},
	bondfire_off: {
		label: "Bondfire",
		description: "",
		itemPage: "Bondfire",
		width: 320,
		height: 320,
		structure: true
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
		label: "Hay Cube",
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
	fake_player: {
		label: "Fake Player",
		description: "",
		itemPage: "",
		height: 128,
		url: "https://flatmmo.wiki/images/1/1b/Fake_player.png"
	}
}