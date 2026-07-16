/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FORGOT PASSWORD
JAVASCRIPT PART 1
LOADER + PREMIUM UI
=========================================================*/


/*=========================================================
START TOP
=========================================================*/

history.scrollRestoration = "manual";

window.scrollTo(0,0);




/*=========================================================
ELEMENTS
=========================================================*/


const pageLoader =
document.getElementById("pageLoader");


const loaderBar =
document.getElementById("loaderBar");


const loadingPercent =
document.getElementById("loadingPercent");


const loadingStatus =
document.getElementById("loadingStatus");


const particles =
document.getElementById("particles");


const cursor =
document.querySelector(".cursor");


const cursorRing =
document.querySelector(".cursor-ring");





/*=========================================================
PREMIUM LOADER
=========================================================*/


window.addEventListener("load",()=>{


const messages=[

"Initializing Security...",

"Connecting Firebase...",

"Preparing Password Recovery...",

"Loading Student Portal...",

"Almost Ready...",

"Welcome"

];



let progress=0;



document.body.style.overflow="hidden";



const loader=setInterval(()=>{


progress++;



if(loaderBar){

loaderBar.style.width =
progress+"%";

}



if(loadingPercent){

loadingPercent.textContent =
progress+"%";

}



if(loadingStatus){


if(progress>=10)
loadingStatus.textContent=messages[0];


if(progress>=30)
loadingStatus.textContent=messages[1];


if(progress>=50)
loadingStatus.textContent=messages[2];


if(progress>=75)
loadingStatus.textContent=messages[3];


if(progress>=95)
loadingStatus.textContent=messages[4];


if(progress>=100)
loadingStatus.textContent=messages[5];


}





if(progress>=100){


clearInterval(loader);



setTimeout(()=>{


// fade loader

if(pageLoader){

pageLoader.style.opacity="0";

pageLoader.style.transition="opacity .8s ease";

}





setTimeout(()=>{


if(pageLoader){

pageLoader.style.display="none";

}



// reveal page smoothly

document.body.classList.add(
"page-ready"
);



document.body.style.overflow="auto";



},900);



},500);



}



},20);



});






/*=========================================================
CUSTOM CURSOR
=========================================================*/


if(window.innerWidth > 991){


let mouseX=0;

let mouseY=0;


let ringX=0;

let ringY=0;



document.addEventListener(
"mousemove",
(e)=>{


mouseX=e.clientX;

mouseY=e.clientY;



if(cursor){

cursor.style.left=
mouseX+"px";


cursor.style.top=
mouseY+"px";


}


});





function animateCursor(){



ringX += (mouseX-ringX)*0.15;

ringY += (mouseY-ringY)*0.15;



if(cursorRing){

cursorRing.style.left=
ringX+"px";


cursorRing.style.top=
ringY+"px";


}



requestAnimationFrame(
animateCursor
);


}



animateCursor();



}

else{


if(cursor)
cursor.remove();



if(cursorRing)
cursor.remove();


}






/*=========================================================
FLOATING PARTICLES
=========================================================*/


function createParticle(){


if(!particles)
return;



const particle=
document.createElement("span");



particle.className=
"particle";



const size =
Math.random()*5+3;



particle.style.width =
size+"px";


particle.style.height =
size+"px";



particle.style.left =
Math.random()*100+"vw";



particle.style.bottom =
"-30px";



particle.style.animation =

`particleFloat ${8+
Math.random()*8}s linear forwards`;



particles.appendChild(
particle
);



particle.addEventListener(
"animationend",
()=>{


particle.remove();


});


}




for(let i=0;i<35;i++){

createParticle();

}



setInterval(()=>{


if(!document.hidden){

createParticle();

}


},700);







/*=========================================================
FLOATING LEAVES
=========================================================*/


document
.querySelectorAll(".leaves span")
.forEach((leaf,index)=>{


leaf.style.left =
Math.random()*100+"vw";


leaf.style.animationDuration =

(14+Math.random()*8)+"s";


leaf.style.animationDelay =

(index*1.2)+"s";


});






/*=========================================================
CONSOLE
=========================================================*/


console.log(

"%c🌿 LCC BAIS Wellness Portal",

"color:#69FFA8;font-size:22px;font-weight:bold;"

);


console.log(

"%cForgot Password Part 1 Loaded",

"color:white;font-size:15px;"

);
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FORGOT PASSWORD
JAVASCRIPT PART 2
FIREBASE PASSWORD RESET
=========================================================*/


/*=========================================================
FIREBASE IMPORT
=========================================================*/


import { auth } from "./firebase.js";


import {

sendPasswordResetEmail

}

from

"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";





/*=========================================================
ELEMENTS
=========================================================*/


const forgotForm =
document.getElementById(
"forgotPasswordForm"
);



const emailInput =
document.getElementById(
"email"
);



const message =
document.getElementById(
"message"
);



const sendResetBtn =
document.getElementById(
"sendResetBtn"
);



const successScreen =
document.getElementById(
"successScreen"
);



const forgotSection =
document.querySelector(
".forgot-section"
);



const sentEmail =
document.getElementById(
"sentEmail"
);



const openGmail =
document.getElementById(
"openGmail"
);





const backLogin =
document.getElementById(
"backLogin"
);



const returnLoader =
document.getElementById(
"returnLoader"
);






/*=========================================================
SEND PASSWORD RESET EMAIL
=========================================================*/


if(forgotForm){


forgotForm.addEventListener(
"submit",
async(e)=>{


e.preventDefault();



if(message){

message.textContent="";

}



const email =
emailInput.value.trim();



if(email===""){


message.style.color="#ff6b6b";


message.textContent=

"Please enter your Gmail account.";


return;


}





sendResetBtn.disabled=true;



sendResetBtn.innerHTML=

`

<i class="fa-solid fa-spinner fa-spin"></i>

Sending Reset Link...

`;




try{


await sendPasswordResetEmail(

auth,

email

);





/* SAVE EMAIL */

localStorage.setItem(

"resetEmail",

email

);





if(sentEmail){

sentEmail.textContent=email;

}




/* HIDE FORM */


if(forgotSection){

forgotSection.style.display="none";

}




/* SHOW SUCCESS */


if(successScreen){

successScreen.classList.remove(
"hidden"
);


successScreen.classList.add(
"active"
);


}





window.scrollTo({

top:0,

behavior:"smooth"

});





}

catch(error){



console.log(error);



message.style.color="#ff6b6b";



switch(error.code){



case "auth/user-not-found":

message.textContent=

"No account exists with this Gmail.";

break;




case "auth/invalid-email":

message.textContent=

"Invalid Gmail address.";

break;




case "auth/too-many-requests":

message.textContent=

"Too many attempts. Try again later.";

break;




default:

message.textContent=

"Something went wrong. Please try again.";


}




sendResetBtn.disabled=false;



sendResetBtn.innerHTML=

`

<i class="fa-solid fa-paper-plane"></i>

Send Password Reset Link

`;



}



});


}







/*=========================================================
REMOVE ERROR WHILE TYPING
=========================================================*/


if(emailInput){


emailInput.addEventListener(
"input",
()=>{


if(message){

message.textContent="";

}


});


}






/*=========================================================
OPEN GMAIL
=========================================================*/

if (openGmail) {

    openGmail.addEventListener("click", () => {

        window.open("https://mail.google.com", "_blank");

    });

}






/*=========================================================
BACK TO LOGIN
=========================================================*/


function returnToLogin(){



if(returnLoader){


returnLoader.classList.add(
"show"
);



const bar =
document.querySelector(
".return-progress-bar"
);



let progress=0;



const timer=setInterval(()=>{


progress++;



if(bar){

bar.style.width=
progress+"%";

}




if(progress>=100){


clearInterval(timer);




window.location.href=

"student-login.html";


}



},15);



}

else{


window.location.href=

"student-login.html";


}



}






if(backLogin){


backLogin.addEventListener(

"click",

returnToLogin

);


}




const backButton =
document.getElementById(
"backButton"
);



if(backButton){


backButton.addEventListener(

"click",

(e)=>{


e.preventDefault();


returnToLogin();


});


}






/*=========================================================
RESTORE BUTTON AFTER REFRESH
=========================================================*/


window.addEventListener(
"pageshow",
()=>{


if(sendResetBtn){


sendResetBtn.disabled=false;


sendResetBtn.innerHTML=

`

<i class="fa-solid fa-paper-plane"></i>

Send Password Reset Link

`;



}



});





console.log(

"%cFirebase Password Reset Ready",

"color:#69FFA8;font-size:16px;font-weight:bold;"

);
/*=========================================================
LCC BAIS STUDENT WELLNESS PORTAL
FORGOT PASSWORD
JAVASCRIPT PART 3
PREMIUM EFFECTS
=========================================================*/


/*=========================================================
INPUT FOCUS EFFECT
=========================================================*/


document
.querySelectorAll(".input-box input")
.forEach(input=>{


input.addEventListener(
"focus",
()=>{


if(input.parentElement){

input.parentElement.classList.add(
"active"
);

}


});



input.addEventListener(
"blur",
()=>{


if(input.value.trim()===""){


if(input.parentElement){

input.parentElement.classList.remove(
"active"
);

}


}



});


});






/*=========================================================
ENTER KEY SUBMIT
=========================================================*/


document.addEventListener(
"keydown",
(e)=>{


if(e.key==="Enter"){


if(document.activeElement===emailInput){


e.preventDefault();


if(forgotForm){

forgotForm.requestSubmit();

}


}



}



});







/*=========================================================
BUTTON RIPPLE EFFECT
=========================================================*/


document
.querySelectorAll("button")
.forEach(button=>{


button.addEventListener(
"click",
(e)=>{


const ripple =
document.createElement("span");



ripple.className="ripple";



const rect =
button.getBoundingClientRect();



ripple.style.left =
(e.clientX - rect.left)+"px";


ripple.style.top =
(e.clientY - rect.top)+"px";



button.appendChild(ripple);



setTimeout(()=>{


ripple.remove();


},700);



});


});







/*=========================================================
BUTTON HOVER EFFECT
=========================================================*/


document
.querySelectorAll(
".recover-btn,.gmail-btn,.login-btn"
)
.forEach(button=>{


button.addEventListener(
"mouseenter",
()=>{


button.style.transform =
"translateY(-4px)";


});



button.addEventListener(
"mouseleave",
()=>{


button.style.transform =
"translateY(0)";


});



});







/*=========================================================
LOGO GLOW
=========================================================*/


document
.querySelectorAll(
".loader-logo,.forgot-logo,.nav-logo,.footer-logo,.return-logo"
)
.forEach(logo=>{


logo.addEventListener(
"mouseenter",
()=>{


logo.style.filter =

"drop-shadow(0 0 35px #69FFA8)";


});



logo.addEventListener(
"mouseleave",
()=>{


logo.style.filter="";


});


});







/*=========================================================
CARD FLOAT EFFECT
=========================================================*/


document
.querySelectorAll(
".forgot-card,.success-card,.return-card"
)
.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const rect =
card.getBoundingClientRect();



const x =
e.clientX - rect.left;



const y =
e.clientY - rect.top;



const rotateY =
((x / rect.width)-0.5)*5;



const rotateX =
((y / rect.height)-0.5)*-5;




card.style.transform =

`
perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
`;



});





card.addEventListener(
"mouseleave",
()=>{


card.style.transform="";


});



});







/*=========================================================
REMOVE CURSOR ON TOUCH DEVICES
=========================================================*/


if(
window.matchMedia(
"(pointer:coarse)"
).matches
){


if(cursor){

cursor.remove();

}



if(cursorRing){

cursorRing.remove();

}



}







/*=========================================================
LOGO PRELOAD
=========================================================*/


const logoImage =
new Image();


logoImage.src =
"aboutlogo/lcc logo.jpg";







/*=========================================================
FINAL STATUS
=========================================================*/


console.log(

"%c🌿 Premium Forgot Password Effects Loaded",

"color:#69FFA8;font-size:16px;font-weight:bold;"

);