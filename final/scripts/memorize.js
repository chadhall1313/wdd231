const url = "https://chadhall1313.github.io/wdd231/final/data/dm-passages.json"
let data = [];
async function getDMInfo(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        og = await response.json();
        data = og.scripture;
        console.table(data);
    } catch (error) {
        console.error(error);
    }
}
getDMInfo(url);


const scriptureGrid = document.querySelector("#passages");

const all = document.querySelector("#all");
const ot = document.querySelector("#ot");
const nt = document.querySelector("#nt");
const bom = document.querySelector("#bom");
const dandc = document.querySelector("#dandc");

all.addEventListener("click", () => {
    displayResults(data)
})

ot.addEventListener("click", () => {
    displayResults(data.filter((scripture) => scripture.key == "ot"));
})

nt.addEventListener("click", () => {
    displayResults(data.filter((scripture) => scripture.key == "nt"));
})

bom.addEventListener("click", () => {
    displayResults(data.filter((scripture) => scripture.key == "bom"));
})

dandc.addEventListener("click", () => {
    displayResults(data.filter((scripture) => scripture.key == "d&c"));
})


function displayResults(data) {
    scriptureGrid.textContent = "";
    data.forEach(scripture => {
        let icon = document.createElement("button");
        icon.textContent = scripture.reference;
        icon.setAttribute("class", "reference")
        scriptureGrid.appendChild(icon);
    });
}
