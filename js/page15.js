/* ==========================
ELEMENTS
========================== */


const intro =
document.getElementById("intro");


const wishRoom =
document.getElementById("wishRoom");


const enterRoom =
document.getElementById("enterRoom");


const candle =
document.getElementById("candle");


const lightCandle =
document.getElementById("lightCandle");


const wishes =
document.getElementById("wishes");


const wishContainer =
document.getElementById("wishContainer");


const nextPage =
document.getElementById("nextPage");







/* ==========================
ENTER ROOM
========================== */


enterRoom.addEventListener("click",()=>{


intro.style.display="none";


wishRoom.style.display="flex";


});








/* ==========================
WISH DATA
========================== */


const wishList=[


"🌱 May you always grow into the person you dream of becoming.",


"⭐ May every effort you make bring you closer to success.",


"🌈 May your days always have happiness and peaceful moments.",


"🫶 May you always have people who truly value you.",


"💜 May you never forget how special you are."

];








/* ==========================
LIGHT CANDLE
========================== */


lightCandle.addEventListener("click",()=>{


candle.classList.add("lit");



lightCandle.innerHTML=

"Your Wishes Are Ready ✨";



setTimeout(()=>{


wishRoom.style.display="none";


showWishes();



},1800);



});







/* ==========================
SHOW WISHES
========================== */


function showWishes(){


wishes.style.display="flex";



wishList.forEach((wish,index)=>{


setTimeout(()=>{


let card=
document.createElement("div");


card.className="wishCard";


card.innerHTML=wish;



wishContainer.appendChild(card);



},index*700);



});


}







/* ==========================
NEXT PAGE
========================== */


nextPage.addEventListener("click",()=>{


window.location.href="page16.html";


});