/*=========================================
            PAGE 2
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const continueBtn = document.getElementById("continueBtn");
    const music = document.getElementById("bgMusic");
    const fade = document.getElementById("fade");
    const stars = document.getElementById("stars");
    const particles = document.getElementById("particles");

    /*=========================================
                STARS
    =========================================*/

    for(let i = 0; i < 80; i++){

        const star = document.createElement("span");

        star.style.position = "absolute";
        star.style.width = Math.random() * 3 + 2 + "px";
        star.style.height = star.style.width;
        star.style.background = "white";
        star.style.borderRadius = "50%";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.opacity = Math.random();
        star.style.animation = `twinkle ${2 + Math.random() * 4}s infinite`;

        stars.appendChild(star);

    }

    /*=========================================
                PARTICLES
    =========================================*/

    for(let i = 0; i < 25; i++){

        const p = document.createElement("span");

        p.style.position = "absolute";
        p.style.width = "8px";
        p.style.height = "8px";
        p.style.borderRadius = "50%";
        p.style.background = "rgba(220,190,255,.45)";
        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";
        p.style.filter = "blur(2px)";
        p.style.animation = `particle ${8 + Math.random() * 6}s linear infinite`;

        particles.appendChild(p);

    }

    /*=========================================
                MUSIC
    =========================================*/

    function startMusic(){

        music.volume = 0.4;

        music.play().catch(() => {});

        document.removeEventListener("click", startMusic);

    }

    document.addEventListener("click", startMusic);

    /*=========================================
            TYPEWRITER MESSAGE
    =========================================*/

    const message = document.getElementById("typingMessage");

    const lines = [

        "🌸 Today is a very special day for me... 💜",

        "🤍 You know why...? ✨",

        "🎉 Because today is my favourite person's birthday! 🥳🎂💜",

        "🌍 A person who has never been fake to me since the day we met. 🤍🫶✨",

        "📱💌 A person whose one little notification is enough to brighten my entire day. ☀️💖😊",

        "😂💖 A person who always knows how to make me look at my phone and laugh like a complete maniac! 🤭🤣💜",

        "🌈🌷 A person who has unknowingly become one of the most precious parts of my life. 🥹💞",

        "🌟 Thank you for being exactly the wonderful person you are. 💖✨",

        "🎂🎁 So once again... 💜",

        "🎉🎊 Happy Birthday, Ashwin! 🥳🎂🎈🎁💜✨🌸🤍"

    ];

    let currentLine = 0;
    let currentChar = 0;

    function typeWriter(){

        if(currentLine >= lines.length){

            setTimeout(showFinalMessage,2000);

            return;

        }

        if(currentChar < lines[currentLine].length){

            message.innerHTML += lines[currentLine].charAt(currentChar);

            currentChar++;

            setTimeout(typeWriter,40);

        }

        else{

            message.innerHTML += "<br><br>";

            currentLine++;

            currentChar = 0;

            setTimeout(typeWriter,700);

        }

    }

    function showFinalMessage(){

        const finalLine = document.createElement("p");

        finalLine.className = "final-message";

        finalLine.innerHTML =
        "🤍 I hope today brings you as much happiness as you've brought into my life. 🌸💜✨";

        message.appendChild(finalLine);

        setTimeout(()=>{

            continueBtn.style.opacity = "1";
            continueBtn.style.transform = "translateY(0)";

        },1000);

    }

    typeWriter();

    /*=========================================
            CONTINUE BUTTON
    =========================================*/

    continueBtn.addEventListener("click",()=>{

        fade.classList.add("active");

        setTimeout(()=>{

            window.location.href = "page3.html";

        },800);

    });

});
function createHeart(){

    const container = document.querySelector(".heart-rain");

    const heart = document.createElement("div");

    heart.className = "css-heart";

    heart.style.left = Math.random()*100 + "vw";

    const size = 12 + Math.random()*22;

    heart.style.width = size + "px";
    heart.style.height = size + "px";

    heart.style.animationDuration =
        (4 + Math.random()*3) + "s";

    heart.style.background =
        `hsl(${320 + Math.random()*20},90%,75%)`;

    container.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },7000);

}


function startHeartRain(){

    const rain = setInterval(createHeart,100);

    setTimeout(()=>{
        clearInterval(rain);
    },10000);

}


window.addEventListener("load",startHeartRain);