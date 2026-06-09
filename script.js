// Dynamic Typing Effect
const typingText = document.querySelector('.typing-text');
const words = ["HTML","CSS","JavaScript","Python Coder", "Java Coder", "CS Student", "Problem Solver"];
let wordIndex = 0;

function changeText() {
    if(typingText) {
        typingText.textContent = words[wordIndex];
        wordIndex = (wordIndex + 1) % words.length;
    }
}

setInterval(changeText, 2500);

// Mouse Move Effect on Project Cards
const projectBoxes = document.querySelectorAll('.project-box');

projectBoxes.forEach(box => {
    box.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = box.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        
        box.style.transform = `translateY(-10px) rotateX(${(y - 0.5) * 10}deg) rotateY(${(x - 0.5) * -10}deg)`;
    });

    box.addEventListener('mouseleave', () => {
        box.style.transform = 'translateY(0px) rotateX(0deg) rotateY(0deg)';
    });
});