document.addEventListener('DOMContentLoaded', () => {
    const petalsContainer = document.getElementById('petals-container');
    const backgroundLayer = document.getElementById('background-layer');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const celebrationOverlay = document.getElementById('celebration-overlay');

    // --- Petal Animation ---
    function createPetal() {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize size
        const size = Math.random() * 10 + 10; // 10px to 20px
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        
        // Randomize position
        petal.style.left = `${Math.random() * 100}vw`;
        
        // Randomize animation duration
        const duration = Math.random() * 5 + 5; // 5s to 10s
        petal.style.animationDuration = `${duration}s`;
        
        // Randomize color slightly
        const colors = ['#FFB7C5', '#FFD1DC', '#E5B7BE', '#FF69B4'];
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        petalsContainer.appendChild(petal);

        // Remove petal after animation
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }

    // Create petals periodically
    setInterval(createPetal, 300);


    // --- Firefly/Star Animation ---
    function createFirefly() {
        const firefly = document.createElement('div');
        firefly.classList.add('firefly');
        
        const size = Math.random() * 3 + 2;
        firefly.style.width = `${size}px`;
        firefly.style.height = `${size}px`;
        
        firefly.style.left = `${Math.random() * 100}vw`;
        firefly.style.top = `${Math.random() * 100}vh`;
        
        const duration = Math.random() * 10 + 10;
        firefly.style.animationDuration = `${duration}s, 2s`; // Move duration, fade duration

        backgroundLayer.appendChild(firefly);

        setTimeout(() => {
            firefly.remove();
        }, duration * 1000);
    }

    // Create fireflies periodically
    setInterval(createFirefly, 500);
    // Initial batch
    for(let i=0; i<20; i++) createFirefly();


    // --- Interaction ---
    yesBtn.addEventListener('click', () => {
        celebrationOverlay.classList.remove('hidden');
        // Small delay to allow display:block to apply before opacity transition
        setTimeout(() => {
            celebrationOverlay.classList.add('visible');
        }, 10);
        
        // Burst of petals/confetti could go here
        for(let i=0; i<50; i++) {
            setTimeout(createPetal, i * 50);
        }
    });

    // "No" button playfulness
    const noBtnTexts = [
        "no...",
        "are you sure?",
        "please?",
        "don't do this...",
        "i'm gonna cry...",
        "broken heart �"
    ];
    
    let hoverCount = 0;

    noBtn.addEventListener('mouseover', (e) => {
        // Move button away on hover sometimes
        if (Math.random() > 0.5) {
            moveButton(e.target);
        }
        
        // Change text occasionally
        if (hoverCount < noBtnTexts.length) {
             e.target.innerText = noBtnTexts[hoverCount % noBtnTexts.length];
             hoverCount++;
        }
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton(e.target);
        // alert("Nice try! But I really want you to say Yes! 😉"); // Removed alert for smoother experience
    });

    function moveButton(btn) {
        const x = Math.random() * (window.innerWidth - btn.offsetWidth);
        const y = Math.random() * (window.innerHeight - btn.offsetHeight);
        
        // Ensure it stays within viewport somewhat
        const safeX = Math.max(10, Math.min(x, window.innerWidth - 150));
        const safeY = Math.max(10, Math.min(y, window.innerHeight - 50));

        btn.style.position = 'fixed';
        btn.style.left = `${safeX}px`;
        btn.style.top = `${safeY}px`;
    }
});
