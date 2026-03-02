import {spawnRain, spawnExplosion } from "./coeur.js";


// 1. DONNÉES DU QUIZ FINAL
const finalQuizData = [
    { text: "J'ai cru que j'aurai pu te brain mais bon...", buttonText: "GG EZ" },
    { text: "Mais après si tu t'es donné tout ce mal pour résoudre le labyrinthe, c'est que tu voulais vraiment y arriver.", buttonText: "Ouais et ?" },
    { text: "Donc ca veut dire que tu te donnes de la peine pour moi pour répondre à la question alors que t'aurais juste pu ignorer la question", buttonText: "Et alors ?" },
    { text: "Donc j'ai démontré par A+B que tu voulais être ma clémentaïne quand bien meme tu réponds non", buttonText: "OUIIII je suis ta clémentaïne (tu n'as plus le choix)" },
    { text: "Tu es officiellement ma Clémentaïne 🍊❤️. <br> Bonne fête à toi :) (jtm)"}
];

setInterval(spawnRain, 300)

document.addEventListener("click", (e) => {
    spawnExplosion(e.clientX, e.clientY);
});

let finalIndex = 0;

const mazeElement = document.getElementById('maze');
const mazeLayout = [
    [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    [4, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4],
    [4, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4],
    [4, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 4],
    [4, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 4],
    [4, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 4],
    [4, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 4],
    [4, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 4],
    [4, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 4],
    [4, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 4],
    [4, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 4],
    [4, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 4],
    [4, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 4],
    [4, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 4],
    [4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4],
    [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
];

let playerPos = { r: 1, c: 2 };

function drawMaze() {
    mazeElement.innerHTML = '';
    for (let r = 0; r < mazeLayout.length; r++) {
        for (let c = 0; c < mazeLayout[r].length; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            const cellType = mazeLayout[r][c];
            if (cellType === 1) cell.classList.add('wall');
            else if (cellType === 4) cell.classList.add('void');
            else cell.classList.add('path');

            if (r === playerPos.r && c === playerPos.c) cell.classList.add('player');
            else if (cellType === 3) cell.classList.add('goal');
            mazeElement.appendChild(cell);
        }
    }
}

// 2. FONCTIONS DE LA MODALE
function showFinalStep() {
    const questionEl = document.getElementById("question");
    const mainBtn = document.getElementById("main-btn");
    
    // On utilise innerHTML pour que ta balise <br> fonctionne !
    questionEl.innerHTML = finalQuizData[finalIndex].text;

    // Si on est à la toute dernière phrase (fin du tableau)
    if (finalIndex === finalQuizData.length - 1) {
        mainBtn.style.display = "none"; // On fait disparaître le bouton
    } else {
        // Sinon, on met le texte du bouton
        mainBtn.textContent = finalQuizData[finalIndex].buttonText;
    }
}

function checkWin() {
    if (mazeLayout[playerPos.r][playerPos.c] === 3) {
        document.getElementById("modal-overlay").style.display = "flex"; 
        showFinalStep();
    }
}

// 3. ÉCOUTEUR CLAVIER
document.addEventListener('keydown', (e) => {
    // Si la modale est ouverte, on ne bouge plus
    if (document.getElementById("modal-overlay").style.display === "flex") return;

    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].indexOf(e.key) > -1) e.preventDefault();

    let newR = playerPos.r;
    let newC = playerPos.c;
    if (e.key === 'ArrowUp') newR--;
    if (e.key === 'ArrowDown') newR++;
    if (e.key === 'ArrowLeft') newC--;
    if (e.key === 'ArrowRight') newC++;

    if (newR >= 0 && newR < mazeLayout.length && newC >= 0 && newC < mazeLayout[0].length && mazeLayout[newR][newC] !== 1) { 
        playerPos.r = newR;
        playerPos.c = newC;
        drawMaze();
        checkWin(); // On vérifie la victoire après le déplacement
    }
});

// 4. ÉCOUTEUR BOUTON MODALE
document.getElementById("main-btn").addEventListener("click", () => {
    spawnExplosion(window.innerWidth / 2, window.innerHeight / 2); // Explosion au centre de l'écran
    finalIndex++;
    if (finalIndex < finalQuizData.length) {
        showFinalStep();
    }
});

drawMaze();