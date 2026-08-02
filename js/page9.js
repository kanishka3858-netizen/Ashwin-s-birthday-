/*==================================================
                ONE WISH FOR YOU
                FINAL JS
==================================================*/

const wishes = [

{
title:"🌸 First Wish 🌸",

message:"May every sunrise fill your heart with happiness, every smile stay genuine, and every day bring you a little more peace. ☀️💜✨"
},

{
title:"🦋 Second Wish 🦋",

message:"May every dream you secretly hold become reality one day. Believe in yourself, keep moving forward, and never stop chasing the life you deserve. 🌙⭐💫"
},

{
title:"🎂 Final Wish 🎂",

message:"May your life always be filled with laughter 😂, endless adventures 🌍, good health 🌿, beautiful memories 📸, success 🏆, love ❤️, and people who truly care about you. Happy 19th Birthday! 🎉🎁🎈"
}

];

let currentWish = 0;
let activated = false;

/*=========================================
            CRYSTAL CLICK
=========================================*/

crystal.addEventListener("click",()=>{

if(activated) return;

activated=true;

touchText.style.opacity="0";

crystal.style.pointerEvents="none";

activateCrystal();

});

/*=========================================
        CRYSTAL MAGIC
=========================================*/

function activateCrystal(){

crystal.animate([

{
transform:"scale(1)"
},

{
transform:"scale(1.15)"
},

{
transform:"scale(.95)"
},

{
transform:"scale(1)"
}

],{

duration:1400,

easing:"ease-in-out"

});

createSparkles();

setTimeout(()=>{

showWish();

},1600);

}

/*=========================================
        SHOW WISH
=========================================*/

function showWish(){

wishCard.style.display="block";

wishCard.animate([

{

opacity:0,

transform:"translateY(50px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:700,

fill:"forwards"

});

wishTitle.textContent=wishes[currentWish].title;

typeWriter(

wishMessage,

wishes[currentWish].message,

35

);

}

/*=========================================
        NEXT BUTTON
=========================================*/

nextWish.addEventListener("click",()=>{

currentWish++;

if(currentWish<3){

wishTitle.textContent=wishes[currentWish].title;

wishMessage.innerHTML="";

typeWriter(

wishMessage,

wishes[currentWish].message,

35

);

}else{

finishMagic();

}

});

/*=========================================
        TYPEWRITER
=========================================*/

function typeWriter(element,text,speed){

element.innerHTML="";

let i=0;

let typing=setInterval(()=>{

element.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(typing);

}

},speed);

}

function finishMagic(){

nextWish.style.display="none";

wishTitle.innerHTML="💜 One Final WISH 💜";

wishMessage.innerHTML=`

🌸 May your heart always stay kind.<br><br>

✨ May every challenge make you stronger.<br><br>

🌙 May every dream find its way to you.<br><br>

🎂 May this year be filled with happiness, laughter, success, and unforgettable moments.<br><br>

🎁 Wishing you a magical 19th birthday, Ashwin! 🥳🎉🎈🎂💜<br><br>

🌟 Never stop smiling... because your smile makes the world a little brighter. ✨😊

`;

continueBtn.style.display="inline-block";

continueBtn.animate([

{
opacity:0,
transform:"translateY(20px)"
},

{
opacity:1,
transform:"translateY(0)"
}

],{

duration:700,
fill:"forwards"

});

}
/*=========================================
        CONTINUE
=========================================*/

continueBtn.addEventListener("click",()=>{

window.location.href="page10.html";

});

/*=========================================
        SPARKLES
=========================================*/

function createSparkles(){

for(let i=0;i<80;i++){

let star=document.createElement("div");

star.className="magic";

document.body.appendChild(star);

star.style.left=Math.random()*window.innerWidth+"px";

star.style.top=Math.random()*window.innerHeight+"px";

star.style.animationDelay=Math.random()*1.5+"s";

setTimeout(()=>{

star.remove();

},2500);

}

}