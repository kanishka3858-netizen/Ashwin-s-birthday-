/*=========================================================
    PAGE 1 - PREPARING YOUR SURPRISE
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================================
        ELEMENTS
    =====================================================*/

    const starsContainer = document.getElementById("stars");
    const loadingText = document.getElementById("loadingText");
    const percentage = document.getElementById("percentage");
    const progressFill = document.querySelector(".progress-fill");
    const openButton = document.getElementById("openButton");
    const fadeScreen = document.getElementById("screenFade");

    /*=====================================================
        LOADING MESSAGES
    =====================================================*/

    const messages = [
        "✨ Gathering Precious Memories...",
        "📸 Looking Through Beautiful Moments...",
        "💌 Writing Something From The Heart...",
        "🎁 Wrapping Your Surprise...",
        "💜 Almost Ready..."
    ];

    /*=====================================================
        CREATE STARS
    =====================================================*/

    function createStars() {

        const totalStars = 180;

        for (let i = 0; i < totalStars; i++) {

            const star = document.createElement("span");

            star.classList.add("star");

            const size = Math.random() * 3 + 1;

            star.style.width = `${size}px`;
            star.style.height = `${size}px`;

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;

            star.style.opacity = Math.random();

            star.style.animationDuration =
                `${2 + Math.random() * 4}s`;

            star.style.animationDelay =
                `${Math.random() * 5}s`;

            starsContainer.appendChild(star);

        }

    }

    createStars();

    /*=====================================================
        LOADING ANIMATION
    =====================================================*/

    let progress = 0;

    let messageIndex = 0;

    const loader = setInterval(() => {

        progress++;

        progressFill.style.width = progress + "%";

        percentage.textContent = progress + "%";

        if (
            progress === 20 ||
            progress === 40 ||
            progress === 60 ||
            progress === 80
        ) {

            messageIndex++;

            loadingText.style.opacity = "0";

            setTimeout(() => {

                loadingText.textContent = messages[messageIndex];

                loadingText.style.opacity = "1";

            }, 250);

        }

        if (progress >= 100) {

            clearInterval(loader);

            loadingText.textContent =
                "💜 Everything is ready...";

            openButton.classList.add("show");

        }

    }, 45);

    /*=====================================================
        BUTTON
    =====================================================*/

    openButton.addEventListener("click", () => {

        fadeScreen.classList.add("active");

        setTimeout(() => {

            window.location.href = "page2.html";

        }, 900);

    });

});