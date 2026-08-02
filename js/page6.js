/* =========================
   PAGE 6 - 18 REASONS JS
========================= */


const reasons = [

{
title:"Your Smile 😊",
text:"Because your smile has the power to make ordinary moments feel special."
},

{
title:"Your Kindness 🤍",
text:"Because your heart always finds a way to care for people around you."
},

{
title:"Your Loyalty 🌙",
text:"Because you value the people who truly matter in your life."
},

{
title:"Your Friendship 🫂",
text:"Because having a friend like you is something truly special."
},

{
title:"Your Support 🤝",
text:"Because you make difficult moments easier just by being there."
},

{
title:"Your Patience 🌿",
text:"Because you handle situations with a calm and beautiful mindset."
},

{
title:"Your Dreams ✨",
text:"Because your dreams deserve to become reality."
},

{
title:"Your Confidence 🔥",
text:"Because believing in yourself makes you stronger every day."
},

{
title:"Your Sense Of Humor 😂",
text:"Because you know how to turn moments into unforgettable memories."
},

{
title:"Your Memories 📸",
text:"Because every moment with you becomes a story worth remembering."
},

{
title:"Your Honesty 🌟",
text:"Because being genuine is one of your greatest qualities."
},

{
title:"Your Presence 🌌",
text:"Because some people make life better just by being around."
},

{
title:"Your Effort 💪",
text:"Because you always try your best, even when things get difficult."
},

{
title:"Your Growth 🌱",
text:"Because watching you become better is inspiring."
},

{
title:"Your Heart ❤️",
text:"Because your heart is what makes you truly special."
},

{
title:"Your Uniqueness 🪐",
text:"Because nobody can ever replace who you are."
},

{
title:"Your Future 🚀",
text:"Because your journey ahead is filled with endless possibilities."
},

{
title:"YOU, Ashwin 👑",
text:"Because the best reason will always be simply that you are you."
}

];



const container = document.getElementById("reasonContainer");


/* Create cards */

reasons.forEach((reason,index)=>{


let card=document.createElement("div");

card.className="reason-card";


card.innerHTML=`

<div class="reason-number">
${String(index+1).padStart(2,'0')}
</div>

<h3>
${reason.title}
</h3>

<p>
${reason.text}
</p>

`;


container.appendChild(card);


});





/* Start button scroll */


document.getElementById("startBtn")
.addEventListener("click",()=>{


document.querySelector(".reasons-section")
.scrollIntoView({

behavior:"smooth"

});


});





/* Card reveal on scroll */


const cards=document.querySelectorAll(".reason-card");


const observer=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}


});


},
{

threshold:.2

});



cards.forEach(card=>{

observer.observe(card);

});





/* Floating Hearts */


function createHeart(){


const heart=document.createElement("div");


heart.innerHTML="❤️";


heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-20px";

heart.style.fontSize=
(Math.random()*20+10)+"px";


heart.style.opacity=
Math.random();


heart.style.animation=
"heartFloat 6s linear";


heart.style.zIndex="5";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},6000);


}



setInterval(createHeart,700);





/* Continue Button */


function goNext(){


window.location.href="page7.html";


}