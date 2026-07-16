/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 1A
API • ELEMENTS • PREMIUM LOADER
=========================================================*/


/*=========================================================
SHEETDB API
=========================================================*/

const API_URL = "https://sheetdb.io/api/v1/mz5l4tdskoqsq";


/*=========================================================
DOM ELEMENTS
=========================================================*/

const loader = document.getElementById("pageLoader");
const progressBar = document.querySelector(".loader-progress-bar");
const percentText = document.querySelector(".loader-percent");
const loadingText = document.getElementById("loadingText");

const form = document.getElementById("findAccountForm");

const input = document.getElementById("searchInput");
const label = document.getElementById("searchLabel");
const icon = document.getElementById("searchIcon");

const message = document.getElementById("message");

const resultCard = document.getElementById("resultCard");

const studentIdBtn = document.getElementById("studentIdBtn");
const fullNameBtn = document.getElementById("fullNameBtn");

const studentName = document.getElementById("studentName");
const studentID = document.getElementById("studentID");
const studentEmail = document.getElementById("studentEmail");
const studentStatus = document.getElementById("studentStatus");

const forgotPasswordBtn =
document.getElementById("forgotPasswordBtn");

const backButton =
document.getElementById("backButton");

const returnLoader =
document.getElementById("returnLoader");


/*=========================================================
SEARCH MODE
=========================================================*/

let searchMode = "studentID";


/*=========================================================
PREMIUM LOADER
=========================================================*/

window.addEventListener("load", () => {

let progress = 0;

const loadingMessages = [

"Connecting securely...",

"Loading student records...",

"Preparing account finder...",

"Almost ready..."

];

const loading = setInterval(() => {

progress++;

progressBar.style.width = progress + "%";

percentText.textContent = progress + "%";

if(progress === 20){

loadingText.textContent = loadingMessages[0];

}

if(progress === 45){

loadingText.textContent = loadingMessages[1];

}

if(progress === 70){

loadingText.textContent = loadingMessages[2];

}

if(progress === 90){

loadingText.textContent = loadingMessages[3];

}

if(progress >= 100){

clearInterval(loading);

setTimeout(()=>{

loader.classList.add("hide");

setTimeout(()=>{

loader.style.display="none";

},800);

},400);

}

},18);

});


/*=========================================================
PAGE FADE IN
=========================================================*/

document.body.style.opacity="0";

window.addEventListener("load",()=>{

document.body.style.transition="opacity .8s ease";

document.body.style.opacity="1";

});


/*=========================================================
PART 1B
GREEN CURSOR
SEARCH TOGGLE
INPUT EFFECTS
=========================================================*/
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 1B-1
PREMIUM GREEN CURSOR
=========================================================*/


/*=========================================================
CUSTOM CURSOR
=========================================================*/

const cursor = document.querySelector(".cursor");
const cursorRing = document.querySelector(".cursor-ring");

document.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursorRing.style.left = e.clientX + "px";
    cursorRing.style.top = e.clientY + "px";

});


/*=========================================================
CURSOR HOVER EFFECT
=========================================================*/

const hoverElements = document.querySelectorAll(

"a, button, input, .method-btn, .search-btn, .action-btn"

);

hoverElements.forEach(element=>{

    element.addEventListener("mouseenter",()=>{

        cursor.style.transform =
        "translate(-50%,-50%) scale(1.8)";

        cursorRing.style.width = "65px";
        cursorRing.style.height = "65px";

        cursorRing.style.borderColor = "#69FFA8";

        cursorRing.style.boxShadow =
        "0 0 25px rgba(105,255,168,.45)";

    });

    element.addEventListener("mouseleave",()=>{

        cursor.style.transform =
        "translate(-50%,-50%) scale(1)";

        cursorRing.style.width = "42px";
        cursorRing.style.height = "42px";

        cursorRing.style.borderColor =
        "rgba(105,255,168,.45)";

        cursorRing.style.boxShadow = "none";

    });

});


/*=========================================================
CURSOR CLICK EFFECT
=========================================================*/

document.addEventListener("mousedown",()=>{

    cursor.style.transform =
    "translate(-50%,-50%) scale(.7)";

    cursorRing.style.transform =
    "translate(-50%,-50%) scale(.85)";

});

document.addEventListener("mouseup",()=>{

    cursor.style.transform =
    "translate(-50%,-50%) scale(1)";

    cursorRing.style.transform =
    "translate(-50%,-50%) scale(1)";

});


/*=========================================================
CURSOR HIDDEN WHEN LEAVING WINDOW
=========================================================*/

document.addEventListener("mouseleave",()=>{

    cursor.style.opacity = "0";
    cursorRing.style.opacity = "0";

});

document.addEventListener("mouseenter",()=>{

    cursor.style.opacity = "1";
    cursorRing.style.opacity = "1";

});


/*=========================================================
PART 1B-2
SEARCH TOGGLE
INPUT EFFECTS
EMAIL MASKING
=========================================================*/
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 1B-2
SEARCH TOGGLE • INPUT EFFECTS • EMAIL MASK
=========================================================*/


/*=========================================================
STUDENT ID / FULL NAME TOGGLE
=========================================================*/

studentIdBtn.addEventListener("click",()=>{

searchMode="studentID";

studentIdBtn.classList.add("active");
fullNameBtn.classList.remove("active");

label.textContent="Student ID";

icon.className="fa-solid fa-id-card";

input.placeholder="Enter your Student ID";

input.value="";

message.textContent="";
message.className="message";

resultCard.classList.remove("show");

input.focus();

});


fullNameBtn.addEventListener("click",()=>{

searchMode="fullname";

fullNameBtn.classList.add("active");
studentIdBtn.classList.remove("active");

label.textContent="Full Name";

icon.className="fa-solid fa-user";

input.placeholder="Enter your Full Name";

input.value="";

message.textContent="";
message.className="message";

resultCard.classList.remove("show");

input.focus();

});


/*=========================================================
INPUT GLOW EFFECT
=========================================================*/

document.querySelectorAll(".input-box").forEach(box=>{

const field=box.querySelector("input");

field.addEventListener("focus",()=>{

box.classList.add("active");

});

field.addEventListener("blur",()=>{

box.classList.remove("active");

});

});


/*=========================================================
CLEAR MESSAGE WHILE TYPING
=========================================================*/

input.addEventListener("input",()=>{

message.textContent="";

message.className="message";

resultCard.classList.remove("show");

});


/*=========================================================
ENTER KEY SUPPORT
=========================================================*/

input.addEventListener("keydown",(e)=>{

if(e.key==="Enter"){

form.requestSubmit();

}

});


/*=========================================================
MASK EMAIL
=========================================================*/

function maskEmail(email){

if(!email) return "";

const parts=email.split("@");

if(parts.length!==2){

return email;

}

const username=parts[0];
const domain=parts[1];

if(username.length<=2){

return username.charAt(0)+"***@"+domain;

}

return username.substring(0,2)+
"*".repeat(username.length-2)+
"@"+domain;

}


/*=========================================================
INITIAL SETUP
=========================================================*/

message.className="message";

resultCard.classList.remove("show");

input.focus();


/*=========================================================
PART 2
SEARCH STUDENT ACCOUNT
=========================================================*/
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 2A
SEARCH STUDENT RECORD
=========================================================*/
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 2A
SEARCH STUDENT RECORD
=========================================================*/


/*=========================================================
SEARCH FORM
=========================================================*/

form.addEventListener("submit", async (e)=>{

e.preventDefault();

message.textContent="";
message.className="message";

resultCard.classList.remove("show");

const keyword=input.value.trim();

if(keyword===""){

message.classList.add("error");

message.textContent=

"Please enter your Student ID or Full Name.";

return;

}


/*=========================================================
SEARCH BUTTON LOADING
=========================================================*/

const searchBtn=document.querySelector(".search-btn");

searchBtn.disabled=true;

searchBtn.innerHTML=`

<i class="fa-solid fa-spinner fa-spin"></i>

Searching Student...

`;


/*=========================================================
FETCH GOOGLE SHEET
=========================================================*/

try{

const response=await fetch(API_URL);

if(!response.ok){

throw new Error("Database connection failed.");

}

const students=await response.json();

let student=null;


/*=========================================================
SEARCH BY STUDENT ID
=========================================================*/

if(searchMode==="studentID"){

student=students.find(record=>{

const id=

String(record["Student ID"]||"")

.trim()

.toLowerCase();

return id===keyword.toLowerCase();

});

}


/*=========================================================
SEARCH BY FULL NAME
=========================================================*/

else{

student=students.find(record=>{

const fullName=[

record["First Name"]||"",

record["Middle Name"]||"",

record["Last Name"]||""

]

.join(" ")

.replace(/\s+/g," ")

.trim()

.toLowerCase();

return fullName===

keyword.toLowerCase();

});

}


/*=========================================================
ACCOUNT NOT FOUND
=========================================================*/

if(!student){

message.classList.add("error");

message.textContent=

"No matching student account was found.";

searchBtn.disabled=false;

searchBtn.innerHTML=`

<i class="fa-solid fa-magnifying-glass"></i>

Find My Account

`;

return;

}


/*=========================================================
PART 2B
DISPLAY STUDENT INFORMATION
=========================================================*/
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 2B
DISPLAY RESULT
=========================================================*/


/*=========================================================
BUILD FULL NAME
=========================================================*/

const fullName = [

student["First Name"] || "",

student["Middle Name"] || "",

student["Last Name"] || ""

]

.join(" ")

.replace(/\s+/g," ")

.trim();


/*=========================================================
DISPLAY STUDENT DETAILS
=========================================================*/

studentName.textContent = fullName || "N/A";

studentID.textContent =

student["Student ID"] || "N/A";

studentEmail.textContent =

maskEmail(

student["Email"] ||

student["Gmail"] ||

student["Email Address"] ||

""

);

studentStatus.textContent =

student["Status"] ||

"Verified";


/*=========================================================
SHOW RESULT CARD
=========================================================*/

resultCard.classList.add("show");

message.classList.add("success");

message.textContent =

"Student account found successfully.";


/*=========================================================
SCROLL TO RESULT
=========================================================*/

resultCard.scrollIntoView({

behavior:"smooth",

block:"center"

});


/*=========================================================
FORGOT PASSWORD
=========================================================*/

forgotPasswordBtn.href =

`forgot-password.html?studentID=${encodeURIComponent(

student["Student ID"] || ""

)}`;


/*=========================================================
SAVE STUDENT
=========================================================*/

sessionStorage.setItem(

"findAccount",

JSON.stringify(student)

);


/*=========================================================
END TRY
=========================================================*/

}

catch(error){

console.error(error);

message.className="message error";

message.textContent=

"Unable to connect to the student database. Please try again.";

}

finally{

searchBtn.disabled=false;

searchBtn.innerHTML=`

<i class="fa-solid fa-magnifying-glass"></i>

Find My Account

`;

}

});


/*=========================================================
PART 3
BACKGROUND PARTICLES
RETURN LOADER
PAGE TRANSITIONS
=========================================================*/
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FIND ACCOUNT
JAVASCRIPT PART 3
PARTICLES • RETURN LOADER • PAGE TRANSITIONS
=========================================================*/


/*=========================================================
FLOATING PARTICLES
=========================================================*/

const particles = document.getElementById("particles");

function createParticle(){

    if(!particles) return;

    const particle = document.createElement("div");

    particle.className = "particle";

    const size = Math.random() * 6 + 4;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * window.innerWidth + "px";

    particle.style.bottom = "-20px";

    particle.style.animationDuration =
    (Math.random() * 8 + 8) + "s";

    particles.appendChild(particle);

    setTimeout(()=>{

        particle.remove();

    },17000);

}

setInterval(createParticle,250);


/*=========================================================
LEAF ANIMATION
=========================================================*/

const leaves = document.querySelector(".leaves");

function createLeaf(){

    if(!leaves) return;

    const leaf = document.createElement("span");

    leaf.style.left = Math.random()*100+"%";

    leaf.style.animationDuration =
    (Math.random()*8+14)+"s";

    leaf.style.opacity =
    Math.random()*.5+.3;

    leaf.style.transform =
    `scale(${Math.random()+0.4})`;

    leaves.appendChild(leaf);

    setTimeout(()=>{

        leaf.remove();

    },22000);

}

setInterval(createLeaf,1800);


/*=========================================================
FIREFLIES
=========================================================*/

document.querySelectorAll(".fireflies span").forEach(light=>{

    light.style.animationDuration =
    (Math.random()*4+5)+"s";

    light.style.animationDelay =
    Math.random()*4+"s";

});


/*=========================================================
RETURN TO LOGIN
=========================================================*/

if(backButton){

backButton.addEventListener("click",(e)=>{

e.preventDefault();

returnLoader.classList.add("show");

setTimeout(() => {

    returnLoader.classList.remove("show");

    window.location.href = "student-login.html";

}, 2000);

});

}


/*=========================================================
FORGOT PASSWORD TRANSITION
=========================================================*/

if(forgotPasswordBtn){

forgotPasswordBtn.addEventListener("click",(e)=>{

e.preventDefault();

document.querySelector(".page-transition").style.opacity="1";

setTimeout(()=>{

window.location.href=forgotPasswordBtn.href;

},600);

});

}


/*=========================================================
PAGE TRANSITIONS
=========================================================*/

document.querySelectorAll("a").forEach(link=>{

if(

link.id==="backButton" ||

link.id==="forgotPasswordBtn"

){

return;

}

link.addEventListener("click",(e)=>{

const href = link.getAttribute("href");

if(!href || href.startsWith("#")) return;

e.preventDefault();

const transition =
document.querySelector(".page-transition");

transition.style.opacity="1";

setTimeout(()=>{

window.location.href=href;

},500);

});

});


/*=========================================================
BUTTON RIPPLE EFFECT
=========================================================*/

document.querySelectorAll(

"button,.action-btn"

).forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.position="absolute";

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=
e.clientX-rect.left-size/2+"px";

ripple.style.top=
e.clientY-rect.top-size/2+"px";

ripple.style.borderRadius="50%";

ripple.style.background=
"rgba(255,255,255,.35)";

ripple.style.transform="scale(0)";

ripple.style.animation=
"ripple .7s ease-out";

ripple.style.pointerEvents="none";

this.style.position="relative";

this.style.overflow="hidden";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});


/*=========================================================
RIPPLE KEYFRAMES
=========================================================*/

const rippleStyle=document.createElement("style");

rippleStyle.textContent=`

@keyframes ripple{

to{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(rippleStyle);


/*=========================================================
AUTO FOCUS
=========================================================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

if(input){

input.focus();

}

},1200);

});


/*=========================================================
END
=========================================================*/

console.log(

"✔ LCC BAIS Find Account Loaded Successfully"

);