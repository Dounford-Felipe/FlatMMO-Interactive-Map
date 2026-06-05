u = require("Module:Util");
lt = require("Module:Loot_Table");
edb = require("Module:Enemies_DB");
-- Format: {Name, Area, Damage, Accuracy, Defence, Magic Defence, HP, Weakness, {Loot1,Loot2}, Is Boss(optional), Image Path(optional)}
local p = {};

function p.get_enemy_from_name(name)
    for _, e in ipairs(edb) do
        if u.formatName(e[1]) == name then
            return e
        end
    end
    return nil
end

function p.enemy_table(enemy)
    if type(enemy) ~= "table" then
        enemy = p.get_enemy_from_name(enemy)
    end
    if enemy == nil or next(enemy[9]) == nil then
        return ''
    end
    return lt.lt(enemy[1],enemy[9])
end

function p.enemy_stats(name)
    local enemy = nil
    if type(name) == 'table' then
        enemy = name
    else
        enemy = p.get_enemy_from_name(name)
    end
	return [[{{{!}} class="article-table"
! ]] .. (enemy[10] == true and "☠️Enemy☠️" or "Enemy") .. [=[

![[File:health.png{{!}}20px{{!}}link=]] Health
![[File:damage.png{{!}}20px{{!}}link=]] Damage
![[File:accuracy.png{{!}}20px{{!}}link=]] Accuracy
![[File:defence.png{{!}}20px{{!}}link=]] Defense
![[File:magic_defence.png{{!}}20px{{!}}link=]] Magic Defense
![[File:weapon_type.png{{!}}20px{{!}}link=]]  Weakness
{{!}}-
{{!}} [[File: ]=] .. (enemy[11] and enemy[11] or (enemy[1] .. '.png')) .. [[{{!}}100x100px{{!}}link=]] .. u.formatName(enemy[1]) .. ']]\n[['.. u.formatName(enemy[1]) .. [=[]]

{{!}}]=] .. enemy[7] .. [[

{{!}}]] .. enemy[3] .. [[

{{!}}]] .. enemy[4] .. [[

{{!}}]] .. enemy[5] .. [[

{{!}}]] .. enemy[6] .. [[

{{!}}]] .. u.formatName(enemy[8]) .. [[

{{!}}}

]] .. p.enemy_table(enemy)
end

function p.enemy_zone_tabber(areaEnemies)
    local enemies = {}
    local tabs = {}
    if type(areaEnemies) == 'string' then
        for _, enemy in ipairs(edb) do
            if enemy[2] == areaEnemies then
                table.insert(enemies, enemy)
            end
        end
    else
        enemies = areaEnemies
    end
    for i, e in ipairs(enemies) do
        local tab = {}
        tab.label = "[[File:" .. e[1] .. ".png|25x25px|link{{!!}}]] " .. u.formatName(e[1]);
        tab.content = p.enemy_stats(e):gsub('|', '{{!}}');
        table.insert(tabs, tab)
    end
    return mw.ext.tabber.render(tabs)
end 

function p.enemy_all_tabber()
    local areas = {}
    local result = "<tabber>"
    for _, e in ipairs(edb) do
        if areas[e[2]] == nil then
            areas[e[2]] = {}
        end
        table.insert(areas[e[2]], e)
    end
	for a, e in pairs(areas) do
        result = result .. "|-|" .. a .. "=" .. p.enemy_zone_tabber(e)
    end
    return result .. "</tabber>"
end

function p.enemy_weakness_tabber(weakEnemies)
    local enemies = {}
    local tabs = {}
    if type(weakEnemies) == 'string' then
        for _, enemy in ipairs(edb) do
            if enemy[8] == weakEnemies then
                table.insert(enemies, enemy)
            end
        end
    else
        enemies = weakEnemies
    end
    for i, e in ipairs(enemies) do
        local tab = {}
        tab.label = "[[File:" .. e[1] .. ".png|25x25px|link{{!!}}]] " .. u.formatName(e[1]);
        tab.content = p.enemy_stats(e):gsub('|', '{{!}}');
        table.insert(tabs, tab)
    end
    return mw.ext.tabber.render(tabs)
end 

function p.enemy_all_weakness_tabber()
    local weakness = {}
    local result = "<tabber>"
    for _, e in ipairs(edb) do
        if weakness[e[8]] == nil then
            weakness[e[8]] = {}
        end
        table.insert(weakness[e[8]], e)
    end
	for w, e in pairs(weakness) do
        result = result .. "|-|" .. u.formatName(w) .. "=" .. p.enemy_weakness_tabber(e)
    end
    return result .. "</tabber>"
end

function p.enemy_page_before(name)
    local enemy = nil
    if type(name) == 'table' then
        enemy = name
        name = u.formatName(name[1])
    else
        for _, e in ipairs(edb) do
            if u.formatName(e[1]) == name then
                enemy = e
                break
            end
        end
    end
    local hitDef = enemy[5] ~= 0 and enemy[5] or enemy[6] ~= 0 and enemy[6] or -1
    local hitAcc = enemy[4] ~= 0 and enemy[4] or -1
    return [[
{{Infobox Enemies
| title= ]] .. u.formatName(enemy[1]) .. [[
| image= ]] .. (enemy[11] and enemy[11] or (enemy[1] .. '.png'))  .. [[
| imagewidth= 90
| health= ]] .. enemy[7] .. [[
| accuracy= ]] .. enemy[4] .. [[
| damage= ]] .. enemy[3] .. [[
| defence= ]] .. enemy[5] .. [[
| magicDefence= ]] .. enemy[6] .. [[
| weakness= ]] .. enemy[8] .. [[
| hitChance = {{HitChance|0|]] .. hitDef ..[[}}
| enemyHit = {{HitChance|]] .. hitAcc ..[[|0}}
}}]]
end
function p.enemy_page_after(name)
    local enemy = nil
    if type(name) == 'table' then
        enemy = name
    else
        enemy = p.get_enemy_from_name(name)
    end
    return [[{{Navbox Enemies}}
]] .. (enemy[2] and '[[Category:' .. enemy[2] .. ']]' or "") .. (enemy[8] ~= "none" and "[[Category:Enemies Weak to " .. u.formatName(enemy[8]) .. "]][[Category:Enemies with Weakness]]" or "") .. '[[Category:Enemies]]' .. [[
]]
end

-- Infobox
function p.tepb(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_page_before(frame.args[1] or frame:getParent():getTitle()))
end
-- Loot Table
function p.tet(frame)
    return mw.getCurrentFrame():preprocess("\n= Loot =\n" .. p.enemy_table(frame.args[1] or frame:getParent():getTitle()))
end
--Category and navbox
function p.tepa(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_page_after(frame.args[1] or frame:getParent():getTitle()))
end
--stats
function p.tes(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_stats(frame.args[1] or frame:getParent():getTitle()))
end

--Area
function p.ta(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_zone_tabber(frame.args[1] or frame:getParent():getTitle()))
end

--All Areas
function p.taa()
    return mw.getCurrentFrame():preprocess(p.enemy_all_tabber())
end

--Weakness
function p.tw(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_weakness_tabber(string.lower(frame.args[1] or frame:getParent():getTitle())))
end

--All Weakness
function p.taw()
    return mw.getCurrentFrame():preprocess(p.enemy_all_weakness_tabber())
end

u = require("Module:Util");
lt = require("Module:Loot_Table");
edb = require("Module:Enemies_DB");
-- Format: {Name, Area, Damage, Accuracy, Defence, Magic Defence, HP, Weakness, {Loot1,Loot2}, Is Boss(optional), Image Path(optional)}
local p = {};

function p.get_enemy_from_name(name)
    for _, e in ipairs(edb) do
        if u.formatName(e[1]) == name then
            return e
        end
    end
    return nil
end

function p.enemy_table(enemy)
    if type(enemy) ~= "table" then
        enemy = p.get_enemy_from_name(enemy)
    end
    if enemy == nil or next(enemy[9]) == nil then
        return ''
    end
    return lt.lt(enemy[1],enemy[9])
end

function p.enemy_stats(name)
    local enemy = nil
    if type(name) == 'table' then
        enemy = name
    else
        enemy = p.get_enemy_from_name(name)
    end
	return [[{{{!}} class="article-table"
! ]] .. (enemy[10] == true and "☠️Enemy☠️" or "Enemy") .. [=[

![[File:health.png{{!}}20px{{!}}link=]] Health
![[File:damage.png{{!}}20px{{!}}link=]] Damage
![[File:accuracy.png{{!}}20px{{!}}link=]] Accuracy
![[File:defence.png{{!}}20px{{!}}link=]] Defense
![[File:magic_defence.png{{!}}20px{{!}}link=]] Magic Defense
![[File:weapon_type.png{{!}}20px{{!}}link=]]  Weakness
{{!}}-
{{!}} [[File: ]=] .. (enemy[11] and enemy[11] or (enemy[1] .. '.png')) .. [[{{!}}100x100px{{!}}link=]] .. u.formatName(enemy[1]) .. ']]\n[['.. u.formatName(enemy[1]) .. [=[]]

{{!}}]=] .. enemy[7] .. [[

{{!}}]] .. enemy[3] .. [[

{{!}}]] .. enemy[4] .. [[

{{!}}]] .. enemy[5] .. [[

{{!}}]] .. enemy[6] .. [[

{{!}}]] .. u.formatName(enemy[8]) .. [[

{{!}}}

]] .. p.enemy_table(enemy)
end

function p.enemy_zone_tabber(areaEnemies)
    local enemies = {}
    local tabs = {}
    if type(areaEnemies) == 'string' then
        for _, enemy in ipairs(edb) do
            if enemy[2] == areaEnemies then
                table.insert(enemies, enemy)
            end
        end
    else
        enemies = areaEnemies
    end
    for i, e in ipairs(enemies) do
        local tab = {}
        tab.label = "[[File:" .. e[1] .. ".png|25x25px|link{{!!}}]] " .. u.formatName(e[1]);
        tab.content = p.enemy_stats(e):gsub('|', '{{!}}');
        table.insert(tabs, tab)
    end
    return mw.ext.tabber.render(tabs)
end 

function p.enemy_all_tabber()
    local areas = {}
    local result = "<tabber>"
    for _, e in ipairs(edb) do
        if areas[e[2]] == nil then
            areas[e[2]] = {}
        end
        table.insert(areas[e[2]], e)
    end
	for a, e in pairs(areas) do
        result = result .. "|-|" .. a .. "=" .. p.enemy_zone_tabber(e)
    end
    return result .. "</tabber>"
end

function p.enemy_weakness_tabber(weakEnemies)
    local enemies = {}
    local tabs = {}
    if type(weakEnemies) == 'string' then
        for _, enemy in ipairs(edb) do
            if enemy[8] == weakEnemies then
                table.insert(enemies, enemy)
            end
        end
    else
        enemies = weakEnemies
    end
    for i, e in ipairs(enemies) do
        local tab = {}
        tab.label = "[[File:" .. e[1] .. ".png|25x25px|link{{!!}}]] " .. u.formatName(e[1]);
        tab.content = p.enemy_stats(e):gsub('|', '{{!}}');
        table.insert(tabs, tab)
    end
    return mw.ext.tabber.render(tabs)
end 

function p.enemy_all_weakness_tabber()
    local weakness = {}
    local result = "<tabber>"
    for _, e in ipairs(edb) do
        if weakness[e[8]] == nil then
            weakness[e[8]] = {}
        end
        table.insert(weakness[e[8]], e)
    end
	for w, e in pairs(weakness) do
        result = result .. "|-|" .. u.formatName(w) .. "=" .. p.enemy_weakness_tabber(e)
    end
    return result .. "</tabber>"
end

function p.enemy_page_before(name)
    local enemy = nil
    if type(name) == 'table' then
        enemy = name
        name = u.formatName(name[1])
    else
        for _, e in ipairs(edb) do
            if u.formatName(e[1]) == name then
                enemy = e
                break
            end
        end
    end
    local hitDef = enemy[5] ~= 0 and enemy[5] or enemy[6] ~= 0 and enemy[6] or -1
    local hitAcc = enemy[4] ~= 0 and enemy[4] or -1
    return [[
{{Infobox Enemies
| title= ]] .. u.formatName(enemy[1]) .. [[
| image= ]] .. (enemy[11] and enemy[11] or (enemy[1] .. '.png'))  .. [[
| imagewidth= 90
| health= ]] .. enemy[7] .. [[
| accuracy= ]] .. enemy[4] .. [[
| damage= ]] .. enemy[3] .. [[
| defence= ]] .. enemy[5] .. [[
| magicDefence= ]] .. enemy[6] .. [[
| weakness= ]] .. enemy[8] .. [[
| hitChance = {{HitChance|0|]] .. hitDef ..[[}}
| enemyHit = {{HitChance|]] .. hitAcc ..[[|0}}
}}]]
end
function p.enemy_page_after(name)
    local enemy = nil
    if type(name) == 'table' then
        enemy = name
    else
        enemy = p.get_enemy_from_name(name)
    end
    return [[{{Navbox Enemies}}
]] .. (enemy[2] and '[[Category:' .. enemy[2] .. ']]' or "") .. (enemy[8] ~= "none" and "[[Category:Enemies Weak to " .. u.formatName(enemy[8]) .. "]][[Category:Enemies with Weakness]]" or "") ..  (enemy[10] == true and "[[Category:Boss]]" or "") .. '[[Category:Enemies]]' .. [[
]]
end

-- Infobox
function p.tepb(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_page_before(frame.args[1] or frame:getParent():getTitle()))
end
-- Loot Table
function p.tet(frame)
    return mw.getCurrentFrame():preprocess("\n= Loot =\n" .. p.enemy_table(frame.args[1] or frame:getParent():getTitle()))
end
--Category and navbox
function p.tepa(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_page_after(frame.args[1] or frame:getParent():getTitle()))
end
--stats
function p.tes(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_stats(frame.args[1] or frame:getParent():getTitle()))
end

--Area
function p.ta(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_zone_tabber(frame.args[1] or frame:getParent():getTitle()))
end

--All Areas
function p.taa()
    return mw.getCurrentFrame():preprocess(p.enemy_all_tabber())
end

--Weakness
function p.tw(frame)
    return mw.getCurrentFrame():preprocess(p.enemy_weakness_tabber(string.lower(frame.args[1] or frame:getParent():getTitle())))
end

--All Weakness
function p.taw()
    return mw.getCurrentFrame():preprocess(p.enemy_all_weakness_tabber())
end

--Enemy count
function p.ec()
    return #edb
end


return p