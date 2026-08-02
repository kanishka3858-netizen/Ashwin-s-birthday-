/*=========================================
        PAGE 5 - DICE OF MEMORIES
=========================================*/

const stars = document.getElementById("stars");
const dice = document.getElementById("dice");
const rollButton = document.getElementById("rollButton");
const storyContainer = document.getElementById("storyContainer");
const continueButton = document.getElementById("continueButton");
const diceSound = document.getElementById("diceSound");
const dots = document.querySelectorAll(".dot");

let currentMemory = 0;
let rolling = false;

const memories = [

{
title:"Gratitude ❤️",
message:"Sometimes the best friendships begin unexpectedly. Thank you for becoming one of the most beautiful surprises in my life."
},

{
title:"Laughter 😂",
message:"Some of my favorite memories aren't photos. They're the moments where we laughed until we couldn't breathe."
},

{
title:"Trust 🤝",
message:"Thank you for always being someone I could talk to without pretending to be anyone else."
},

{
title:"Support 🌙",
message:"Life becomes easier when someone genuinely believes in you. Thank you for being that person."
},

{
title:"Birthday Wish 🎂",
message:"May this year bring you endless happiness, success, peace, and unforgettable memories."
},

{
title:"From Me To You 💜",
message:"No matter where life takes us, I'll always be grateful that I met you. Happy Birthday, Ashwin."
}

];

const roman = [
"I",
"II",
"III",
"IV",
"V",
"VI"
];

/*=========================================
            STARS
=========================================*/

function createStars(){

for(let i=0;i<180;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*3+"s";

star.style.animationDuration=(2+Math.random()*4)+"s";

stars.appendChild(star);

}

}

createStars();

/*=========================================
            BUTTON
=========================================*/

rollButton.addEventListener("click",rollDice);

function rollDice(){

if(rolling) return;

if(currentMemory>=memories.length) return;

rolling=true;

rollButton.disabled=true;

dice.classList.add("roll");

if(diceSound){

diceSound.currentTime=0;

diceSound.play();

}

setTimeout(()=>{

dice.classList.remove("roll");

createMemoryCard();

},1300);

}

/*=========================================
        CREATE CARD
=========================================*/

function createMemoryCard(){

const data=memories[currentMemory];

const card=document.createElement("div");

card.className="memory-card";

if(currentMemory%2==0){

card.classList.add("left");

}
else{

card.classList.add("right");

}

card.innerHTML=`

<div class="memory-number">

CHAPTER ${roman[currentMemory]}

</div>

<div class="memory-title">

${data.title}

</div>

<div class="memory-message"></div>

`;

storyContainer.appendChild(card);

setTimeout(()=>{

card.classList.add("show");

card.scrollIntoView({

behavior:"smooth",

block:"center"

});

},100);

dots[currentMemory].classList.add("active");

typeMessage(

card.querySelector(".memory-message"),

data.message

);

currentMemory++;

}

/*=========================================
        TYPEWRITER EFFECT
=========================================*/

function typeMessage(element,text){

    let index=0;

    element.innerHTML='<span class="cursor"></span>';

    const cursor=element.querySelector(".cursor");

    const typing=setInterval(()=>{

        if(index<text.length){

            cursor.insertAdjacentText(
                "beforebegin",
                text.charAt(index)
            );

            index++;

        }else{

            clearInterval(typing);

            cursor.remove();

            finishReveal();

        }

    },35);

}

/*=========================================
        AFTER EACH MEMORY
=========================================*/

function finishReveal(){

    rolling=false;

    if(currentMemory<memories.length){

        rollButton.disabled=false;

        rollButton.innerHTML="ROLL AGAIN 🎲";

    }

    else{

        rollButton.style.display="none";

        continueButton.style.display="block";

        continueButton.scrollIntoView({

            behavior:"smooth",

            block:"center"

        });

    }

}

/*=========================================
        CONTINUE
=========================================*/

continueButton.addEventListener("click",()=>{

    document.body.style.transition=".8s";

    document.body.style.opacity="0";

    setTimeout(()=>{

        window.location.href="page6.html";

    },800);

});

/*=========================================
        SMALL GLOW EFFECT
=========================================*/

document.addEventListener("click",(e)=>{

    if(!e.target.classList.contains("memory-card")) return;

    e.target.animate([

        {
            boxShadow:"0 0 0 rgba(255,255,255,0)"
        },

        {
            boxShadow:"0 0 45px rgba(185,120,255,.7)"
        },

        {
            boxShadow:"0 20px 50px rgba(0,0,0,.35)"
        }

    ],{

        duration:700

    });

});

/*=========================================
        BUTTON GLOW
=========================================*/

setInterval(()=>{

    if(rolling) return;

    rollButton.animate([

        {

            transform:"scale(1)"

        },

        {

            transform:"scale(1.04)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:1500

    });

},2500);