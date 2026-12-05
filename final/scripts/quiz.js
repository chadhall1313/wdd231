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
        const list = document.querySelector("#fav");
        data.forEach(scripture => {
            let item = document.createElement("option");
            item.value = scripture.reference;
            item.textContent = scripture.reference;
            list.appendChild(item);
        });
    } catch (error) {
        console.error(error);
    }
}
getDMInfo(url);