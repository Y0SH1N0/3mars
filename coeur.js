const heartsBox = document.getElementById("hearts-box");

// --- 1. FONCTION POUR L'EXPLOSION (Clic) ---

export function spawnExplosion(x, y) {
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart-particle");
        heart.innerHTML = "❤";
        heart.style.left = x + "px";
        heart.style.top = y + "px";
        
        // Direction aléatoire à 360°
        const moveX = (Math.random() - 0.5) * 300;
        const moveY = (Math.random() - 0.5) * 300;
        heart.style.setProperty('--move-x', moveX + "px");
        heart.style.setProperty('--move-y', moveY + "px");

        heartsBox.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
}

// --- 2. FONCTION POUR LA PLUIE (Fond) ---
export function spawnRain() {
    const heart = document.createElement("div");
    heart.classList.add("heart-rain");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 40 + 10 + "px";
    heart.style.animationDuration = Math.random() * 5 + 5 + "s";
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    heartsBox.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}