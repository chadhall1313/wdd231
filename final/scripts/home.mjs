const cta = document.querySelector(".cta");
import navButton from "./navigation";

navButton.addEventListener("click", () => {
    cta.classList.toggle("none");
})
