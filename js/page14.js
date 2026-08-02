/* ==========================
ELEMENTS
========================== */


const startDiary =
document.getElementById("startDiary");


const intro =
document.getElementById("intro");


const diarySection =
document.getElementById("diarySection");


const cover =
document.getElementById("cover");


const openBook =
document.getElementById("openBook");


const entryNumber =
document.getElementById("entryNumber");


const entryText =
document.getElementById("entryText");


const nextEntry =
document.getElementById("nextEntry");


const finalPage =
document.getElementById("finalPage");


const continueBtn =
document.getElementById("continueBtn");





/* ==========================
DIARY CONTENT
========================== */


const diaryEntries = [

{
title:"Entry 01 🌸",
text:"You have a way of making people feel comfortable around you without even trying."
},


{
title:"Entry 02 😊",
text:"Your smile can turn normal moments into happy memories."
},


{
title:"Entry 03 💜",
text:"You care about people more than you sometimes realise."
},


{
title:"Entry 04 ✨",
text:"You notice little things that most people usually miss."
},


{
title:"Entry 05 🌈",
text:"Your presence makes simple moments feel special."
},


{
title:"Entry 06 🌼",
text:"You are stronger than you think and you handle things beautifully."
},


{
title:"Entry 07 😂",
text:"Your fun side is one of the reasons memories become unforgettable."
},


{
title:"Entry 08 🤍",
text:"You make people feel listened to and valued."
},


{
title:"Entry 09 ☀️",
text:"You bring positivity even on difficult days."
},


{
title:"Entry 10 💫",
text:"You inspire people just by being yourself."
},


{
title:"Entry 11 🫶",
text:"Your genuine nature is something truly rare."
},


{
title:"Entry 12 ❤️",
text:"You are someone who deserves all the happiness and love in the world."
}

];



let currentPage = 0;





/* ==========================
START DIARY
========================== */


startDiary.addEventListener("click",()=>{


intro.style.display="none";


diarySection.style.display="flex";


});






/* ==========================
OPEN COVER
========================== */


openBook.addEventListener("click",()=>{


cover.classList.add("open");


setTimeout(()=>{


showEntry();


},800);


});






/* ==========================
SHOW ENTRY
========================== */


function showEntry(){


entryNumber.innerHTML =
diaryEntries[currentPage].title;


entryText.innerHTML =
diaryEntries[currentPage].text;


}







/* ==========================
TURN PAGE
========================== */


nextEntry.addEventListener("click",()=>{


currentPage++;


if(currentPage < diaryEntries.length){


showEntry();


}

else{


showFinal();


}


});








/* ==========================
FINAL PAGE
========================== */


function showFinal(){


diarySection.style.display="none";


finalPage.style.display="flex";


createHearts();


}






/* ==========================
HEART EFFECT
========================== */


function createHearts(){


for(let i=0;i<25;i++){


let heart=document.createElement("div");


heart.innerHTML="💜";


heart.style.position="fixed";


heart.style.left=
Math.random()*100+"vw";


heart.style.top="-30px";


heart.style.fontSize=
(20+Math.random()*20)+"px";


heart.style.animation=
"fall 5s linear";


document.body.appendChild(heart);



setTimeout(()=>{


heart.remove();


},5000);


}


}






/* ==========================
NEXT PAGE
========================== */


continueBtn.addEventListener("click",()=>{


window.location.href="page15.html";


});
/* ==========================
CSS HEART RAIN CREATOR
========================== */


const heartRain =
document.getElementById("heartRain");



function createHeartRain(){


setInterval(()=>{


let heart =
document.createElement("div");



heart.className="fallingHeart";



heart.style.left =
Math.random()*100+"vw";



heart.style.animationDuration =
(6 + Math.random()*6)+"s";



let size =
10 + Math.random()*20;



heart.style.width =
size+"px";


heart.style.height =
size+"px";



heart.style.setProperty(
"--heartSize",
size+"px"
);



heartRain.appendChild(heart);



setTimeout(()=>{

heart.remove();

},12000);



},350);



}



createHeartRain();