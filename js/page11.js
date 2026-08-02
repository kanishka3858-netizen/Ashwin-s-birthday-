// ==========================================
// ELEMENTS
// ==========================================

const container = document.getElementById("cardsContainer");
const popup = document.getElementById("wishPopup");
const popupWish = document.getElementById("popupWish");
const closePopup = document.getElementById("closePopup");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const finalScreen = document.getElementById("finalScreen");
const nextPage = document.getElementById("nextPage");

const scratchSound = document.getElementById("scratchSound");

// ==========================================
// WISHES
// ==========================================

const wishes = [

"May every dream you chase become reality. 💜",

"May happiness always find you.",

"Stay healthy and keep smiling every day.",

"You deserve endless success.",

"Never stop believing in yourself.",

"May laughter fill your life.",

"You make everyone's life brighter.",

"May every year be better than the last.",

"Stay kind. Stay amazing.",

"Keep creating beautiful memories.",

"May luck always stand beside you.",

"Believe in your dreams.",

"You are stronger than you know.",

"May peace always stay with you.",

"Enjoy every little moment.",

"The future has amazing things waiting.",

"You are loved more than you know.",

"Always be proud of yourself.",

"🎉 Happy 19th Birthday Ashwin ❤️"

];

// ==========================================
// VARIABLES
// ==========================================

let revealed = 0;

let scratchCards = [];

// ==========================================
// CREATE CARDS
// ==========================================

createCards();

function createCards(){

    wishes.forEach((wish,index)=>{

        const card = document.createElement("div");

        card.className = "card";

        if(index===18){

            card.classList.add("final");

        }

        const content = document.createElement("div");

        content.className = "cardContent";

        content.innerHTML = `

            <h3>🎁 Scratch Me</h3>

            <p>Wish ${index+1}</p>

        `;

        const canvas = document.createElement("canvas");

        canvas.width = 220;

        canvas.height = 140;

        card.appendChild(content);

        card.appendChild(canvas);

        container.appendChild(card);

        setupScratch(canvas,wish,index);

    });

}
// ==========================================
// SCRATCH SETUP
// ==========================================

function setupScratch(canvas,wish,index){

    const ctx = canvas.getContext("2d");

    ctx.fillStyle="#B8B8B8";

    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    ctx.font="bold 20px Poppins";

    ctx.textAlign="center";

    ctx.fillText(
        "SCRATCH HERE",
        canvas.width/2,
        canvas.height/2
    );

    ctx.globalCompositeOperation="destination-out";

    let scratching=false;

    let cleared=0;

    canvas.addEventListener("pointerdown",()=>{

        scratching=true;

        if(scratchSound){

            scratchSound.currentTime=0;

            scratchSound.play().catch(()=>{});

        }

    });

    canvas.addEventListener("pointerup",()=>{

        scratching=false;

        checkReveal();

    });

    canvas.addEventListener("pointerleave",()=>{

        scratching=false;

    });

    canvas.addEventListener("pointermove",(e)=>{

        if(!scratching) return;

        const rect=canvas.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        ctx.beginPath();

        ctx.arc(x,y,18,0,Math.PI*2);

        ctx.fill();

    });

    function checkReveal(){

        const pixels=ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;

        let transparent=0;

        for(let i=3;i<pixels.length;i+=4){

            if(pixels[i]===0){

                transparent++;

            }

        }

        const percent=
        transparent/(canvas.width*canvas.height);

        if(percent>0.45 && !canvas.dataset.done){

            canvas.dataset.done="true";

            canvas.style.display="none";

            revealWish(wish,index);

        }

    }

}
// ==========================================
// REVEAL WISH
// ==========================================

function revealWish(wish,index){

    revealed++;

    popupWish.innerHTML=wish;

    popup.classList.remove("hidden");

    updateProgress();

    animateCard(index);

    if(revealed===19){

        setTimeout(showFinalScreen,1200);

    }

}

// ==========================================
// UPDATE PROGRESS
// ==========================================

function updateProgress(){

    const percent=(revealed/19)*100;

    progressFill.style.width=percent+"%";

    progressText.innerHTML=`${revealed} / 19`;

}

// ==========================================
// CARD FLIP
// ==========================================

function animateCard(index){

    const card=document.querySelectorAll(".card")[index];

    card.style.transition="0.6s";

    card.style.transform="rotateY(180deg) scale(1.05)";

    setTimeout(()=>{

        card.style.transform="rotateY(0deg)";

        card.querySelector(".cardContent").innerHTML=`

        <div style="font-size:42px;">💜</div>

        <h3 style="margin-top:10px;">
            Wish Revealed
        </h3>

        <p style="margin-top:10px;">
            ✓ Completed
        </p>

        `;

    },300);

}

// ==========================================
// CLOSE POPUP
// ==========================================

closePopup.onclick=()=>{

    popup.classList.add("hidden");

}

// ==========================================
// FINAL SCREEN
// ==========================================

function showFinalScreen(){

    popup.classList.add("hidden");

    finalScreen.classList.remove("hidden");

    startFireworks();

}

// ==========================================
// NEXT PAGE
// ==========================================

nextPage.onclick=()=>{

    window.location.href="page12.html";

}

// ==========================================
// FIREWORKS
// ==========================================

const canvas=document.getElementById("fireworks");

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

});

let particles=[];

function startFireworks(){

    setInterval(createFirework,700);

    animateFireworks();

}

function createFirework(){

    const x=Math.random()*canvas.width;

    const y=Math.random()*canvas.height*0.45;

    for(let i=0;i<80;i++){

        particles.push({

            x,

            y,

            angle:Math.random()*Math.PI*2,

            speed:2+Math.random()*4,

            radius:2+Math.random()*2,

            alpha:1,

            color:[
                "#FFD93D",
                "#FF6EC7",
                "#8E7CFF",
                "#7AF5FF",
                "#FFFFFF"
            ][Math.floor(Math.random()*5)]

        });

    }

}

function animateFireworks(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.x+=Math.cos(p.angle)*p.speed;

        p.y+=Math.sin(p.angle)*p.speed;

        p.speed*=0.98;

        p.alpha-=0.01;

        ctx.globalAlpha=Math.max(p.alpha,0);

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);

        ctx.fillStyle=p.color;

        ctx.shadowBlur=12;

        ctx.shadowColor=p.color;

        ctx.fill();

        if(p.alpha<=0){

            particles.splice(index,1);

        }

    });

    ctx.globalAlpha=1;

    requestAnimationFrame(animateFireworks);

}