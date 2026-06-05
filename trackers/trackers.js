let items = {}
function trackItem(type, id){
    const checked = !items[type][id];
    items[type][id] = checked;
    localStorage.setItem(type + "s", JSON.stringify(items[type]))
    const tr = document.getElementById(id + type).closest("tr");
    tr.classList.toggle("mapChestFound")
}
document.querySelectorAll('[class*="Tracker"]').forEach(el => {
    const td = el.parentNode;
    const id = el.innerText;
    const type = el.className.slice(0,-7);
    if(!items.hasOwnProperty(type)) {
        items[type] = {};
    }
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox"
    checkbox.id = id + type;
    el.remove()
    td.appendChild(checkbox)
    checkbox.addEventListener("click", () => trackItem(type, id));
    items[type][id] = false;
})

Object.keys(items).forEach(type => {
    const savedData = localStorage.getItem(type + "s")
    if(savedData) {
      const data = JSON.parse(savedData);
        for(let id in data) {
            if(data[id]) {
                document.getElementById(id + type).click()
            }
        }
    }
})
