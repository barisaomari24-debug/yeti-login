const email = document.getElementById("email");
const password = document.getElementById("password");
const leftEye = document.querySelector(".left-eye");
const rightEye = document.querySelector(".right-eye");
const leftHand = document.querySelector(".left-hand");
const rightHand = document.querySelector(".right-hand");
const toggle = document.querySelector(".toggle-mode");
const body = document.body;

// Eyes follow cursor
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    leftEye.style.transform = `translate(${x}px, ${y}px)`;
    rightEye.style.transform = `translate(${x}px, ${y}px)`;
});

// Cover eyes on password focus
password.addEventListener("focus", () => {
    leftHand.style.transform = "translateY(-60px) rotate(-30deg)";
    rightHand.style.transform = "translateY(-60px) rotate(30deg)";
});

// Uncover eyes
password.addEventListener("blur", () => {
    leftHand.style.transform = "translateY(0px)";
    rightHand.style.transform = "translateY(0px)";
});

// Dark mode toggle
toggle.addEventListener("click", () => {
    body.classList.toggle("dark");
});

// Generate particles
const particles = document.querySelector(".particles");

for (let i = 0; i < 40; i++) {
    let span = document.createElement("span");
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = (Math.random() * 5 + 5) + "s";
    particles.appendChild(span);
}
