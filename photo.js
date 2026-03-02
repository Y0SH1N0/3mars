const bgOverlay = document.querySelector(".background-overlay");

export function Background(url){
const bgOverlay = document.querySelector(".background-overlay");
        
        if (bgOverlay) {
            bgOverlay.style.backgroundImage = `url('${url}.jpg')`; 
            bgOverlay.style.opacity = "1";
            
            // --- LE SECRET EST ICI ---
            bgOverlay.style.backgroundSize = "contain"; // Garde l'image ENTIÈRE
            bgOverlay.style.backgroundPosition = "center center"; // La centre
            bgOverlay.style.backgroundRepeat = "no-repeat"; // Évite qu'elle se multiplie
            
            // On ajoute une couleur de fond pour remplir les côtés vides sur l'écran du PC
            bgOverlay.style.backgroundColor = "rgba(0, 0, 0, 0.8)"; 
        }
}

export function fond(){
    if (bgOverlay) {
            // On force le style dynamiquement
            bgOverlay.style.backgroundColor = "black";
            bgOverlay.style.backgroundImage = "none"; // On s'assure qu'il n'y a pas d'image
            bgOverlay.style.opacity = "1";
        }
}