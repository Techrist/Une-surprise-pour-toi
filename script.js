const envelope = document.getElementById('envelope');
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const successMessage = document.getElementById('success-message');

let moveIndex = 0;
let isInitialized = false;

// 1. Ouvrir l'enveloppe
envelope.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') {
        envelope.classList.add('open');
    }
});

// Fonction pour fixer la position initiale avant le premier mouvement
function initializeBtnPosition() {
    const rect = btnNo.getBoundingClientRect();
    btnNo.style.position = 'fixed';
    btnNo.style.left = `${rect.left}px`;
    btnNo.style.top = `${rect.top}px`;
    btnNo.style.margin = '0'; // Supprime les marges relatives au conteneur
    isInitialized = true;
}

/**
 * Logique d'esquive fluide
 */
document.addEventListener('mousemove', (e) => {
    if (!envelope.classList.contains('open')) return;
    if (!isInitialized) initializeBtnPosition();

    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const btnRect = btnNo.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

    // On réduit la zone de détection : le bouton ne bouge que si on est très près (40px)
    if (distance < 40) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // OFFSET RÉDUIT : Le bouton reste très proche du centre
        // Avant il était à 250px, on le passe à 80px
        const offset = 80; 

        let newX, newY;

        // On définit des positions de "fuite" très serrées autour du bouton OUI
        switch (moveIndex % 4) {
            case 0: // Juste à droite du centre
                newX = centerX + offset;
                newY = centerY + 50; 
                break;
            case 1: // Juste en dessous
                newX = centerX;
                newY = centerY + offset + 20;
                break;
            case 2: // Juste à gauche
                newX = centerX - offset;
                newY = centerY + 50;
                break;
            case 3: // Juste au dessus
                newX = centerX;
                newY = centerY - 20; 
                break;
        }

        btnNo.style.position = 'fixed';
        btnNo.style.left = `${newX - btnRect.width / 2}px`;
        btnNo.style.top = `${newY - btnRect.height / 2}px`;
        
        // Transition plus rapide (0.2s) pour un effet de petit saut nerveux
        btnNo.style.transition = 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        moveIndex++;
    }
});

// 2. Bouton "Oui"
btnYes.addEventListener('click', () => {
    document.getElementById('envelope').style.display = 'none';
    successMessage.classList.remove('hidden');
    createHeartRain();
});

function createHeartRain() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
    }
}