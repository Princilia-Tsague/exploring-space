// Pour gérer les erreurs
function showError(error){
    const div = document.createElement("div");
    div.classList.add("error");
    div.innerHTML= `<p> ${error.message} </p>`;
    
    const container = document.querySelector(".container");
    container.appendChild(div);
    setTimeout(() => {
        const errorDOM  = document.querySelector(".error")
        errorDOM.remove();
    }, 5000);
}

export default showError;