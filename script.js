function nextCard(cardId) {
    // Hide all cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.remove('active');
        // Optional: add exit animation class here
    });

    // Show the target card
    const targetCard = document.getElementById(`card-${cardId}`);
    if (targetCard) {
        targetCard.classList.add('active');
    }
}

function celebrate() {
    // Show celebration card
    nextCard('celebration');

    // Launch confetti
    createConfetti();

    // Optional: Play sound if user interaction allows (browsers block auto-play)
    // const audio = new Audio('celebration.mp3');
    // audio.play().catch(e => console.log('Audio play failed', e));
}

// "No" button evasion logic
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');

if (noBtn) {
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', moveButton); // For mobile
}

function moveButton() {
    // Move relative to its original position
    const x = (Math.random() - 0.5) * 300; // -150 to +150
    const y = (Math.random() - 0.5) * 300;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// Background Hearts
function createHearts() {
    const bg = document.querySelector('.background-hearts');
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 5 + 5 + 's'; // 5-10s

    bg.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHearts, 500);

// Confetti Effect
function createConfetti() {
    const colors = ['#8B0000', '#FFC0CB', '#FFD700', '#FFF'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');

        // Random position
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';

        // Random color
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Random animation duration
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';

        document.body.appendChild(confetti);

        // Cleanup
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}
