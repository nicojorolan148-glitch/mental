/*==================================================
        LCC BAIS STUDENT WELLNESS PORTAL
                DASHBOARD V3
==================================================*/

import { auth } from "./firebase.js";

import {

    onAuthStateChanged,
    signOut

} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/*==================================================
ELEMENTS
==================================================*/

const loader =
document.getElementById("loader");

const greeting =
document.getElementById("greeting");

const studentName =
document.getElementById("studentName");

const studentCourse =
document.getElementById("studentCourse");

const currentDate =
document.getElementById("currentDate");

const currentTime =
document.getElementById("currentTime");

/*==================================================
AUTHENTICATION
==================================================*/

onAuthStateChanged(auth,(user)=>{

    if(!user){

        window.location.href="student-login.html";

        return;

    }

    loader.style.display = "flex";

setTimeout(() => {

    loader.classList.add("hide");

    setTimeout(() => {

        loader.style.display = "none";

    }, 600);

}, 1800);
    studentName.textContent=user.email;

    studentCourse.textContent="LCC Student";

});

/*==================================================
GREETING
==================================================*/

function updateGreeting(){

    const hour=new Date().getHours();

    if(hour<12){

        greeting.innerHTML=
        "Good Morning ☀️";

    }

    else if(hour<18){

        greeting.innerHTML=
        "Good Afternoon 🌿";

    }

    else{

        greeting.innerHTML=
        "Good Evening 🌙";

    }

}

updateGreeting();

/*==================================================
DATE
==================================================*/

function updateDate(){

    const today=new Date();

    currentDate.textContent=

    today.toLocaleDateString(

        "en-US",

        {

            weekday:"long",

            month:"long",

            day:"numeric",

            year:"numeric"

        }

    );

}

updateDate();

/*==================================================
LIVE CLOCK
==================================================*/

function updateClock(){

    const now=new Date();

    currentTime.textContent=

    now.toLocaleTimeString(

        [],

        {

            hour:"2-digit",

            minute:"2-digit",

            second:"2-digit"

        }

    );

}

updateClock();

setInterval(updateClock,1000);

/*==================================================
STARTUP
==================================================*/

console.log(

"%c🌿 LCC BAIS STUDENT WELLNESS PORTAL",

"color:#56ffb1;font-size:18px;font-weight:bold;"

);

console.log(

"%cDashboard Version 3 Loaded",

"color:white;font-size:13px;"

);
/*==================================================
SIDEBAR
==================================================*/

const menuBtn =
document.getElementById("menuBtn");

const sidebar =
document.getElementById("sidebar");

const overlay =
document.getElementById("overlay");

menuBtn.addEventListener("click",()=>{

    sidebar.classList.toggle("active");

    overlay.classList.toggle("active");

});

overlay.addEventListener("click",()=>{

    sidebar.classList.remove("active");

    overlay.classList.remove("active");

});

/*==================================================
DASHBOARD BUTTONS
==================================================*/

const recordMood =
document.getElementById("recordMood");

const appointmentBtn =
document.getElementById("appointmentBtn");

const profileCard =
document.getElementById("profileCard");

const journalCard =
document.getElementById("journalCard");

const settingsCard =
document.getElementById("settingsCard");

recordMood.addEventListener("click",()=>{

    window.location.href="mood-tracker.html";

});

appointmentBtn.addEventListener("click",()=>{

    window.location.href="appointment.html";

});

profileCard.addEventListener("click",()=>{

    window.location.href="my-profile.html";

});

journalCard.addEventListener("click",()=>{

    window.location.href="personal-journal.html";

});

settingsCard.addEventListener("click",()=>{

    window.location.href="settings.html";

});

/*==================================================
LOGOUT
==================================================*/

const logoutBtn =
document.querySelector(".logout");

logoutBtn.addEventListener("click",async()=>{

    const confirmLogout = confirm(

        "Are you sure you want to logout?"

    );

    if(!confirmLogout){

        return;

    }

    loader.style.display="flex";

    try{

        await signOut(auth);

        window.location.href="student-login.html";

    }

    catch(error){

        loader.style.display="none";

        console.error(error);

        alert("Logout failed.");

    }

});
/*==================================================
CUSTOM CURSOR
==================================================*/

const cursor = document.querySelector(".cursor");
const cursorTrail = document.querySelector(".cursor-trail");
const mouseGlow = document.querySelector(".mouse-glow");

if(cursor && cursorTrail){

let mouseX=0;
let mouseY=0;

let trailX=0;
let trailY=0;

document.addEventListener("mousemove",(e)=>{

mouseX=e.clientX;
mouseY=e.clientY;

cursor.style.left=mouseX+"px";
cursor.style.top=mouseY+"px";

mouseGlow.style.left=mouseX+"px";
mouseGlow.style.top=mouseY+"px";

});

function animateCursor(){

trailX+=(mouseX-trailX)*0.18;
trailY+=(mouseY-trailY)*0.18;

cursorTrail.style.left=trailX+"px";
cursorTrail.style.top=trailY+"px";

requestAnimationFrame(animateCursor);

}

animateCursor();

}

/*==================================================
HERO PARALLAX
==================================================*/

const heroBanner=document.querySelector(".hero-banner");

document.addEventListener("mousemove",(e)=>{

if(!heroBanner) return;

const x=(window.innerWidth/2-e.clientX)/45;
const y=(window.innerHeight/2-e.clientY)/45;

heroBanner.style.transform=
`translate(${x}px,${y}px)`;

});

/*==================================================
3D CARD EFFECT
==================================================*/

document.querySelectorAll(

".glass-card,.feature-card,.quote-card"

).forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/22;

const rotateX=-(y-rect.height/2)/22;

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-8px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=

"perspective(900px) rotateX(0deg) rotateY(0deg)";

});

});

/*==================================================
LOGO ANIMATION
==================================================*/

const schoolLogo=
document.querySelector(".school-logo");

if(schoolLogo){

setInterval(()=>{

schoolLogo.animate([

{

transform:"scale(1)"

},

{

transform:"scale(1.08)"

},

{

transform:"scale(1)"

}

],{

duration:2200

});

},2600);

}

/*==================================================
MOOD BUTTONS
==================================================*/

document.querySelectorAll(".mood-btn")

.forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelectorAll(".mood-btn")

.forEach(b=>{

b.classList.remove("selected");

});

btn.classList.add("selected");

});

});

/*==================================================
DAILY QUOTES
==================================================*/

const quotes = [

/*=========================
💚 WELLNESS
=========================*/

"Take a deep breath. You are doing great. 🍃",

"Small steps every day create big changes. 🌱",

"Your mental health matters. 💚",

"Be kind to yourself today. 🌿",

"Rest is part of being productive. ☁️",

"Take one day at a time. 🌼",

"It's okay to ask for help. 🤝",

"Your feelings are valid. 💚",

"Healing takes time. 🌱",

"You deserve peace. 🍀",

/*=========================
🌞 POSITIVE REMINDERS
=========================*/

"You are stronger than you think. 💪",

"Believe in yourself. ⭐",

"Every day is a new beginning. 🌞",

"Progress is more important than perfection. ✨",

"Never stop learning. 📚",

"Keep moving forward. 🚶",

"You can overcome today's challenges. 🌈",

"Your future is bright. ☀️",

"Smile. Someone needs your light today. 😊",

"Great things take time. ⏳",

/*=========================
🙏 BIBLE VERSES
=========================*/

'"Cast all your anxiety on Him because He cares for you." — 1 Peter 5:7 🙏',

'"Be strong and courageous." — Joshua 1:9 💚',

'"Come to Me, all who are weary and burdened, and I will give you rest." — Matthew 11:28 🌿',

'"The Lord is my shepherd; I shall not want." — Psalm 23:1 🕊️',

'"I can do all things through Christ who strengthens me." — Philippians 4:13 ✝️',

'"Trust in the Lord with all your heart." — Proverbs 3:5 ❤️',

'"The joy of the Lord is your strength." — Nehemiah 8:10 🌞',

'"Peace I leave with you; My peace I give you." — John 14:27 🕊️',

'"Fear not, for I am with you." — Isaiah 41:10 💚',

'"The Lord is close to the brokenhearted." — Psalm 34:18 🌿'

];

const quote=document.getElementById("dailyQuote");

let quoteIndex=0;

if(quote){

setInterval(()=>{

quoteIndex++;

if(quoteIndex>=quotes.length){

quoteIndex=0;

}

quote.style.opacity="0";

setTimeout(()=>{

quote.textContent=quotes[quoteIndex];

quote.style.opacity="1";

},400);

},6000);

}

/*==================================================
ESC CLOSE SIDEBAR
==================================================*/

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

sidebar.classList.remove("active");
overlay.classList.remove("active");

}

});

/*==================================================
RESPONSIVE
==================================================*/

window.addEventListener("resize",()=>{

if(window.innerWidth>991){

sidebar.classList.remove("active");
overlay.classList.remove("active");

}

});

/*==================================================
PAGE LOAD ANIMATION
==================================================*/

window.addEventListener("load",()=>{

const cards=document.querySelectorAll(

".glass-card,.feature-card,.quote-card"

);

cards.forEach((card,index)=>{

card.style.opacity="0";
card.style.transform="translateY(40px)";

setTimeout(()=>{

card.style.transition=".6s ease";

card.style.opacity="1";
card.style.transform="translateY(0)";

},index*120);

});

});

/*==================================================
ACTIVE SIDEBAR BUTTON
==================================================*/

const navButtons=document.querySelectorAll(".nav-btn");

navButtons.forEach(button=>{

button.addEventListener("click",()=>{

navButtons.forEach(btn=>{

btn.classList.remove("active");

});

if(!button.classList.contains("logout")){

button.classList.add("active");

}

});

});

/*==================================================
CONSOLE
==================================================*/

console.log(

"%c🌿 LCC BAIS STUDENT WELLNESS PORTAL",

"color:#56ffb1;font-size:18px;font-weight:bold;"

);

console.log(

"%cDashboard V3 Loaded Successfully",

"color:white;font-size:14px;"

);