const PASSWORD = "ashwin18";

let attempts = 4;

const passwordInput = document.getElementById("password");
const unlockBtn = document.getElementById("unlockBtn");

const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

const hintCard = document.getElementById("hintCard");
const success = document.getElementById("success");

const heart = document.getElementById("heart");
const lock = document.getElementById("lock");

unlockBtn.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        checkPassword();

    }

});

function checkPassword(){

    const value = passwordInput.value.trim().toLowerCase();

    if(value === PASSWORD){

        unlockHeart();

        return;

    }

    /* ---------- Easter Eggs ---------- */

    if(value === "ashwin"){

        message.innerHTML =
        "💜 You're very close... You're only missing one more part.";

        shakeHeart();

        passwordInput.value="";

        return;

    }

    if(value === "18"){

        message.innerHTML =
        "✨ That's only half of the answer.";

        shakeHeart();

        passwordInput.value="";

        return;

    }

    if(value === "kanishka"){

        message.innerHTML =
        "🤭 Awww... that's sweet, but that's not the password.";

        shakeHeart();

        passwordInput.value="";

        return;

    }

    /* ---------- Wrong Password ---------- */

    attempts--;

    attemptsText.innerHTML = attempts;

    if(attempts === 3){

        message.innerHTML =
        "🌸 That key doesn't fit this heart...";

    }

    else if(attempts === 2){

        message.innerHTML =
        "💜 Hmm... my heart is still locked.";

    }

    else if(attempts === 1){

        message.innerHTML =
        "✨ You're closer than you think.";

    }

    else{

        message.innerHTML =
        "💌 You've used all four chances.";

        hintCard.style.display = "block";

    }

    shakeHeart();

    passwordInput.value="";

}

function shakeHeart(){

    heart.animate([

        {transform:"translateX(-12px)"},

        {transform:"translateX(12px)"},

        {transform:"translateX(-12px)"},

        {transform:"translateX(12px)"},

        {transform:"translateX(0px)"}

    ],{

        duration:500

    });

}
/* ==========================================
   UNLOCK HEART
========================================== */

function unlockHeart(){

    message.innerHTML =
    "💜 You found the right key...";

    passwordInput.disabled = true;
    unlockBtn.disabled = true;

    lock.innerHTML = "🔓";

    lock.animate([

        {transform:"scale(1) rotate(0deg)"},
        {transform:"scale(1.4) rotate(20deg)"},
        {transform:"scale(1) rotate(0deg)"}

    ],{

        duration:700

    });

    heart.style.transition="all 1s ease";

    heart.style.transform="scale(1.35)";

    heart.style.filter=
    "drop-shadow(0 0 40px #ffb8ff)";

    document.body.style.transition="background 2s";

    createPetals();

    setTimeout(()=>{

        success.style.display="block";

        success.scrollIntoView({

            behavior:"smooth"

        });

        createSparkles();

        showPSNote();

    },1800);

}



/* ==========================================
   PETALS
========================================== */

function createPetals(){

    for(let i=0;i<60;i++){

        const petal=document.createElement("div");

        petal.innerHTML="🌸";

        petal.style.position="fixed";

        petal.style.left=Math.random()*100+"vw";

        petal.style.top="-30px";

        petal.style.fontSize=(16+Math.random()*20)+"px";

        petal.style.pointerEvents="none";

        petal.style.zIndex="999";

        petal.style.animation=
        `fall ${4+Math.random()*4}s linear forwards`;

        document.body.appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },8000);

    }

}



/* ==========================================
   SPARKLES
========================================== */

function createSparkles(){

    for(let i=0;i<35;i++){

        const star=document.createElement("div");

        star.innerHTML="✨";

        star.style.position="fixed";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.fontSize=(18+Math.random()*15)+"px";

        star.style.pointerEvents="none";

        star.style.animation="sparkle 2s ease";

        document.body.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },2200);

    }

}



/* ==========================================
   SECRET NOTE
========================================== */

function showPSNote(){

    const note=document.createElement("div");

    note.className="ps-note";

    note.innerHTML=`

    <h3>💌 P.S.</h3>

    <p>

    Thanks for taking the time
    to unlock my heart instead
    of giving up.

    <br><br>

    That means more than
    you know. 💜

    </p>

    `;

    document.body.appendChild(note);

}



/* ==========================================
   NEXT PAGE
========================================== */

document.getElementById("continueBtn")
.addEventListener("click",()=>{

    window.location.href="page13.html";

});



/* ==========================================
   EXTRA ANIMATIONS
========================================== */

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:
translateY(-40px)
rotate(0deg);

opacity:1;

}

100%{

transform:
translateY(110vh)
rotate(720deg);

opacity:0;

}

}

@keyframes sparkle{

0%{

transform:scale(.3);

opacity:0;

}

50%{

transform:scale(1.4);

opacity:1;

}

100%{

transform:scale(.3);

opacity:0;

}

}

.ps-note{

position:fixed;

bottom:25px;

right:25px;

width:250px;

padding:20px;

border-radius:22px;

background:rgba(255,255,255,.18);

backdrop-filter:blur(18px);

border:1px solid rgba(255,255,255,.3);

color:white;

animation:fadeUp 1s;

z-index:1000;

box-shadow:
0 15px 40px rgba(0,0,0,.25);

}

.ps-note h3{

margin-bottom:12px;

}

.ps-note p{

line-height:1.7;

font-size:14px;

}

@media(max-width:600px){

.ps-note{

left:15px;

right:15px;

bottom:15px;

width:auto;

}

}

`;

document.head.appendChild(style);