// Video switching functions
const video = document.getElementById('moodVideo');
const videoSource = document.getElementById('videoSource');

function playHappy() {
    if (videoSource.src.indexOf('Happy.mp4') === -1) {
        videoSource.src = 'Happy.mp4';
        video.load();
        video.play();
    }
}

function playSad() {
    if (videoSource.src.indexOf('Sad.mp4') === -1) {
        videoSource.src = 'Sad.mp4';
        video.load();
        video.play();
    }
}

// Create floating hearts background
function createFloatingHearts() {
    const container = document.getElementById('hearts');
    const hearts = ['💕', '💗', '💖', '💓', '❤️', '💘', '💝'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createHeart(container, hearts);
        }, i * 300);
    }
    
    // Keep creating hearts
    setInterval(() => {
        createHeart(container, hearts);
    }, 500);
}

function createHeart(container, hearts) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';
    heart.style.fontSize = (15 + Math.random() * 20) + 'px';
    container.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Initialize floating hearts
createFloatingHearts();

// No button keeps running away!
function moveButton() {
    const btn = document.getElementById('noBtn');
    const card = btn.closest('.card');
    const cardRect = card.getBoundingClientRect();
    
    // Random position within reasonable bounds
    const maxX = cardRect.width - btn.offsetWidth - 100;
    const maxY = 200;
    
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    btn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    
    // Change button text to funny messages
    const messages = ['No way!', 'Try again!', 'Nope!', 'Not happening!', 'Nice try!', 'Can\'t catch me!', '😜', 'Hehe!'];
    btn.textContent = messages[Math.floor(Math.random() * messages.length)];
}

// Yes button celebration!
function sayYes() {
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    
    // Create confetti
    createConfetti();
    
    // More confetti bursts
    setTimeout(createConfetti, 500);
    setTimeout(createConfetti, 1000);
    setTimeout(createConfetti, 1500);
}

function createConfetti() {
    const colors = ['#ff6b9d', '#ff9a9e', '#fecfef', '#fff', '#e74c8c', '#ffb6c1', '#ff69b4'];
    const shapes = ['❤️', '💕', '💖', '✨', '🌹', '💝'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.fontSize = (10 + Math.random() * 20) + 'px';
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            document.body.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 30);
    }
}
