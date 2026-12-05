const welcome = document.querySelector("#welcome");
const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (lastVisit === null) {
    welcome.textContent = "Welcome!";
}
else {
    const timeSinceLastVisit = currentVisit - Number(lastVisit);
    const days = Math.floor(timeSinceLastVisit / (1000 * 60 * 60 * 24));

    if (days === 0) {
        welcome.textContent = "Great to see you again!";
    }
    else if (days === 1) {
        welcome.textContent = "You last visited 1 day ago.";
    }
    else {
        welcome.textContent = `You last visited ${days} days ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);

