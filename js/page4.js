/*=========================================
        PAGE 4 - BIRTHDAY ADVENTURE JS
=========================================*/


let hearts = 0;

let progress = 0;



/*=========================================
            START QUEST
=========================================*/


function startQuest(number){


    // Hide all quests

    document.querySelectorAll(".quest-box")
    .forEach(box=>{

        box.style.display="none";

    });



    // Show selected quest

    let quest = document.getElementById("quest"+number);


    quest.style.display="block";


    quest.scrollIntoView({

        behavior:"smooth",

        block:"center"

    });


}





/*=========================================
            COMPLETE QUEST
=========================================*/


function completeQuest(number){


    hearts++;


    progress += 33.33;



    document.getElementById("heartCount")
    .innerHTML = hearts;



    document.getElementById("progress")
    .style.width = progress+"%";



    createSparkles();



    let button =
    event.target;


    button.innerHTML =
    "Completed ❤️";



    button.disabled=true;



    button.style.opacity="0.6";



    if(hearts>=3){

        unlockReward();

    }


}





/*=========================================
            UNLOCK REWARD
=========================================*/


function unlockReward(){


    setTimeout(()=>{


        document.getElementById("reward")
        .style.display="block";



        document.getElementById("reward")
        .scrollIntoView({

            behavior:"smooth"

        });



    },1000);



}







/*=========================================
            SPARKLE EFFECT
=========================================*/


function createSparkles(){


    for(let i=0;i<20;i++){


        let sparkle =
        document.createElement("span");



        sparkle.innerHTML="✨";



        sparkle.style.position="fixed";


        sparkle.style.left =
        Math.random()*100+"vw";



        sparkle.style.top =
        Math.random()*100+"vh";



        sparkle.style.fontSize =
        "25px";



        sparkle.style.animation =
        "fadeUp 1.5s ease";



        sparkle.style.pointerEvents="none";



        document.body.appendChild(sparkle);



        setTimeout(()=>{


            sparkle.remove();


        },1500);



    }


}






/*=========================================
            PAGE TRANSITION
=========================================*/


function nextPage(){


    document.getElementById("fade")
    .classList.add("active");



    setTimeout(()=>{


        window.location.href=
        "page5.html";



    },800);



}
function checkMemory(card,isCorrect){

    if(card.classList.contains("done")) return;

    card.classList.add("done");
    card.classList.add("flip");

    if(isCorrect){

        hearts++;
        progress = 33;

        document.getElementById("heartCount").innerHTML = hearts;
        document.getElementById("progress").style.width = progress + "%";

        setTimeout(()=>{
            alert("🎉 Memory Found!");
        },300);

    }else{

        setTimeout(()=>{

            card.classList.remove("flip");
            card.classList.remove("done");

        },1000);

    }

}
function checkEnvelope(envelope,isCorrect){

    if(envelope.classList.contains("done")) return;

    envelope.classList.add("done");

    if(isCorrect){

        envelope.classList.add("correct");

        envelope.innerHTML="💌";

        hearts++;
        progress=66;

        document.getElementById("heartCount").innerHTML=hearts;
        document.getElementById("progress").style.width=progress+"%";

        setTimeout(()=>{

            alert("💌 Secret Message\n\nYou are one of the best things that ever happened.\nHappy Birthday My dear Hbbbbbbb ❤️");

        },300);

    }

    else{

        envelope.classList.add("wrong");

        envelope.innerHTML="📭";

        setTimeout(()=>{

            envelope.innerHTML="✉️";

            envelope.classList.remove("wrong");
            envelope.classList.remove("done");

        },800);

    }

}
function checkRose(rose,isCorrect){

    if(rose.classList.contains("done")) return;

    rose.classList.add("done");

    if(isCorrect){

        rose.classList.add("correct");

        rose.innerHTML="🌸";

        hearts++;

        progress=100;

        document.getElementById("heartCount").innerHTML=hearts;

        document.getElementById("progress").style.width="100%";

        setTimeout(()=>{

            unlockReward();

        },800);

    }

    else{

        rose.classList.add("wrong");

        rose.innerHTML="🥀";

        setTimeout(()=>{

            rose.innerHTML="🌹";

            rose.classList.remove("wrong");

            rose.classList.remove("done");

        },800);

    }

}