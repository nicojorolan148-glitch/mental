/*=====================================================
        LCC BAIS WELLNESS PORTAL
        VERIFY EMAIL
        PART 1
======================================================*/

/*====================================
        PAGE LOADER
====================================*/

window.addEventListener("load",()=>{

    const loader=document.getElementById("pageLoader");
    const progress=document.querySelector(".loader-progress");

    if(progress){

        progress.style.width="100%";

    }

    setTimeout(()=>{

        loader.style.opacity="0";
        loader.style.visibility="hidden";

        document.body.style.overflow="auto";

    },1800);

});

/*====================================
        FLOATING PARTICLES
====================================*/

const particleContainer=document.getElementById("particles");

function createParticles(){

    if(!particleContainer) return;

    for(let i=0;i<45;i++){

        const particle=document.createElement("span");

        particle.classList.add("particle");

        particle.style.left=Math.random()*100+"vw";

        particle.style.width=
        (2+Math.random()*5)+"px";

        particle.style.height=
        particle.style.width;

        particle.style.opacity=
        Math.random();

        particle.style.animationDuration=
        (8+Math.random()*10)+"s";

        particle.style.animationDelay=
        Math.random()*6+"s";

        particleContainer.appendChild(particle);

    }

}

createParticles();

/*====================================
        READY
====================================*/

console.log(
"%c📧 Verify Email Page Ready",
"color:#74ff9c;font-size:18px;font-weight:bold;"
);
/*=====================================================
        VERIFY EMAIL
        PART 2
======================================================*/

import { auth } from "./firebase.js";

import {
    sendEmailVerification,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/*====================================
        OPEN GMAIL
====================================*/

const gmailButton =
document.querySelector(".gmail-btn");

if(gmailButton){

    gmailButton.addEventListener("click",()=>{

        window.open(

            "https://mail.google.com",

            "_blank"

        );

    });

}

/*====================================
    RESEND VERIFICATION EMAIL
====================================*/

const resendButton =
document.getElementById("resendEmail");

const verifyMessage =
document.getElementById("verifyMessage");

if(resendButton){

    resendButton.addEventListener("click",async()=>{

        if(!auth.currentUser){

            verifyMessage.style.color="#ff8f8f";

            verifyMessage.innerHTML=

            "Please log in again before requesting another verification email.";

            return;

        }

        try{

            await sendEmailVerification(auth.currentUser);

            verifyMessage.style.color="#74ff9c";

            verifyMessage.innerHTML=

            "A new verification email has been sent.";

        }

        catch(error){

            verifyMessage.style.color="#ff8f8f";

            verifyMessage.innerHTML=

            error.message;

        }

    });

}

/*====================================
        PAGE FADE
====================================*/

window.addEventListener("pageshow",()=>{

    document.body.style.opacity="1";

});

window.addEventListener("beforeunload",()=>{

    document.body.style.opacity="0";

});
/*=====================================================
        VERIFY EMAIL
        PART 3
======================================================*/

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

    document.querySelectorAll(
        "a,button,input"
    ).forEach(item=>{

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

/*====================================
        FINAL READY
====================================*/

console.log(
"%c✔ Verify Email System Loaded",
"color:#74ff9c;font-size:17px;font-weight:bold;"
);

console.log(
"%cFirebase Email Verification Ready",
"color:#74ff9c;font-size:14px;"
);

console.log(
"%cLCC Wellness Portal",
"color:white;font-size:13px;"
);
/*====================================
    CHECK EMAIL VERIFICATION
====================================*/

onAuthStateChanged(auth, (user) => {

    if (!user) return;

    async function checkVerification() {

        await user.reload();

        if (user.emailVerified) {

            window.location.href = "email-verified.html";

        }

    }

    checkVerification();

    setInterval(checkVerification, 3000);

});