// src/index.js
import "./styles.css";

import createHome from "./pages/home.js";
import createMenu from "./pages/menu.js";
import createAbout from "./pages/about.js";

function clearContent() {
    const content = document.querySelector("#content");
    content.textContent = ""; // delete all content
}


function renderTab(tabName) {
    const content = document.querySelector("#content");
    clearContent();

    let tabEl;

    if (tabName === "home") tabEl = createHome();
    if (tabName === "menu") tabEl = createMenu();
    if (tabName === "about") tabEl = createAbout();

    content.append(tabEl);
}

function setupNav() {
    const buttons = document.querySelectorAll("nav button");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const tabName = btn.dataset.tab; // reads data-tab=""
            renderTab(tabName);
        });
    });
}

function init() {
    setupNav();
    renderTab("home"); // initial page load
}

init();
