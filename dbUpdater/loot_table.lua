u = require("Module:Util")
 
local p = {}

function p.loot_table(name,loot)
    result = [[{{{!}} class="article-table" style="width:45%"
! colspan="4" |]] .. '[[File:' .. name .. '.png' .. '{{!}}40x40px{{!}}link=]]' .. [['''Loot Table''']] .. '[[File:' .. name .. '.png' .. [=[{{!}}40x40px{{!}}link=]]
{{!}}-
{{!}} style="border: 0.6px solid black; border-radius: 2px; box-shadow:0px 2px 2px rgba(0, 0, 0, 0.1); color: #000;" {{!}}
{{{!}} class="article-table"
! Item
! Item Name
! Amount Dropped
! Rarity
]=] 

	for _, l in ipairs(loot) do
		result = result .. p.loot_table_row(l)
	end

	return result .. [[
{{!}}}
{{!}}}
''* Can only be obtained once.'']]
end

function p.loot_table_row(loot)

	return [[{{!}}- class="]] .. u.r(loot[4]) .. [["
{{!}}]] .. '[[File:' .. loot[1] .. [[.png{{!}}40px{{!}}link=]] .. loot[1] .. ']]' .. [[

{{!}}]] .. '[[' .. u.formatName(loot[1]) .. ']]' .. [[

{{!}}]] .. (loot[2] == loot[3] and u.c(loot[2]) or (u.c(loot[2]) .. ' - ' .. u.c(loot[3]))) .. [[

{{!}}]] .. (loot[4] == 1 and 'Always' or ('1/' .. loot[4])) .. (loot[5] and loot[5] ~= '' and '*' or '') .. [[

]]

end
 
p.lt = p.loot_table
p.ltr = p.loot_table_row
 
return p
