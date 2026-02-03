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

    // Au premier mouvement proche, on stabilise le bouton
    if (!isInitialized) initializeBtnPosition();

    const mouseX = e.clientX;
    const mouseY = e.clientY;

    const btnRect = btnNo.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

    // Distance de détection très courte (comme tu voulais au début)
    if (distance < 45) {
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        // On réduit l'offset à 80px pour que le bouton reste "proche" du coeur
        const offset = 80; 

        let newX, newY;

        switch (moveIndex % 4) {
            case 0: // Droite
                newX = centerX + offset;
                newY = centerY + 50; 
                break;
            case 1: // Bas
                newX = centerX;
                newY = centerY + offset + 50;
                break;
            case 2: // Gauche
                newX = centerX - offset;
                newY = centerY + 50;
                break;
            case 3: // Haut
                newX = centerX;
                newY = centerY - 20; 
                break;
        }

        btnNo.style.left = `${newX - btnRect.width / 2}px`;
        btnNo.style.top = `${newY - btnRect.height / 2}px`;
        btnNo.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        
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