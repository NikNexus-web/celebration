// ELEMENTS

const enterBtn = document.getElementById("enterBtn");

const intro = document.getElementById("intro");

const main = document.getElementById("main");

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");


// INTRO BUTTON

enterBtn.addEventListener("click", async function () {

    intro.classList.add("hide");

    main.classList.add("show");

    musicBtn.style.display = "block";

    try {

        await music.play();

        musicBtn.innerHTML = "🎵 MUSIC ON";

    } catch (error) {

        musicBtn.innerHTML = "🔇 MUSIC OFF";

    }

    startFireworks();

});


// MUSIC BUTTON

musicBtn.addEventListener("click", function () {

    if (music.paused) {

        music.play();

        musicBtn.innerHTML = "🎵 MUSIC ON";

    } else {

        music.pause();

        musicBtn.innerHTML = "🔇 MUSIC OFF";

    }

});


// STARS BACKGROUND

const starCanvas = document.getElementById("stars");

const starCtx = starCanvas.getContext("2d");

let stars = [];

function resizeStars() {

    starCanvas.width = window.innerWidth;

    starCanvas.height = window.innerHeight;

    stars = [];

    for (let i = 0; i < 150; i++) {

        stars.push({

            x: Math.random() * starCanvas.width,

            y: Math.random() * starCanvas.height,

            size: Math.random() * 2,

            speed: Math.random() * 0.5 + 0.1,

            opacity: Math.random()

        });

    }

}

function drawStars() {

    starCtx.clearRect(
        0,
        0,
        starCanvas.width,
        starCanvas.height
    );

    stars.forEach(function (star) {

        starCtx.beginPath();

        starCtx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        starCtx.fillStyle =
            `rgba(255,255,255,${star.opacity})`;

        starCtx.shadowBlur = 10;

        starCtx.shadowColor = "#d000ff";

        starCtx.fill();

        star.y -= star.speed;

        if (star.y < 0) {

            star.y = starCanvas.height;

            star.x = Math.random() * starCanvas.width;

        }

    });

    requestAnimationFrame(drawStars);

}

resizeStars();

drawStars();

window.addEventListener("resize", resizeStars);


// FIREWORKS

const fireCanvas = document.getElementById("fireworks");

const fireCtx = fireCanvas.getContext("2d");

let particles = [];

function resizeFireworks() {

    fireCanvas.width = window.innerWidth;

    fireCanvas.height = window.innerHeight;

}

resizeFireworks();

window.addEventListener("resize", resizeFireworks);


function createFirework(x, y) {

    const colors = [
        "#ff00cc",
        "#a000ff",
        "#ffffff",
        "#ff80e5",
        "#d000ff"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle =
            Math.PI * 2 * i / 65;

        const speed =
            Math.random() * 4 + 1;

        particles.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 100,

            color: color,

            size: Math.random() * 3 + 1

        });

    }

}


function animateFireworks() {

    fireCtx.clearRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );

    particles.forEach(function (p, index) {

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.025;

        p.life--;

        fireCtx.beginPath();

        fireCtx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        fireCtx.fillStyle = p.color;

        fireCtx.globalAlpha = p.life / 100;

        fireCtx.shadowBlur = 15;

        fireCtx.shadowColor = p.color;

        fireCtx.fill();

        if (p.life <= 0) {

            particles.splice(index, 1);

        }

    });

    fireCtx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


function startFireworks() {

    createFirework(
        window.innerWidth * 0.2,
        window.innerHeight * 0.3
    );

    createFirework(
        window.innerWidth * 0.8,
        window.innerHeight * 0.4
    );

    setInterval(function () {

        const x = Math.random() * window.innerWidth;

        const y = Math.random() * window.innerHeight * 0.6;

        createFirework(x, y);

    }, 1800);

}


// SCROLL REVEAL

const revealSections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform = "translateY(0)";

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealSections.forEach(function (section) {

    section.style.opacity = "0";

    section.style.transform = "translateY(40px)";

    section.style.transition = "1s ease";

    observer.observe(section);

});


// RANDOM FIREWORKS ON CLICK

document.addEventListener("click", function (event) {

    if (event.target.closest("button, a, video")) return;

    createFirework(event.clientX, event.clientY);

});