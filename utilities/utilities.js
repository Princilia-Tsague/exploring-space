import {planets} from "../api/api.js";

const datas = document.querySelector(".info");
const buttonContainer = document.querySelector(".buttons");


function displayDatas(planet){
    
    const limitedMoons = planet.moons.slice(0, 10);
    
    let moonsHTML = "";
    
    if(limitedMoons.length >0){
        // Trouver par IA map()
        moonsHTML = `
            <p><strong>Lune(s):</strong> ${limitedMoons.map(moonName => `${moonName}`).join(', ')}</p>
        `;
    } else {
        moonsHTML = `<p><strong>Lune(s):</strong> Aucune lune</p>`;
    }
    
    datas.innerHTML = `
        <div class="details">
            <h2 style="color: ${planet.colorName}">${planet.name}</h2>
            
            <div>
                <img src="${planet.img}" alt="${planet.name}"/>
            </div>
             
            <p><strong>Rayon:</strong> ${planet.size * 1000} km</p>
            <p><strong>Distance au soleil:</strong> ${planet.distance * 1000} km</p>
            <p><strong>Gravité:</strong> ${planet.gravity} m/s²</p>
            ${moonsHTML}
        </div>
    `;
   
}


function colorButton(activeBtn){
    const buttons = document.querySelectorAll('.buttons button');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
    
}

export {displayDatas, colorButton};