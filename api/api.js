import showError from "../error/error.js";

const planets = [
    { id: 'Mercure', name: 'Mercury', color: '#a9a9a9', colorName: '#FFA500',distance: 60, size: 8, gravity: 3.7, moons: [], angle: Math.random() * Math.PI * 2, period:188, img: './assets/img/mercure.jpg' }, 
    { id: 'Venus', name: 'Venus', color: '#d4af37', colorName: '#FFA500',distance: 100, size: 10, gravity: 8.87, moons: [], angle: Math.random() * Math.PI * 2, period: 225, img: './assets/img/venus.jpg' }, 
    { id: 'Terre', name: 'Earth', color: '#1e90ff', colorName: '#FFA500',distance: 140, size: 12, gravity: 9.8, moons: [], angle: Math.random() * Math.PI * 2, period: 365, img: './assets/img/terre.jpg' }, 
    { id: 'Mars', name: 'Mars', color: '#ff4500', colorName: '#FFA500',distance: 180, size: 10, gravity: 3.71, moons: [], angle: Math.random() * Math.PI * 2, period: 687, img: './assets/img/mars.jpg' },
    { id: 'Jupiter', name: 'Jupiter', color: '#ff8c00', colorName: '#FFA500',distance: 260, size: 20, gravity: 24.79, moons: [], angle: Math.random() * Math.PI * 2, period: 4333, img: './assets/img/jupiter.jpg' },
    { id: 'Saturne', name: 'Saturn', color: '#daa520', colorName: '#FFA500',distance: 340, size: 18, gravity: 10.44, moons: [], angle: Math.random() * Math.PI * 2, period: 10759, img: './assets/img/saturne.jpg' }, 
    { id: 'Uranus', name: 'Uranus', color: '#4682b4', colorName: '#FFA500',distance: 400, size: 16, gravity: 8.69, moons: [], angle: Math.random() * Math.PI * 2, period: 30687, img: './assets/img/uranus.jpg' }, 
    { id: 'Neptune', name: 'Neptune', color: '#4169e1', colorName: '#FFA500',distance: 460, size: 16, gravity: 11.15, moons: [], angle: Math.random() * Math.PI * 2, period: 35000, img: './assets/img/neptune.jpg' }
];

// Récupération des lunes par API
async function fetchMoons(planetName){
    const url = `https://solar-system-wine-six.vercel.app/api/bodies/${planetName}`;
    try{
        const response = await fetch(url)
        
        const data = await response.json();
        
        if(!data.isPlanet){
            throw new Error(`Planète ${planetName} non trouvée`);
        }
        
        if(data.moons === null){
            return [];
        }
    
        return data.moons.map(m => m.moon);
    }
    catch(err){
        showError(new Error(err.message));
    }
    
}

// Remplissage du tableau des lunes
async function moonsData() {
    const updateMoons = planets.map(async (planet) => {
        
        try{
            const moonsList = await fetchMoons(planet.id);
            planet.moons = moonsList;
            
        }
        catch (err) {
            showError(new Error(err.message));
        }
    })
    // trouver par IA Promise.All
    return Promise.all(updateMoons);
}



export { moonsData, planets }; 