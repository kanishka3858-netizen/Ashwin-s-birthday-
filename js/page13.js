const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const funMessage = document.getElementById("funMessage");

const letterSection = document.getElementById("letterSection");

const nextBtn = document.getElementById("nextBtn");

const letterContent = document.getElementById("letterContent");

let escapeCount = 0;

const funnyMessages = [

"🤭 Nice try!",

"🌸 Nope!",

"💜 You're definitely reading this.",

"😂 That's not an option.",

"❤️ Just press YES already!",

"🥺 I spent so much time writing this...",

"💜 I know you're trying... 😂"

];



/* =====================================
      MOVE BUTTON
===================================== */

function moveButton(){

    escapeCount++;

    funMessage.innerHTML =

    funnyMessages[Math.min(

        escapeCount-1,

        funnyMessages.length-1

    )];



    const maxX =

    window.innerWidth - 180;

    const maxY =

    window.innerHeight - 100;



    const randomX =

    Math.random()*maxX;

    const randomY =

    Math.random()*maxY;



    noBtn.style.position = "fixed";

    noBtn.style.left = randomX+"px";

    noBtn.style.top = randomY+"px";

}



/* Desktop */

noBtn.addEventListener("mouseenter",moveButton);



/* Mobile */

noBtn.addEventListener("click",function(e){

    e.preventDefault();

    moveButton();

});



/* =====================================
      YES BUTTON
===================================== */

yesBtn.addEventListener("click",function(){

    document.querySelector(".buttons").style.display="none";

    funMessage.innerHTML=

    "🤭 I knew you'd choose this... 💜";



    setTimeout(()=>{

        letterSection.style.display="block";

        typeLetter();

    },1500);

});
/* =====================================
      LETTER CONTENT
===================================== */

const letterLines = [

"Dear Ashwin, 💜🌸",

"",

"You finally unlocked my heart... ❤️🔓",

"And I think you've truly earned the right ✨",

"to know what was hidden inside it. 💌",

"",

"Thank you... 🥹💜",

"For being one of the kindest people 🌼",

"I've ever met. 🌸🤍",

"",

"You probably don't even realise 🥺",

"how much happiness ☀️✨",

"you bring to the people around you. 💖",

"",

"Your smile... 😊",

"your kindness... 💜",

"your silly little moments... 😂🌸",

"they all make this world 🌍",

"a little brighter every single day. ✨🌷",

"",

"I'm really grateful 🙈💜",

"that our paths crossed. 🌸🤍",

"",

"Meeting you became one of those little moments 🌼",

"I'll always be thankful for. 🫶✨",

"",

"And no matter where life takes us... 🌍",

"I hope you always keep smiling. 😊💛",

"",

"Because your smile ✨",

"deserves to be seen every single day. ❤️🌸",

"",

"I hope this birthday 🎂🎉",

"brings you endless happiness 🌈",

"lots of laughter 😂",

"beautiful memories 📸",

"good health 🌿",

"success in everything you dream of 🌟",

"and people who always remind you",

"how amazing you truly are. 💜",

"",

"You deserve all the love ❤️",

"all the happiness 🌸",

"and every beautiful thing",

"this world has to offer. 🌎✨",

"",

"Never stop being the wonderful person",

"you already are. 🥹💖",

"",

"And if today made you smile 😊",

"then this little website",

"has already done its job. 💌🌷",

"",

"Happy 19th Birthday, 🎂🎈",

"my favourite person in the world. 💜🌎✨",

"Keep smiling... Always. 😊🌸❤️"

];



/* =====================================
      TYPEWRITER
===================================== */

let currentLine = 0;

function typeLetter(){

    if(currentLine >= letterLines.length){

        nextBtn.style.display = "inline-block";

        return;

    }

    const p = document.createElement("p");

    p.style.marginBottom = "14px";

    p.style.opacity = "0";

    p.style.transform = "translateY(20px)";

    p.style.transition = ".6s";

    p.innerHTML = letterLines[currentLine];

    letterContent.appendChild(p);

    setTimeout(()=>{

        p.style.opacity = "1";

        p.style.transform = "translateY(0)";

    },100);

    currentLine++;

    setTimeout(typeLetter,1000);

}



/* =====================================
      NEXT PAGE
===================================== */

nextBtn.addEventListener("click",()=>{

    window.location.href="page14.html";

});