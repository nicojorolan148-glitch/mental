/*======================================================
LCC BAIS WELLNESS PORTAL
STUDENT LOGIN
VERSION 4
PART 1
PREMIUM LOADER • HERO • CURSOR • PARTICLES
======================================================*/
/*======================================================
ALWAYS START AT THE TOP
======================================================*/

history.scrollRestoration = "manual";

window.scrollTo(0, 0);
/*======================================================
PREMIUM PAGE LOADER
======================================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("pageLoader");
    const loaderCard = document.querySelector(".loader-card");

if(loaderCard){

    loaderCard.addEventListener("mousemove",(e)=>{

        const rect = loaderCard.getBoundingClientRect();

        loaderCard.style.setProperty(
            "--mouseX",
            (e.clientX - rect.left) + "px"
        );

        loaderCard.style.setProperty(
            "--mouseY",
            (e.clientY - rect.top) + "px"
        );

    });

}
    const hero = document.querySelector(".hero-section");

    const progress = document.querySelector(".loader-progress");
    const percent = document.getElementById("loadingPercent");
    const status = document.getElementById("loadingStatus");

    document.body.style.overflow = "hidden";

    if(hero){

        hero.style.opacity = "0";
        hero.style.transform = "translateY(50px)";
        hero.style.transition = "all 1s ease";

    }

    

    let progressValue = 0;

    const loaderTimer = setInterval(() => {

        progressValue++;

        if(progress){

            progress.style.width = progressValue + "%";

        }

        if(percent){

            percent.textContent = progressValue + "%";

        }

        const steps = document.querySelectorAll(".loader-step");
        const stepTexts = document.querySelectorAll(".step-text");

if(progressValue >= 10){

    status.textContent = "🛡 System Initialization Complete";

    stepTexts[0].textContent = "System Initialization Complete";

    steps[0].classList.add("completed");

}

if(progressValue >= 35){

    status.textContent = "☁ Firebase Connected Successfully";

    stepTexts[1].textContent = "Firebase Connected Successfully";

    steps[1].classList.add("completed");

}

if(progressValue >= 65){

    status.textContent = "🎓 Student Portal Loaded Successfully";

    stepTexts[2].textContent = "Student Portal Loaded Successfully";

    steps[2].classList.add("active");

}

if(progressValue >= 90){

    steps[2].classList.remove("active");
    steps[2].classList.add("completed");

    stepTexts[3].textContent = "Launching Secure Login...";

    steps[3].classList.add("completed");

    status.textContent = "🔐 Launching Secure Login...";

}

if(progressValue >= 100){

    status.textContent = "🌿 Welcome Back!";

}

        if(progressValue >= 100){

            clearInterval(loaderTimer);

            setTimeout(() => {

                loader.style.opacity = "0";

loader.style.visibility = "hidden";

window.scrollTo({
    top: 0,
    left: 0,
    behavior: "auto"
});

document.documentElement.scrollTop = 0;
document.body.scrollTop = 0;

document.body.style.overflow = "auto";

if(hero){

    hero.style.opacity = "1";

    hero.style.transform = "translateY(0)";

}

            },800);

        }

    },25);

});

/*======================================================
GET STARTED BUTTON
======================================================*/

const getStarted = document.getElementById("getStarted");

if(getStarted){

    getStarted.addEventListener("click",()=>{

        document.getElementById("loginSection")

        .scrollIntoView({

            behavior:"smooth"

        });

    });

}

/*======================================================
FLOATING PARTICLES
======================================================*/

const particleContainer = document.getElementById("particles");

function createParticles(){

    if(!particleContainer) return;

    const particleCount =

    window.innerWidth < 768

    ? 15

    : 30;

    for(let i=0;i<particleCount;i++){

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random()*100+"vw";

        particle.style.animationDelay = Math.random()*10+"s";

        particle.style.animationDuration =

        (10+Math.random()*10)+"s";

        particle.style.opacity =

        .2 + Math.random()*.5;

        particle.style.width =

        (3+Math.random()*5)+"px";

        particle.style.height =

        particle.style.width;

        particleContainer.appendChild(particle);

    }

}

createParticles();

/*======================================================
PREMIUM CURSOR
======================================================*/

const cursor = document.querySelector(".cursor");

const cursorTrail = document.querySelector(".cursor-trail");

if(cursor && cursorTrail && window.innerWidth > 991){

    let mouseX = 0;

    let mouseY = 0;

    let trailX = 0;

    let trailY = 0;

    document.addEventListener("mousemove",(e)=>{

        mouseX = e.clientX;

        mouseY = e.clientY;

        cursor.style.left = mouseX+"px";

        cursor.style.top = mouseY+"px";

    });

    function animateCursor(){

        trailX += (mouseX-trailX)*0.18;

        trailY += (mouseY-trailY)*0.18;

        cursorTrail.style.left = trailX+"px";

        cursorTrail.style.top = trailY+"px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    document

    .querySelectorAll("button,a,input")

    .forEach(item=>{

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

/*======================================================
READY
======================================================*/

console.clear();

console.log(

"%c🌿 LCC BAIS Wellness Portal",

"color:#67ff9b;font-size:20px;font-weight:bold;"

);

console.log(

"%c✔ Version 4 - Part 1 Loaded",

"color:white;font-size:15px;"

);
/*======================================================
LCC BAIS WELLNESS PORTAL
STUDENT LOGIN
VERSION 4
PART 2
FIREBASE LOGIN • REGISTER • GUEST
FIND ACCOUNT • FORGOT PASSWORD
======================================================*/

import {
    auth,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence
} from "./firebase.js";

import{
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/*======================================================
ELEMENTS
======================================================*/

const loginForm=document.getElementById("loginForm");

const email=document.getElementById("email");

const password=document.getElementById("password");

const remember=document.querySelector(".remember input");

const loginMessage=document.getElementById("loginMessage");

const loginButton=document.querySelector(".login-btn");

const createAccount=document.getElementById("createAccount");

const guestMode=document.getElementById("guestMode");

const findAccount=document.getElementById("findAccount");

const forgotPassword=document.getElementById("forgotPassword");

const togglePassword=document.getElementById("togglePassword");

/*======================================================
SHOW / HIDE PASSWORD
======================================================*/

if(togglePassword){

    togglePassword.addEventListener("click",()=>{

        const visible=password.type==="password";

        password.type=visible?"text":"password";

        togglePassword.innerHTML=

        visible

        ?'<i class="fa-solid fa-eye-slash"></i>'

        :'<i class="fa-solid fa-eye"></i>';

    });

}

/*======================================================
LOGIN
======================================================*/

if(loginForm){

loginForm.addEventListener("submit",async(e)=>{

e.preventDefault();

loginMessage.textContent="";

loginButton.disabled=true;

loginButton.innerHTML=`

<i class="fa-solid fa-spinner fa-spin"></i>

Signing In...

`;

try{

await setPersistence(

auth,

remember.checked

?browserLocalPersistence

:browserSessionPersistence

);

const credential=

await signInWithEmailAndPassword(

auth,

email.value.trim(),

password.value

);

await credential.user.reload();

if(!credential.user.emailVerified){

loginMessage.style.color="#ff7b7b";

loginMessage.textContent=

"Please verify your email before logging in.";

loginButton.disabled=false;

loginButton.innerHTML=`

<i class="fa-solid fa-right-to-bracket"></i>

Login

`;

return;

}

loginMessage.style.color="#74ff9c";

loginMessage.textContent=

"Welcome back!";

setTimeout(()=>{

window.location.href="dashboard.html";

},1200);

}

catch(error){

loginButton.disabled=false;

loginButton.innerHTML=`

<i class="fa-solid fa-right-to-bracket"></i>

Login

`;

loginMessage.style.color="#ff7b7b";

switch(error.code){

case "auth/user-not-found":

loginMessage.textContent=

"No student account found.";

break;

case "auth/wrong-password":

loginMessage.textContent=

"Incorrect password.";

break;

case "auth/invalid-email":

loginMessage.textContent=

"Invalid email address.";

break;

case "auth/invalid-credential":

loginMessage.textContent=

"Incorrect email or password.";

break;

case "auth/too-many-requests":

loginMessage.textContent=

"Too many login attempts. Please try again later.";

break;

default:

loginMessage.textContent=

error.message;

}

}

});

}



/*======================================================
FORGOT PASSWORD
======================================================*/

if(forgotPassword){

    forgotPassword.addEventListener("click",(e)=>{

        e.preventDefault();

        window.location.href = "forgot-password.html";

    });

}

/*======================================================
CREATE ACCOUNT
======================================================*/

if(createAccount){

createAccount.addEventListener("click",()=>{

window.location.href="student-register.html";

});

}

/*======================================================
GUEST ACCESS
======================================================*/

if(guestMode){

guestMode.addEventListener("click",()=>{

window.location.href="guest.html";

});

}

/*======================================================
FIND MY ACCOUNT
======================================================*/

if(findAccount){

findAccount.addEventListener("click",()=>{

window.location.href="find-account.html";

});

}

/*======================================================
READY
======================================================*/

console.log(

"%c✔ Version 4 - Part 2 Loaded",

"color:#67ff9b;font-size:15px;"

);
/*======================================================
LCC BAIS WELLNESS PORTAL
STUDENT LOGIN
VERSION 4
PART 3
ANIMATIONS • RIPPLE • VALIDATION
FINAL EFFECTS
======================================================*/

/*======================================================
INPUT ANIMATION
======================================================*/

document.querySelectorAll(".input-box input").forEach(input=>{

    input.addEventListener("focus",()=>{

        input.parentElement.classList.add("active");

    });

    input.addEventListener("blur",()=>{

        if(input.value.trim()===""){

            input.parentElement.classList.remove("active");

        }

    });

});

/*======================================================
CLEAR MESSAGE
======================================================*/

[email,password].forEach(input=>{

    input.addEventListener("input",()=>{

        if(loginMessage){

            loginMessage.textContent="";

        }

    });

});

/*======================================================
FORM VALIDATION
======================================================*/

function validateForm(){

    if(email.value.trim()===""){

        loginMessage.style.color="#ff7b7b";

        loginMessage.textContent=

        "Please enter your email.";

        email.focus();

        return false;

    }

    if(password.value===""){

        loginMessage.style.color="#ff7b7b";

        loginMessage.textContent=

        "Please enter your password.";

        password.focus();

        return false;

    }

    return true;

}

/*======================================================
ENTER KEY LOGIN
======================================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        if(

            document.activeElement===email ||

            document.activeElement===password

        ){

            e.preventDefault();

            if(validateForm()){

                loginForm.requestSubmit();

            }

        }

    }

});

/*======================================================
AUTO FOCUS
======================================================*/



/*======================================================
BUTTON RIPPLE EFFECT
======================================================*/

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",(e)=>{

        const ripple=document.createElement("span");

        ripple.className="ripple";

        const rect=button.getBoundingClientRect();

        ripple.style.left=(e.clientX-rect.left)+"px";

        ripple.style.top=(e.clientY-rect.top)+"px";

        button.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});

/*======================================================
BUTTON HOVER SCALE
======================================================*/

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-3px) scale(1.02)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="";

    });

});

/*======================================================
PAGE TRANSITION
======================================================*/

window.addEventListener("pageshow",()=>{

    document.body.classList.add("page-loaded");

});

window.addEventListener("beforeunload",()=>{

    document.body.classList.remove("page-loaded");

});

/*======================================================
DISABLE CUSTOM CURSOR ON MOBILE
======================================================*/

if(window.innerWidth<=991){

    if(cursor){

        cursor.style.display="none";

    }

    if(cursorTrail){

        cursorTrail.style.display="none";

    }

}

/*======================================================
SMOOTH HERO ENTRANCE
======================================================*/

const hero=document.querySelector(".hero-content");

if(hero){

    hero.style.opacity="0";

    hero.style.transform="translateY(30px)";

    window.addEventListener("load",()=>{

        setTimeout(()=>{

            hero.style.transition="1s ease";

            hero.style.opacity="1";

            hero.style.transform="translateY(0)";

        },3200);

    });

}

/*======================================================
PREMIUM LOGO GLOW
======================================================*/

const logos=document.querySelectorAll(

".hero-logo,.loader-logo,.login-logo,.nav-logo img,.footer-logo img"

);

logos.forEach(logo=>{

    logo.addEventListener("mouseenter",()=>{

        logo.style.filter="drop-shadow(0 0 20px #67ff9b)";

    });

    logo.addEventListener("mouseleave",()=>{

        logo.style.filter="";

    });

});

/*======================================================
PREMIUM CONSOLE
======================================================*/

console.clear();

console.log(

"%c🌿 LCC BAIS WELLNESS PORTAL",

"color:#67ff9b;font-size:24px;font-weight:bold;"

);

console.log(

"%cVersion 4 Loaded Successfully",

"color:#ffffff;font-size:16px;"

);

console.log(

"%cPremium Login Enabled",

"color:#67ff9b;font-size:15px;"

);

console.log(

"%cFirebase Connected",

"color:#67ff9b;font-size:15px;"

);

console.log(

"%cPremium Cursor Enabled",

"color:#67ff9b;font-size:15px;"

);

console.log(

"%cReady for Student Login",

"color:#67ff9b;font-size:15px;font-weight:bold;"

);

/*======================================================
END OF VERSION 4
======================================================*/