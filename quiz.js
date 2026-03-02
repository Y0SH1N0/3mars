import {spawnExplosion, spawnRain} from "./coeur.js";
import { Background } from "./photo.js";

// Lancement des effets
setInterval(spawnRain, 300);
document.addEventListener("mousedown", (event) => {
    spawnExplosion(event.clientX, event.clientY);
});

document.body.classList.add("cursor-clementine");
Background("image-love");

// 1. LES DONNÉES
const quizData = [ 
    { 
        texte: "Question : Quelle est ma couleur préférée ?", 
        reponses: ["Bleu", "Orange", "Noir", "Violet", "Blanc"],
        commentaire: "Mdr je sais meme pas moi meme. Ok Ok on recommence",
        comptePourDuBeurre: true 
    }, 
    { 
        texte: "Question 1 : Depuis combien de temps je suis ami avec Guillaume ?", 
        reponses: ["Petit Section", "Grande Section", "CP", "CE2", "6e"],
        commentaire: "C'est clairement plus long que toi et Dounia (zé gagné)(la vérité ce sont mes parents qui me l'ont rappelé, je pensais autrement)",
        bonneReponse: 0 
    }, 
    { 
        texte: "Question 2 : Quel est le jeu que j'ai ponsé sa mère quand j'étais petit ?", 
        reponses: ["Mario Bros", "Call of Duty", "Pokémon", "Minecraft", "League of Legends"],
        commentaire: "Si t'as répondu LoL, t'y étais presque sauf que j'étais ado à ce moment là déjà",
        bonneReponse: 1
    },
    {
        texte: "Question 3 : Quelle est ma pointure ?",
        reponses: ["39.5", "40", "40.5", "41", "41.5"],
        commentaire: "C'est donné, cette question vu que tu m'as fait un cadeau",
        bonneReponse: 2 
    },
    {
        texte: "Question 4 : Quel est l'instrument que j'ai pratiqué longtemps ?",
        reponses: ["Contrebasse", "violoncelle", "violon", "guitare basse", "piano"],
        commentaire : "7 ans de cet instrument quand meme",
        bonneReponse: 0 
    },
    {
        texte: "Question 5 : Quel sport je n'ai pas pratiqué dans un organisme ?",
        reponses: ["Course d'orientation", "Badminton", "Karaté", "Judo", "Padel"],
        commentaire: "Y a des sports j'ai oublié que je les avais pratiqué",
        bonneReponse: 4
    },
    { 
        texte: "Question 6 : Qu'est ce qui me casse le plus les couilles ?",
        reponses: ["Les gens qui fument en marchant", "Une bouteille pas fermée", "Les mères renoi qui ont aucun savoir vivre", "Les gens qui marchent lentement dans la rue", "Les fils de pute"],
        commentaire: "En vrai je déteste tout ces gens sauf la bouteille fermée",
        bonneReponse: 0 
    },
    {
        texte: "Question 7 : Quel youtuber je ne regardais pas régulièrement plus jeune ?",
        reponses: ["Seb la Frite", "Squeezie", "Tibo InShape", "McFly et Carlito", "Dr Nozman"],
        commentaire: "La vie c'est surcoté le mec que je regardais pas",
        bonneReponse: 3
    },
    {
        texte: "Question 8 : Pour quoi je suis le plus connu dans mon groupe de potes à Télécom ?",
        reponses: ["Faire dodo h24", "Insulter la mère des gens", "Arriver en retard", "Faire du rugby", "Courir vite"],
        commentaire: "Personne peut me test",
        bonneReponse: 0
    },
    {
        texte : "Question 9 : Quelle insulte je préfère ? ",
        reponses: ["Fils de pute", "Homosexuel", "Merde", "Autiste", "Triso"],
        commentaire: "Un peu limite ces insultes mais bon, c'est pour la blague hein",
        bonneReponse: 1
    },
    { 
        texte : "Question 10 : Pourquoi je suis avec toi ?",
        reponses: ["Parce que tu es belle", "Parce que tu es drôle", "Parce que tu apportes de la joie", "Parce que tu es intelligente", "Tes seins"],
        commentaire: "C'est un peu de tout ça en vrai (même si y en a une plus que les autres), mais surtout parce que j'aime être avec toi <3",
        bonneReponse: 2
    }
];

// 2. RÉCUPÉRATION DES ÉLÉMENTS HTML ET SCORE
let currentIndex = 0;
let score = 0; 
const questionEl = document.getElementById("question");
const answersDiv = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

const reponseBtns = [
    document.getElementById("1"),
    document.getElementById("2"),
    document.getElementById("3"),
    document.getElementById("4"),
    document.getElementById("5")
];

// 3. FONCTION POUR AFFICHER LA QUESTION ACTUELLE
function afficherQuestion() {
    const totalVraiesQuestions = quizData.filter(q => !q.comptePourDuBeurre).length;

    // Si on est arrivé à la fin du quiz
    if (currentIndex >= quizData.length) {
        answersDiv.style.display = "none";
        
        if (score === totalVraiesQuestions) {
            // ELLE A TOUT BON !
            questionEl.innerHTML = `Let's go ! <br><br>Tu es officiellement ma Clémentaïne 🍊❤️. <br> Bonne fête à toi :) (jtm)`;
            nextBtn.style.display = "none"; // On cache le bouton, le jeu est fini

        } else {
            // ELLE A FAIT UNE OU PLUSIEURS ERREURS
            questionEl.innerHTML = `Bruh, <strong>${score} / ${totalVraiesQuestions}</strong>.<br><br>Tu pensais vraiment t'en tirer comme ça ? Pour que je t'accepte il faut avoir tout bon MINIMUM ! Heureusement que j'ai la magnanimité de te laisser recommencer 😘`;
            nextBtn.textContent = "Recommencer"; // On change le texte du bouton
            nextBtn.style.display = "block";
        }
        return; 
    }

    // --- On affiche la question normale ---
    const etapeActuelle = quizData[currentIndex];
    questionEl.innerHTML = etapeActuelle.texte; 
    
    // On s'assure que le bouton "Continuer" a le bon texte pendant le jeu
    nextBtn.textContent = "Continuer";

    answersDiv.style.display = "flex";
    nextBtn.style.display = "none";

    reponseBtns.forEach((btn, index) => {
        btn.textContent = etapeActuelle.reponses[index];
    });
}

// 4. GÉRER LE CLIC SUR UNE RÉPONSE
reponseBtns.forEach((btn, indexBouton) => {
    btn.addEventListener("click", (e) => {
        spawnExplosion(e.clientX, e.clientY); 

        const etapeActuelle = quizData[currentIndex];

        // On compte les points en secret
        if (!etapeActuelle.comptePourDuBeurre && indexBouton === etapeActuelle.bonneReponse) {
            score++; 
        }

        // On affiche juste le commentaire
        if (etapeActuelle.commentaire) {
            questionEl.innerHTML = etapeActuelle.commentaire;
            answersDiv.style.display = "none"; 
            nextBtn.style.display = "block";   
        } else {
            currentIndex++;
            afficherQuestion();
        }
    });
});

// 5. GÉRER LE CLIC SUR LE BOUTON "CONTINUER" OU "RECOMMENCER"
nextBtn.addEventListener("click", (e) => {
    spawnExplosion(e.clientX, e.clientY);
    
    // Si on était à la fin et qu'elle a cliqué sur "Recommencer"
    if (currentIndex >= quizData.length) {
        currentIndex = 1; // <-- LE CHANGEMENT EST ICI : On repart à la question 1 !
        score = 0;        // On remet le score à zéro
        afficherQuestion(); 
        return;
    }

    // Sinon, on passe juste à la question suivante
    currentIndex++;
    afficherQuestion();
});

// On lance la première question
afficherQuestion();