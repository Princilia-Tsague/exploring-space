import{planets} from "../api/api.js";

const canvas = document.querySelector('.canvas');
const ctx = canvas.getContext('2d');

let selectPlanet = null;
// Fonction pour identifier la planete selectionnée
function select(planetId){
    selectPlanet = planetId;
}

function drawContainer(){
    ctx.fillStyle = "#555";
    ctx.fillRect(0,0,canvas.width, canvas.height);
}

function drawSun(){
    ctx.beginPath();
    ctx.fillStyle = "#F9C424";
    ctx.arc(canvas.width / 2, canvas.height / 2, 29, 0, Math.PI * 2, true);
    ctx.fill();
    ctx.closePath();
}

function drawPlanet(planet){
    const x = (canvas.width / 2) + Math.cos(planet.angle) * (planet.distance * 0.6);
    const y = (canvas.height / 2) + Math.sin(planet.angle) * (planet.distance * 0.6);
    let isSelected = (planet.id === selectPlanet);
    const color = isSelected ? 'red' : planet.color;
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(x,y, planet.size * 0.8,0 , Math.PI * 2, true);
    ctx.fill();
    ctx.closePath();
}

// Dessiner une fois le système solaire
function drawSolarSystem(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawContainer();
    drawSun();
    planets.forEach(planet => {
        drawPlanet(planet);
    });
}

// Dessiner une fois le système solaire avec vitesse et animation
function animation(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawContainer();
    drawSun();
    
    planets.forEach(planet => {
        drawPlanet(planet);
        planet.angle += (2 * Math.PI / planet.period) * 2;
        
        // Les planètes ne doivent pas sortir du Canvas
        if(planet.angle >= Math.PI * 2){
            planet.angle -= Math.PI * 2;
        }
    });
    
    requestAnimationFrame(animation);
}

export {select, drawSolarSystem, animation};