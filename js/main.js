const navBar = document.querySelector("#nav");
const openButton = document.querySelector("#open");
const closeButton = document.querySelector("#close");

openButton.addEventListener("click", () => {

    navBar.classList.add("visible");

});

closeButton.addEventListener("click", () => {

    navBar.classList.remove("visible");

});