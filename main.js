import {moonsData, planets} from "./api/api.js";
import showError from "./error/error.js";
import {displayDatas, colorButton} from "./utilities/utilities.js";
import {select, drawSolarSystem, animation} from "./canvasDraw/canvas.js";

const canvas = document.querySelector('.canvas');
const ctx = canvas.getContext('2d');
const buttonContainer = document.querySelector(".buttons");

// Création des boutons
function createButtonsPlanet() {
    planets.forEach(planet => {
        const btn = document.createElement("button");
        btn.textContent = planet.id;
        
        btn.addEventListener("click", () => {
            select(planet.id);
            displayDatas(planet);
            colorButton(btn); 
            
        });

        buttonContainer.appendChild(btn);
    });
}

moonsData();
createButtonsPlanet();
animation();
