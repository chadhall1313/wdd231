const modal = document.querySelector("#info")

function fillModalWithStuff(scripture) {
    let heading = document.createElement("h2");
    let modalClose = document.createElement("button");
    let reference = document.createElement("h3");
    let phrase = document.createElement("p");
    let link = document.createElement("a");

    heading.textContent = `${scripture.book}`;
    modalClose.textContent = "✕";
    modalClose.addEventListener("click", () => {
        modal.close();
        modal.innerHTML = "";
    })
    reference.textContent = `${scripture.reference}`;
    phrase.textContent = `${scripture["key-phrase"]}`;
    link.textContent = `Link for ${scripture.reference}`;
    link.setAttribute("href", scripture.link);
    link.setAttribute("target", "_blank");

    modal.appendChild(heading)
    modal.appendChild(modalClose);
    modal.appendChild(reference);
    modal.appendChild(phrase);
    modal.appendChild(link);

}

export default { fillModalWithStuff };