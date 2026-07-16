/*=========================================
    EMAIL VERIFIED
    LCC BAIS WELLNESS PORTAL
=========================================*/

const continueBtn = document.getElementById("continueBtn");

/*==============================
PAGE LOAD
==============================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    document.body.style.transition = "opacity .8s";

    setTimeout(() => {

        document.body.style.opacity = "1";

    },100);

});

/*==============================
CONTINUE BUTTON
==============================*/

continueBtn.addEventListener("click", () => {

    continueBtn.disabled = true;

    continueBtn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';

    setTimeout(() => {

        window.location.href = "student-information.html";

    },1200);

});

/*==============================
FLOATING PARTICLES
==============================*/

for(let i = 0; i < 20; i++){

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.position = "fixed";

    particle.style.width = Math.random()*8 + 4 + "px";

    particle.style.height = particle.style.width;

    particle.style.background = "rgba(116,255,156,.25)";

    particle.style.borderRadius = "50%";

    particle.style.left = Math.random()*100 + "vw";

    particle.style.top = Math.random()*100 + "vh";

    particle.style.pointerEvents = "none";

    particle.style.zIndex = "0";

    particle.style.animation =
        `float ${6 + Math.random()*6}s linear infinite`;

    document.body.appendChild(particle);

}

/*====================================
        CUSTOM CURSOR
====================================*/

const cursor = document.querySelector(".cursor");
const cursorTrail = document.querySelector(".cursor-trail");

if(cursor && cursorTrail){

    let mouseX = 0;
    let mouseY = 0;

    let trailX = 0;
    let trailY = 0;

    document.addEventListener("mousemove",(e)=>{

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";

    });

    function animateCursor(){

        trailX += (mouseX - trailX) * 0.18;
        trailY += (mouseY - trailY) * 0.18;

        cursorTrail.style.left = trailX + "px";
        cursorTrail.style.top = trailY + "px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    document.querySelectorAll("button,a,input").forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            cursor.classList.add("active");
            cursorTrail.classList.add("active");

        });

        item.addEventListener("mouseleave",()=>{

            cursor.classList.remove("active");
            cursorTrail.classList.remove("active");

        });

    });

}