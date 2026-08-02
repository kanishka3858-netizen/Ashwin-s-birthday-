const gifts = document.querySelectorAll(".gift");
const popup = document.getElementById("popup");
const popupBody = document.getElementById("popupBody");
const closeBtn = document.getElementById("closeBtn");

let opened = [false,false,false];

const messages=[

`<h2>🤗 A Virtual Hug</h2>

<div class="hugEmoji">🧸💜</div>

<p>

Sending you the warmest hug ever... 🤗❤️

<br><br>

Whenever you feel tired...

Whenever life gets difficult...

Imagine this teddy giving you the biggest hug. 🌸

<br><br>

💜 You are never alone. 💜

</p>

<button class="hugBtn">

🤗 Hug Me

</button>`,

`<h2>🍫 Sweet Surprise</h2>

<div class="coupon">

🎁 FREE COUPON 🎁

<br><br>

🍕 One Pizza Treat

<br>

😂 Unlimited Laughs

<br>

🎮 One Gaming Night

<br>

🌙 One Peaceful Sleep

<br>

✨ Unlimited Happiness

</div>`,

`<h2>💜 A Special Gift</h2>

<p>

Some gifts are wrapped with ribbons...

<br><br>

Some gifts arrive as memories...

<br><br>

And some...

arrive as people.

<br><br>

🌸

Thank you for being one of the best people

to ever enter my life.

<br><br>

Happy Birthday Ashwin 🎂💜

</p>`

];

let currentGift = -1;

gifts.forEach((gift,index)=>{

gift.addEventListener("click",()=>{

gift.classList.add("open");

popup.style.display="flex";

popupBody.innerHTML=messages[index];

opened[index]=true;

currentGift=index;

});

});

closeBtn.onclick = () => {

    popup.style.opacity = "0";
    popup.style.transition = "0.5s";

    setTimeout(() => {

        popup.style.display = "none";
        popup.style.opacity = "1";

        if(currentGift === 2){

            // Disable all gifts
            gifts.forEach(gift => {
                gift.style.pointerEvents = "none";
            });

            // Show final message
            checkFinish();

        }

    },500);

};

document.addEventListener("click",(e)=>{

if(e.target.classList.contains("hugBtn")){

e.target.innerHTML="🤗 Hug Sent!";

createHearts();

}

});

function createHearts(){

for(let i=0;i<30;i++){

let heart=document.createElement("div");

heart.innerHTML="💜";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.top="100vh";

heart.style.fontSize=(18+Math.random()*25)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},4000);

}

}

function checkFinish(){

    if(opened.every(v => v)){

        // Wait 2.5 seconds after closing the popup
        setTimeout(()=>{

            let finish=document.createElement("div");

            finish.className="finishMessage";

            finish.innerHTML=`

            <h1>💜 Thank You 💜</h1>

            <p style="margin-top:20px;line-height:2;font-size:22px;">

            You opened every little surprise... 🎁✨

            <br><br>

            I hope at least one of them made you smile. 😊💜

            <br><br>

            Some presents last for a day...

            <br>

            Some people become a lifetime gift. 🌸

            <br><br>

            Happy Birthday once again, Ashwin! 🎂🎉🥳

            </p>

            <button onclick="location.href='page11.html'">

            Continue ➜

            </button>

            `;

            document.body.appendChild(finish);

        },2500);

    }

}