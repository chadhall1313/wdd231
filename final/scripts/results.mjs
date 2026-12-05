import fill from "./fill-modal.mjs";
const modal = document.querySelector("#info")
const scriptureGrid = document.querySelector("#passages");

function displayResults(data) {
    scriptureGrid.classList.add("fade");

    setTimeout(() => {
        scriptureGrid.textContent = "";

        data.forEach(scripture => {
            let icon = document.createElement("button");
            icon.textContent = scripture.reference;
            icon.setAttribute("class", "reference")
            scriptureGrid.appendChild(icon);
            icon.addEventListener("click", () => {
                modal.showModal();
                fill.fillModalWithStuff(scripture)
            })
        });

        scriptureGrid.classList.remove("fade");
    }, 300);
}

export default { displayResults };
