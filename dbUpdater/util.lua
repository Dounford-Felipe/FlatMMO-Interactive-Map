local p = {}
 
function p.r(inverse_rarity)
    inverse_rarity = tonumber(inverse_rarity)
    if inverse_rarity == 1 then
        return "always"
    elseif inverse_rarity < 12 then
        return "common"
    elseif inverse_rarity < 32 then
        return "uncommon"
    elseif inverse_rarity < 62 then
        return "rare"
    else
        return "very"
    end
end
 
function p.c(number)
    local result = tostring(number), k
    while true do
        result, k = result:gsub("^(-?%d+)(%d%d%d)", '%1,%2')
        if k == 0 then
            break
        end
    end
    return result
end

function p.pp(frame)
    return frame:preprocess(frame.args[1])
end

function p.formatName(name)
	return name:gsub("_", " "):gsub("(%l)(%w*)", function(a,b) return string.upper(a)..b end)
end

return p
