// ===========================
// PAGE 7 - AI PERSONALITY SCANNER
// ===========================

const scanBtn = document.getElementById("scanBtn");
const loadingBox = document.getElementById("loadingBox");
const loadingText = document.getElementById("loadingText");
const progress = document.getElementById("progress");
const results = document.getElementById("results");
const cards = document.querySelectorAll(".card");
const certificate = document.getElementById("certificate");
const nextBtn = document.getElementById("nextBtn");

// Loading Messages
const messages = [
    "Initializing AI Engine...",
    "Connecting Neural Network...",
    "Scanning Personality...",
    "Analyzing Kindness...",
    "Detecting Humor...",
    "Measuring Friendship Energy...",
    "Checking Patience Level...",
    "Comparing With 8 Billion Humans...",
    "Preparing Final Report..."
];

scanBtn.addEventListener("click", startScan);

function startScan() {

    scanBtn.disabled = true;
    scanBtn.style.opacity = "0.6";

    loadingBox.classList.remove("hidden");

    let percent = 0;
    let messageIndex = 0;

    loadingText.textContent = messages[0];

    const interval = setInterval(() => {

        percent++;

        progress.style.width = percent + "%";

        // Change loading message
        if (percent % 12 === 0 && messageIndex < messages.length - 1) {

            messageIndex++;
            loadingText.textContent = messages[messageIndex];

        }

        if (percent >= 100) {

            clearInterval(interval);

            loadingText.textContent = "Scan Completed ✓";

            setTimeout(showResults, 800);

        }

    }, 45);

}

function showResults() {

    loadingBox.classList.add("hidden");

    results.classList.remove("hidden");

    cards.forEach((card, index) => {

        setTimeout(() => {

            card.classList.add("show");

        }, index * 900);

    });

    const totalTime = cards.length * 900 + 1200;

    setTimeout(() => {

        certificate.classList.remove("hidden");

        certificate.scrollIntoView({

            behavior: "smooth"

        });

        launchConfetti();

    }, totalTime);

}

// ===========================
// Confetti Effect
// ===========================

function launchConfetti() {

    for (let i = 0; i < 120; i++) {

        createParticle();

    }

}

function createParticle() {

    const particle = document.createElement("span");

    particle.className = "confetti";

    particle.style.left = Math.random() * window.innerWidth + "px";

    particle.style.top = "-20px";

    particle.style.animationDuration = (Math.random() * 2 + 3) + "s";

    particle.style.opacity = Math.random();

    particle.style.transform =
        `rotate(${Math.random() * 360}deg)`;

    const colors = [

        "#00FFFF",
        "#7C4DFF",
        "#64FFDA",
        "#FFFFFF",
        "#66CCFF"

    ];

    particle.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 6000);

}

// ===========================
// Continue Button
// ===========================

nextBtn.addEventListener("click", () => {

    // Change this later when Page 8 is ready

    window.location.href = "page8.html";

});