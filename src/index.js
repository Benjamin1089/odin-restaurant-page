import {createHomepage} from "./homepage.js";
import {createAboutPage} from "./about.js";
import {menuMaker} from "./menu.js";

function clearPage() {
    let container = document.querySelector("#content");
    container.innerHTML = '';
}

const homeButton = document.querySelector(".home");
homeButton.addEventListener("click", function(){
    clearPage();
    createHomepage();
});

const aboutButton = document.querySelector(".about");
aboutButton.addEventListener("click", function(){
    clearPage();
    createAboutPage();
});

const menuButton = document.querySelector(".menu");
menuButton.addEventListener("click", function(){
    clearPage();
    menuMaker();
});

createHomepage();