/*=====================================================
    LCC BAIS WELLNESS PORTAL
    STUDENT REGISTER
    PART 1
======================================================*/

/*=====================================================
    FIREBASE IMPORTS
======================================================*/

import {
    auth,
    setPersistence,
    browserLocalPersistence
} from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    sendEmailVerification
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/*=====================================================
    DOM ELEMENTS
======================================================*/

const registerForm = document.getElementById("registerForm");

const email = document.getElementById("email");

const password = document.getElementById("password");

const confirmPassword =
document.getElementById("confirmPassword");

const agreeTerms =
document.getElementById("agreeTerms");

const registerMessage =
document.getElementById("registerMessage");

const registerButton =
document.querySelector(".register-btn");

const pageLoader =
document.getElementById("pageLoader");

const loaderTitle =
document.querySelector(".loader-content h2");

/*=====================================================
    PAGE LOADER
======================================================*/

window.addEventListener("load", () => {

    const progress =
    document.querySelector(".loader-progress");

    if(progress){

        progress.style.width = "100%";

    }

    setTimeout(() => {

        pageLoader.style.opacity = "0";
        pageLoader.style.visibility = "hidden";

        document.body.style.overflow = "auto";

    },1500);

});

/*=====================================================
    SHOW / HIDE PASSWORD
======================================================*/

const togglePassword =
document.getElementById("togglePassword");

const toggleConfirmPassword =
document.getElementById("toggleConfirmPassword");

function toggleInput(input,button){

    if(input.type==="password"){

        input.type="text";

        button.innerHTML=
        '<i class="fas fa-eye-slash"></i>';

    }else{

        input.type="password";

        button.innerHTML=
        '<i class="fas fa-eye"></i>';

    }

}

if(togglePassword){

    togglePassword.onclick=()=>{

        toggleInput(password,togglePassword);

    };

}

if(toggleConfirmPassword){

    toggleConfirmPassword.onclick=()=>{

        toggleInput(
            confirmPassword,
            toggleConfirmPassword
        );

    };

}

/*=====================================================
    INPUT EFFECTS
======================================================*/

document
.querySelectorAll(".input-box input")
.forEach(input=>{

    input.addEventListener("focus",()=>{

        input.parentElement.classList.add("active");

    });

    input.addEventListener("blur",()=>{

        if(input.value===""){

            input.parentElement
            .classList.remove("active");

        }

    });

});

/*=====================================================
    FLOATING PARTICLES
======================================================*/

const particles =
document.getElementById("particles");

function createParticles(){

    if(!particles) return;

    particles.innerHTML="";

    for(let i=0;i<40;i++){

        const particle =
        document.createElement("span");

        particle.className="particle";

        particle.style.left =
        Math.random()*100+"vw";

        particle.style.width =
        (2+Math.random()*5)+"px";

        particle.style.height =
        particle.style.width;

        particle.style.opacity =
        Math.random();

        particle.style.animationDuration =
        (8+Math.random()*8)+"s";

        particle.style.animationDelay =
        Math.random()*6+"s";

        particles.appendChild(particle);

    }

}

createParticles();

/*=====================================================
    HELPER FUNCTIONS
======================================================*/

function showLoader(text){

    loaderTitle.innerHTML=text;

    pageLoader.style.visibility="visible";

    pageLoader.style.opacity="1";

}

function hideLoader(){

    pageLoader.style.opacity="0";

    pageLoader.style.visibility="hidden";

}

function showMessage(message,color){

    registerMessage.style.color=color;

    registerMessage.innerHTML=message;

}

/*=====================================================
    READY
======================================================*/

console.log(
"%c✔ Student Register Part 1 Loaded",
"color:#74ff9c;font-size:18px;font-weight:bold;"
);
/*=====================================================
    FIREBASE REGISTRATION
======================================================*/

let isSubmitting = false;

registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    if (isSubmitting) return;

    isSubmitting = true;

    registerButton.disabled = true;

    registerButton.innerHTML = `
        <i class="fas fa-spinner fa-spin"></i>
        Creating Account...
    `;

    showMessage("", "#ffffff");

    /*==============================
            VALIDATION
    ==============================*/

    if (email.value.trim() === "") {

        showMessage("Please enter your Gmail address.", "#ff8f8f");

        resetRegisterButton();

        return;

    }

    if (password.value.length < 6) {

        showMessage(
            "Password must be at least 6 characters.",
            "#ff8f8f"
        );

        resetRegisterButton();

        return;

    }

    if (password.value !== confirmPassword.value) {

        showMessage(
            "Passwords do not match.",
            "#ff8f8f"
        );

        resetRegisterButton();

        return;

    }

    if (!agreeTerms.checked) {

        showMessage(
            "Please accept the Terms and Conditions.",
            "#ff8f8f"
        );

        resetRegisterButton();

        return;

    }

    try {

        showLoader("Creating Student Account...");

        await setPersistence(
            auth,
            browserLocalPersistence
        );

        const userCredential =
        await createUserWithEmailAndPassword(

            auth,

            email.value.trim(),

            password.value

        );

        console.log("Current User:", auth.currentUser);
console.log("Created User:", userCredential.user);

try {

    console.log("Sending verification email...");

    await sendEmailVerification(userCredential.user);

    console.log("✅ Verification email sent successfully!");

} catch (error) {

    console.error("❌ Verification Error");
    console.error("Code:", error.code);
    console.error("Message:", error.message);
    console.error(error);

}
        showLoader("Almost Done...");

        showMessage(
`
<b>✅ Account Created Successfully!</b><br><br>

📧 A verification email has been sent to your Gmail.<br><br>

<b>Please check:</b><br>

📥 Inbox<br>
📂 Spam<br><br>

Click the verification link inside the email.<br><br>

After verifying your email, log in to your account to continue to the Student Information Form.
`,
"#74ff9c"
);

        setTimeout(() => {

            window.location.href =
            "verify-email.html";

        }, 2500);

    }

    catch (error) {

        console.error(error);

        hideLoader();

        switch (error.code) {

            case "auth/email-already-in-use":

                showMessage(

                    "This Gmail is already registered.",

                    "#ff8f8f"

                );

            break;

            case "auth/invalid-email":

                showMessage(

                    "Please enter a valid Gmail address.",

                    "#ff8f8f"

                );

            break;

            case "auth/weak-password":

                showMessage(

                    "Password is too weak.",

                    "#ff8f8f"

                );

            break;

            case "auth/too-many-requests":

                showMessage(

                    "Too many attempts. Please try again later.",

                    "#ff8f8f"

                );

            break;

            default:

                showMessage(

                    error.message,

                    "#ff8f8f"

                );

        }

        resetRegisterButton();

    }

});

/*=====================================================
    RESET REGISTER BUTTON
======================================================*/

function resetRegisterButton() {

    isSubmitting = false;

    registerButton.disabled = false;

    registerButton.innerHTML = `

        <i class="fas fa-user-plus"></i>

        Create Account

    `;

}
/*=====================================================
    PART 3
    FINAL FEATURES
======================================================*/

/*====================================
    PASSWORD STRENGTH
====================================*/

password.addEventListener("input", () => {

    if (password.value.length === 0) {

        password.style.borderColor = "";

    } else if (password.value.length < 6) {

        password.style.borderColor = "#ff7b7b";

    } else {

        password.style.borderColor = "#74ff9c";

    }

});

/*====================================
    PASSWORD MATCH
====================================*/

confirmPassword.addEventListener("input", () => {

    if (confirmPassword.value === "") {

        confirmPassword.style.borderColor = "";

        return;

    }

    if (password.value === confirmPassword.value) {

        confirmPassword.style.borderColor = "#74ff9c";

    } else {

        confirmPassword.style.borderColor = "#ff7b7b";

    }

});

/*====================================
    ENTER KEY SUPPORT
====================================*/

document.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        const active = document.activeElement;

        if (

            active === email ||

            active === password ||

            active === confirmPassword

        ) {

            e.preventDefault();

            registerForm.requestSubmit();

        }

    }

});

/*====================================
    BACK TO LOGIN
====================================*/

const loginAccount =
document.getElementById("loginAccount");

if (loginAccount) {

    loginAccount.addEventListener("click", () => {

        showLoader("Opening Login...");

        setTimeout(() => {

            window.location.href =
            "student-login.html";

        }, 1200);

    });

}

/*====================================
    PAGE TRANSITIONS
====================================*/

window.addEventListener("pageshow", () => {

    document.body.style.opacity = "1";

});

window.addEventListener("beforeunload", () => {

    document.body.style.opacity = "0";

});

/*====================================
    CUSTOM CURSOR
====================================*/

const cursor =
document.querySelector(".cursor");

const cursorTrail =
document.querySelector(".cursor-trail");

if (cursor && cursorTrail) {

    let mouseX = 0;
    let mouseY = 0;

    let trailX = 0;
    let trailY = 0;

    document.addEventListener("mousemove", (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";

    });

    function animateCursor() {

        trailX += (mouseX - trailX) * 0.18;
        trailY += (mouseY - trailY) * 0.18;

        cursorTrail.style.left = trailX + "px";
        cursorTrail.style.top = trailY + "px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    document.querySelectorAll(

        "button,a,input,label"

    ).forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursor.classList.add("active");
            cursorTrail.classList.add("active");

        });

        item.addEventListener("mouseleave", () => {

            cursor.classList.remove("active");
            cursorTrail.classList.remove("active");

        });

    });

}

/*====================================
    CONSOLE
====================================*/

console.log(
"%c✔ Student Register Loaded Successfully",
"color:#74ff9c;font-size:18px;font-weight:bold;"
);

console.log(
"%cFirebase Authentication Ready",
"color:#74ff9c;font-size:15px;"
);

console.log(
"%cLCC Bais Wellness Portal",
"color:white;font-size:14px;"
);