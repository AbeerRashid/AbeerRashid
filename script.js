// 1. Typewriter Animation
const textElement = document.getElementById('typewriter');
const phrases = [
    "Contingent Workforce Strategy.",
    "VMS Platform Optimization.",
    "Full-Stack Programming.",
    "Operational Efficiency.",
    "Cost Optimization."
];

let i = 0;
let j = 0;
let currentPhrase = "";
let isDeleting = false;

function loop() {
    const fullPhrase = phrases[i];
    if (isDeleting) {
        currentPhrase = fullPhrase.substring(0, j - 1);
        j--;
    } else {
        currentPhrase = fullPhrase.substring(0, j + 1);
        j++;
    }
    textElement.innerHTML = currentPhrase;

    let speed = isDeleting ? 40 : 120;
    if (!isDeleting && j === fullPhrase.length) {
        isDeleting = true;
        speed = 2000;
    } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % phrases.length;
        speed = 500;
    }
    setTimeout(loop, speed);
}

// 2. Reveal on Scroll Logic
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// Start everything
document.addEventListener('DOMContentLoaded', () => {
    loop();
    reveal();
});