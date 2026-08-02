/*=========================================
            PAGE 3
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    const stars=document.getElementById("stars");
    const particles=document.getElementById("particles");
    const petals=document.getElementById("petals");

    const popup=document.getElementById("popup");
    const popupImage=document.getElementById("popupImage");
    const popupCaption=document.getElementById("popupCaption");
    const closePopup=document.getElementById("closePopup");

    const continueBtn=document.getElementById("continueBtn");
    const fade=document.getElementById("fade");

    /*=========================================
                STARS
    =========================================*/

    for(let i=0;i<90;i++){

        const star=document.createElement("span");

        star.style.position="absolute";

        star.style.width=Math.random()*3+2+"px";

        star.style.height=star.style.width;

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        star.style.borderRadius="50%";

        star.style.background="white";

        star.style.opacity=Math.random();

        star.style.animation=
        `twinkle ${2+Math.random()*4}s infinite`;

        stars.appendChild(star);

    }

    /*=========================================
                PARTICLES
    =========================================*/

    for(let i=0;i<30;i++){

        const p=document.createElement("span");

        p.style.position="absolute";

        p.style.width="8px";

        p.style.height="8px";

        p.style.left=Math.random()*100+"%";

        p.style.top=Math.random()*100+"%";

        p.style.borderRadius="50%";

        p.style.background="rgba(210,170,255,.45)";

        p.style.filter="blur(2px)";

        p.style.animation=
        `particle ${8+Math.random()*5}s linear infinite`;

        particles.appendChild(p);

    }

    /*=========================================
                FLOWER PETALS
    =========================================*/

    const petalsEmoji=["🌸","💜","✨"];

    setInterval(()=>{

        const petal=document.createElement("span");

        petal.innerHTML=
        petalsEmoji[Math.floor(Math.random()*petalsEmoji.length)];

        petal.style.position="absolute";

        petal.style.left=Math.random()*100+"vw";

        petal.style.top="-40px";

        petal.style.fontSize=18+Math.random()*12+"px";

        petal.style.opacity=.8;

        petal.style.transition="8s linear";

        petals.appendChild(petal);

        setTimeout(()=>{

            petal.style.transform=
            `translateY(${window.innerHeight+150}px)
             rotate(${360+Math.random()*360}deg)`;

        },50);

        setTimeout(()=>{

            petal.remove();

        },8500);

    },900);

    /*=========================================
                IMAGE POPUP
    =========================================*/

    const cards=document.querySelectorAll(".memory-card");

    cards.forEach(card=>{

        card.addEventListener("click",()=>{

            const img=card.querySelector("img");

            const caption=card.querySelector("span");

            popupImage.src=img.src;

            popupCaption.textContent=caption.textContent;

            popup.classList.add("active");

            document.body.style.overflow="hidden";

        });

    });

    closePopup.addEventListener("click",closeModal);

    popup.addEventListener("click",(e)=>{

        if(e.target===popup){

            closeModal();

        }

    });

    function closeModal(){

        popup.classList.remove("active");

        document.body.style.overflowY="auto";

    }

    /*=========================================
                CONTINUE
    =========================================*/

    continueBtn.addEventListener("click",()=>{

        fade.classList.add("active");

        setTimeout(()=>{

            window.location.href="page4.html";

        },800);

    });

});