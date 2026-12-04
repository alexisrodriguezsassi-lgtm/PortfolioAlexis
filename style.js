
const canvas = document.getElementById("dot-background");
const ctx = canvas.getContext("2d");

// PARAMÈTRES

const spacing = 26;
const dotSize = 2;
const mouseRadius = 110;
const maxScale = 2.5;

const growSpeed = 0.08;
const shrinkSpeed = 0.01;

let dotColor = [184, 179, 166];

const lightDotColor = [184, 179, 166];
const darkDotColor = [102, 102, 102];

const colorTransitionSpeed = 0.06;

// VARIABLES

let dots = [];

let mouse = {
    x: -1000,
    y: -1000
};

// CRÉATION DU QUADRILLAGE

function createGrid() {

    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];

    for (let x = spacing / 2; x < window.innerWidth; x += spacing) {

        for (let y = spacing / 2; y < window.innerHeight; y += spacing) {

            dots.push({
                x: x,
                y: y,
                scale: 1
            });

        }
    }
}

// POSITION DE LA SOURIS

window.addEventListener("pointermove", (event) => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

// INTERACTION TACTILE

window.addEventListener("pointerdown", (event) => {

    mouse.x = event.clientX;
    mouse.y = event.clientY;

});

window.addEventListener("pointerup", (event) => {

    if (event.pointerType === "touch") {
        resetMouse();
    }

});

function resetMouse() {
    mouse.x = -1000;
    mouse.y = -1000;
}

document.documentElement.addEventListener("pointerleave", resetMouse);
window.addEventListener("pointercancel", resetMouse);
window.addEventListener("blur", resetMouse);

// ANIMATION

function animate() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

   const targetColor = document.body.classList.contains("dark-mode")
    ? darkDotColor
    : lightDotColor;

dotColor = dotColor.map((color, i) => {
    return color + (targetColor[i] - color)
        * colorTransitionSpeed;
});

ctx.fillStyle = `rgb(${dotColor.join(",")})`;

    ctx.beginPath();

    dots.forEach(dot => {

        const distance = Math.hypot(
            mouse.x - dot.x,
            mouse.y - dot.y
        );

        let influence = Math.max(
            0,
            1 - distance / mouseRadius
        );

        // Courbe de déformation progressive

        influence = influence * influence * (3 - 2 * influence);

        const targetScale =
            1 + influence * (maxScale - 1);

        // Vitesse de formation et de déformation

        const speed = targetScale > dot.scale
            ? growSpeed
            : shrinkSpeed;

        dot.scale += (targetScale - dot.scale) * speed;

        // Affichage du point

        const radius = (dotSize / 2) * dot.scale;

        ctx.moveTo(dot.x + radius, dot.y);

        ctx.arc(
            dot.x,
            dot.y,
            radius,
            0,
            Math.PI * 2
        );

    });

    ctx.fill();

    requestAnimationFrame(animate);
}

// INITIALISATION

window.addEventListener("resize", createGrid);

createGrid();
animate();

const projects = document.getElementById("PROJETS");

const themeThreshold = 0.6;

function updateTheme() {

    const rect = projects.getBoundingClientRect();
    const threshold = window.innerHeight * themeThreshold;

    const isDark =
        rect.top < threshold &&
        rect.bottom > threshold;

    document.body.classList.toggle("dark-mode", isDark);
}

window.addEventListener("scroll", updateTheme, {
    passive: true
});

window.addEventListener("resize", updateTheme);

updateTheme();

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
    card.addEventListener("click", () => {
        const content = card.nextElementSibling;

        content.classList.toggle("active");
    });
});
