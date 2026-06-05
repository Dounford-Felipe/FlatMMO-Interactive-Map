function hitChance(accuracy, defence) {
    accuracy = parseInt(accuracy);
    defence = parseInt(defence);
    let hitChance = 0;
    if(accuracy >= defence) {
        hitChance = 1;
    } else {
        hitChance = 1 / (1 + defence - accuracy)
    }
    return (hitChance * 100).toFixed(2);
}
if (document.querySelector('.hitChance')) {
    document.querySelectorAll(".hitChance").forEach(el => {
        let [acc, def] = el.innerText.split(",")
        el.innerText = "";
        const accSpan = document.createElement("span");
        const defSpan = document.createElement("span");
        const hitSpan = document.createElement("span");
        const accInput = document.createElement("input");
        const defInput = document.createElement("input");
        const hitValueSpan = document.createElement("span");

        accSpan.innerText = "Accuracy:";
        defSpan.innerText = "Defence:";
        hitSpan.innerText = "Hit Chance:";

        accInput.type = "number";
        defInput.type = "number";
        accInput.min = 0;
        defInput.min = 0;
        if(acc !== "0") {
            accInput.disabled = true;
        }
        if(def !== "0") {
            defInput.disabled = true
        }
        def = def < 0 ? 0 : def;
        acc = acc < 0 ? 0 : acc;
        accInput.defaultValue = acc;
        defInput.defaultValue = def;
        accInput.onchange = function(){
            hitValueSpan.innerText = hitChance(accInput.value, defInput.value) + "%";
        }
        defInput.onchange = function(){
            hitValueSpan.innerText = hitChance(accInput.value, defInput.value) + "%";
        }
        el.append(accSpan, accInput, defSpan, defInput, hitSpan, hitValueSpan);
        hitValueSpan.innerText = hitChance(accInput.value, defInput.value) + "%";
    })
}
