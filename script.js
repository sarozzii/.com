const enterBtn = document.getElementById("enterBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const bgMusic = document.getElementById("bgMusic");
const thankYou = document.getElementById("thankYou");

enterBtn.addEventListener("click", () => {
    bgMusic.play().catch(() => console.log("Autoplay blocked"));

    page1.classList.remove("active");

    setTimeout(() => {
        page1.classList.add("hidden");
        page2.classList.remove("hidden");
        page2.classList.add("active");

        startTypewriter();
        startWishes();
        setTimeout(() => {
            thankYou.classList.add("show");
        }, 9000);
    }, 700);
});

/* --- Typewriter --- */
const text = "Happy Birthday Sanu ❤️";
let index = 0;

function startTypewriter() {
    const tw = document.getElementById("typewriter");
    tw.textContent = "";
    index = 0;

    const interval = setInterval(() => {
        tw.textContent += text[index];
        index++;
        if (index >= text.length) clearInterval(interval);
    }, 120);
}

/* --- Wishes --- */
const messages = [
    "May your day be magical 💜",
    "You deserve all happiness 💕",
    "Keep smiling always 😊",
    "I love you so much jaan😘",
    "Stay blessed always 💗"
];

function randomColor() {
    const colors = ["#ffd1dc", "#ffe0ff", "#ffffff", "#ffb3e6", "#e6ccff"];
    return colors[Math.floor(Math.random() * colors.length)];
}

function startWishes() {
    setInterval(() => {
        const w = document.createElement("div");
        w.className = "wish";
        w.textContent = messages[Math.floor(Math.random() * messages.length)];
        w.style.background = randomColor();
        w.style.left = Math.random() * 70 + "%";

        document.getElementById("wishes").appendChild(w);
        setTimeout(() => w.remove(), 4000);
    }, 1500);
}

/* --- Sparkles + Heart Particles --- */
const canvas = document.getElementById("effectCanvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
onresize = resize;

let particles = [];

// click → sparkle + hearts
canvas.addEventListener("click", e => {
    for (let i = 0; i < 20; i++) {
        particles.push({
            x: e.clientX,
            y: e.clientY,
            size: Math.random() * 5 + 2,
            color: Math.random() > 0.5 ? "pink" : "white",
            type: Math.random() > 0.5 ? "heart" : "circle",
            speedX: (Math.random() - 0.5) * 4,
            speedY: (Math.random() - 0.5) * 4,
            life: 50
        });
    }
});

function drawHeart(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - size, y - size, x - size, y + size, x, y + size * 1.4);
    ctx.bezierCurveTo(x + size, y + size, x + size, y - size, x, y);
    ctx.fill();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.life--;

        ctx.globalAlpha = p.life / 50;
        ctx.fillStyle = p.color;

        if (p.type === "heart") {
            drawHeart(p.x, p.y, p.size);
        } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }

        if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
}
animate();
