const info = new URLSearchParams(window.location.search);

const thanksMessage = document.querySelector("#thanks");

thanksMessage.innerHTML = `
<h2>Results</h2>
<p>First Name: ${info.get("first-name")}</p>
<p>Last Name: ${info.get("last-name")}</p>
<p>Favorite Passage: <strong>${info.get("fav")}</strong></p>
<p>Insight: ${info.get("insights")}</p>`;