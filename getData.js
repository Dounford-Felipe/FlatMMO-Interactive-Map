WikiMaps = []

function getAreaData() {
    area = {
        ingameId: current_map,
        displayName: "",
		height: 14,
		width: 24,
		paths: [],
        structures: [],
        objects: [],
        npcs: []
    }
    if (maps[current_map].upper_image) {
        area.upperImg = true;
    }

    map_objects.forEach(obj=>{
        area.objects.push({
            name: obj.name,
            x: obj.x,
            y: obj.y
        })
    })
    for (npc in npcs) {
        area.npcs.push({
            name: npcs[npc].name,
            x: parseInt(npcs[npc].x),
            y: parseInt(npcs[npc].y) - 1
        })
    }

    let current = [0,0,0,0]
    teleport_tiles.forEach((path, index)=>{
        if(current[2] === path.x - 1 || current[3] === path.y - 1) {
            current[2] = path.x;
            current[3] = path.y;
        } else {
            if (index !== 0) {
                area.paths.push({
                    x1: current[0],
                    y1: current[1],
                    x2: current[2],
                    y2: current[3],
                    destination: "",
                    ignoreDraw: false
                })
            }
            current[0] = path.x;
            current[1] = path.y;
            current[2] = path.x;
            current[3] = path.y;
        }    
    })
    area.paths.push({
        x1: current[0],
        y1: current[1],
        x2: current[2],
        y2: current[3],
        destination: "",
        ignoreDraw: false
    })
    WikiMaps.push(area)
}