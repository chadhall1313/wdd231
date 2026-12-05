import results from "./results.mjs";

const url = "https://chadhall1313.github.io/wdd231/final/data/dm-passages.json"
let data = [];
async function getDMInfo(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        const og = await response.json();
        data = og.scripture;
        results.displayResults(data);

        console.table(data);
    } catch (error) {
        console.error(error);
    }
}
getDMInfo(url);
const all = document.querySelector("#all");
const ot = document.querySelector("#ot");
const nt = document.querySelector("#nt");
const bom = document.querySelector("#bom");
const dandc = document.querySelector("#dandc");

all.addEventListener("click", () => {
    removeClass();
    results.displayResults(data)
    all.classList.add("selected");
})

ot.addEventListener("click", () => {
    removeClass();
    results.displayResults(data.filter((scripture) => scripture.key == "ot"));
    ot.classList.add("selected");
})

nt.addEventListener("click", () => {
    removeClass();
    results.displayResults(data.filter((scripture) => scripture.key == "nt"));
    nt.classList.add("selected");
})

bom.addEventListener("click", () => {
    removeClass();
    results.displayResults(data.filter((scripture) => scripture.key == "bom"));
    bom.classList.add("selected");
})

dandc.addEventListener("click", () => {
    removeClass();
    results.displayResults(data.filter((scripture) => scripture.key == "d&c"));
    dandc.classList.add("selected");
})

results.displayResults(data);



// function displayResults(data) {
//     scriptureGrid.classList.add("fade");

//     setTimeout(() => {
//         scriptureGrid.textContent = "";

//         data.forEach(scripture => {
//             let icon = document.createElement("button");
//             icon.textContent = scripture.reference;
//             icon.setAttribute("class", "reference")
//             scriptureGrid.appendChild(icon);
//             icon.addEventListener("click", () => {
//                 modal.showModal();
//                 fillModalWithStuff(scripture)
//             })
//         });

//         scriptureGrid.classList.remove("fade");
//     }, 300);
// }

// const modal = document.querySelector("#info")

// function fillModalWithStuff(scripture) {
//     let heading = document.createElement("h2");
//     let modalClose = document.createElement("button");
//     let reference = document.createElement("h3");
//     let phrase = document.createElement("p");
//     let link = document.createElement("a");

//     heading.textContent = `${scripture.book}`;
//     modalClose.textContent = "✕";
//     modalClose.addEventListener("click", () => {
//         modal.close();
//         modal.innerHTML = "";
//     })
//     reference.textContent = `${scripture.reference}`;
//     phrase.textContent = `${scripture["key-phrase"]}`;
//     link.textContent = `Link for ${scripture.reference}`;
//     link.setAttribute("href", scripture.link);
//     link.setAttribute("target", "blank");

//     modal.appendChild(heading)
//     modal.appendChild(modalClose);
//     modal.appendChild(reference);
//     modal.appendChild(phrase);
//     modal.appendChild(link);

// }

function removeClass() {
    all.classList.remove("selected");
    ot.classList.remove("selected");
    nt.classList.remove("selected");
    bom.classList.remove("selected");
    dandc.classList.remove("selected");
}