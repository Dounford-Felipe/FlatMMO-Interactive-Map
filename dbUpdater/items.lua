edb = require("Module:Enemies_DB")
u = require("Module:Util")

local p = {}
function p.dropped_from_table(name)
    local enemies = {}
    for _, e in ipairs(edb) do
        for _, loot in ipairs(e[9]) do
            if loot[1] == name then
                table.insert(enemies, {e[1], (e[11] and e[11] or e[1]), loot[2], loot[3], loot[4], loot[5]})
            end
        end
    end
    local result = [[
{| class="wikitable"
! Enemy
! Drop Chance
! Amount
]]
    for _, e in ipairs(enemies) do
        result = result .. [[
|- class="]] .. u.r(e[5]) .. [["
|]] .. '[[File: ' .. e[2] .. '.png|35px|link=' .. u.formatName(e[1]) .. [=[]]
[[]=] .. u.formatName(e[1]) .. ']]' .. [[
 
|]] .. (e[5] == 1 and "Always" or "1/" .. e[5] ) .. (e[6] and '*' or '') .. [[
    
|]] .. (e[3] == e[4] and u.c(e[3]) or u.c(e[3]) .. ' - ' .. u.c(e[4])) .. [[
 
]]
    end
    return result .. '|}'
end

function p.dropped(frame)
    return mw.getCurrentFrame():preprocess(p.dropped_from_table(string.lower(frame.args[1] or frame:getParent():getTitle()):gsub(" ", "_")))
end

return p