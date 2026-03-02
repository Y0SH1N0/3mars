import {spawnExplosion, spawnRain} from "./coeur.js";
import { Background, fond } from "./photo.js";

const quizData = [
    { text: "Bon il n'y a pas eu de St valentaïne cette année donc on va y remédier", buttonText: "Comment ça ?"},
    { text: "Ah c'est mieux là non ?", buttonText: "C'est vrai !" },
    { text: "Mais c'est trop impersonnel nan ?", buttonText: "Oui c'est vrai (t'as pas le choix y a que ce bouton de toute façon)" },
    { text: "Ah mdr je me suis trompé de photo", buttonText: "Ouais change la photo stp" },
    { text: "Oupsi...", buttonText: "Tu te fous de ma gueule (oui je me fous de ta gueule signé léo)" },
    { text: "Ah c'est mieux là non ?", buttonText: "C'est vrai !" },
    { text: "Ah oui j'allais oublier le plus important", buttonText: "C'est quoi ?"},
    { text: "Aujourd'hui, je rebaptise la saint clémentaïne", buttonText: "Mdr c'est quoi ça ?"},
    { text: "C'est en opposition à la saint valentaïne, c'est la fête de l'amour pour les clémentines et plus particulièrement d'une seule clémentine : toi (jtm)", buttonText: "Ah c'est mignon ça !"},
    { text: "MAIS MAINTENANT, une seule question se pose : est-ce que tu veux être ma clémentaïne ?", buttonText: "OUIIIIIII" },
    { text: "Ok tu crois vraiment que c'est si facile de prendre mon coeur ? Tu vas devoir me mériter pour ca", buttonText: "Mais comment je fais alors ? :("},
    { text: "Pour ce faire tu dois répondre à une série de questions me concernant pour prouver que tu me connais vraiment et que tu mérites d'être ma clémentaïne", buttonText: "Ok je suis prête !" },
];

let currentIndex = 0;
const questionEl = document.getElementById("question");
const mainBtn = document.getElementById("main-btn");
const noBtn = document.getElementById("no-btn"); // <-- On récupère le bouton Non

// L'index où tu poses la question fatidique (modifie ce chiffre si besoin)
const INDEX_QUESTION_FINALE = 9; 

function updateStep() {
    // Sécurité pour ne pas chercher en dehors du tableau
    if (currentIndex < quizData.length) { 
        questionEl.textContent = quizData[currentIndex].text;
        mainBtn.textContent = quizData[currentIndex].buttonText;

        // Si on est à la question finale, on affiche le bouton Non
        if (currentIndex === INDEX_QUESTION_FINALE) {
            noBtn.style.display = "inline-block";
        } else {
            noBtn.style.display = "none";
        }
    }
}

// On crée une petite variable pour savoir où le bouton doit sauter
let etatEsquive = 0;

noBtn.addEventListener("mouseover", () => {
    // À chaque survol, on passe à l'état suivant
    etatEsquive++;
    
    // On boucle sur 3 positions bien définies
    if (etatEsquive > 3) {
        noBtn.addEventListener("click", (e) => {
    // Une petite explosion pour célébrer sa "victoire"
    spawnExplosion(e.clientX, e.clientY);
    
    // Le petit message avant la redirection
    alert("Bon ok, tu m'as eu... mais on va régler ça autrement ! 🎮");
    
    // La redirection vers ton mini-jeu (change le nom du fichier si besoin)
    window.location.href = "labyrinthe.html"; 
});
    }



    // Le bouton se décale par rapport à sa position d'origine (0,0)
    if (etatEsquive === 1) {
        // Saute vers la droite (150px) et un peu en bas (30px)
        noBtn.style.transform = "translate(150px, 30px)";
    } 
    else if (etatEsquive === 2) {
        // Saute vers la gauche (-150px) et un peu en haut (-30px)
        noBtn.style.transform = "translate(-150px, -30px)";
    } 
    else if (etatEsquive === 3) {
        // Saute juste en bas (100px)
        noBtn.style.transform = "translate(0px, 100px)";
    }
});

// --- TON BOUTON PRINCIPAL (Le "Oui") ---
mainBtn.addEventListener("click", (e) => {
    if(currentIndex == 0) {
        fond();
    }
    if (currentIndex === 0) {
        document.body.classList.add("love-mode");

        // Lancer la pluie continue UNE SEULE FOIS
        setInterval(spawnRain, 300);

        // Activer l'explosion au clic partout sur l'écran
        document.addEventListener("mousedown", (event) => {
            spawnExplosion(event.clientX, event.clientY);
        });
    }

    if(currentIndex == 2) {
        Background("image-drole");
    }

    if(currentIndex == 3) {
        Background("image-drole2");
    }

    if(currentIndex == 4) {
        Background("image-love");
    }

    if(currentIndex == 6){
        document.body.classList.add("cursor-clementine");
    }

    if(currentIndex == quizData.length - 1) {
        // Juste avant de passer à la question finale, on peut faire une petite explosion pour célébrer le moment
        spawnExplosion(e.clientX, e.clientY);
        window.location.href = "quiz.html"; // Redirection vers le mini-jeu
    }

    // Faire une explosion aussi sur le bouton lui-même
    spawnExplosion(e.clientX, e.clientY);

    currentIndex++;
    if (currentIndex < quizData.length) {
        updateStep();
    }
});

updateStep();