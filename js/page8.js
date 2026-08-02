/* ==========================================
        STARS
========================================== */

const stars = document.getElementById("stars");

for(let i=0;i<250;i++){

    const star=document.createElement("div");

    star.className="star";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDuration=(Math.random()*4+2)+"s";

    stars.appendChild(star);

}

/* ==========================================
        PETALS
========================================== */

const petals=document.getElementById("petals");

for(let i=0;i<25;i++){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=(Math.random()*8+10)+"s";

    petal.style.animationDelay=Math.random()*8+"s";

    petal.style.fontSize=(Math.random()*12+16)+"px";

    petals.appendChild(petal);

}

/* ==========================================
        INTRO TYPEWRITER
========================================== */

const introText=[
"If life gave me another chance...",
"",
"If we met again...",
"",
"I'd still choose to become your friend."
];

const typing=document.getElementById("typingText");

let line=0;

function typeIntro(){

if(line>=introText.length)return;

const p=document.createElement("p");

typing.appendChild(p);

let text=introText[line];

let i=0;

function type(){

if(i<text.length){

p.innerHTML+=text.charAt(i);

i++;

setTimeout(type,45);

}

}

type();

line++;

setTimeout(typeIntro,1700);

}

typeIntro();
/* ==========================================
        SCROLL REVEAL
========================================== */

const cards=document.querySelectorAll(".memoryCard");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.25
});

cards.forEach((card,index)=>{

if(index%2===0){

card.style.transform="translateX(-120px)";
}else{

card.style.transform="translateX(120px)";
}

observer.observe(card);

});
/* ==========================================
        FINAL TYPEWRITER
========================================== */

const finalLines = [

"💜 If we meet again...",

"😊 I'd still laugh at your jokes.",

"📸 I'd still make countless memories with you.",

"😂 I'd still annoy you every chance I get.",

"🎂 I'd still celebrate your birthday.",

"🌸 Because some friendships...",

"💖 ...are worth choosing again and again.",

"✨ Happy 19th Birthday, Ashwin! 💜"

];

const finalBox=document.getElementById("finalTyping");

const finalObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

startFinalTyping();

finalObserver.disconnect();

}

});

},{
threshold:.5
});

finalObserver.observe(finalBox);

let started=false;

function startFinalTyping(){

if(started)return;

started=true;

let index=0;

function nextLine(){

if(index>=finalLines.length)return;

const p=document.createElement("p");

finalBox.appendChild(p);

let text=finalLines[index];

let i=0;

function type(){

if(i<text.length){

p.innerHTML+=text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

index++;

setTimeout(nextLine,1600);

}

nextLine();

}
/* ==========================================
        HEART BURST
========================================== */

const btn = document.getElementById("continueBtn");

btn.addEventListener("mouseenter",()=>{

    for(let i=0;i<20;i++){

        const heart=document.createElement("div");

        heart.className="floatingHeart";

        const emojis=["💜","✨","🌸","🦋","💖"];

        heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

        heart.style.left=(window.innerWidth/2+(Math.random()*220-110))+"px";

        heart.style.top=(window.innerHeight-180)+"px";

        heart.style.animationDelay=(Math.random()*.4)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },4000);

    }

});

/* ==========================================
        NEXT PAGE
========================================== */

btn.addEventListener("click",()=>{

    btn.innerHTML="See You On The Next Surprise... 💜✨";

    setTimeout(()=>{

        window.location.href="page9.html";

    },1200);

});

