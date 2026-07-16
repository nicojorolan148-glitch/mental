import { auth } from "./firebase.js";

import {

    onAuthStateChanged

} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/*=========================================
    ELEMENTS
=========================================*/

const email = document.getElementById("email");

const educationLevel =
document.getElementById("educationLevel");

const dynamicFields =
document.getElementById("dynamicFields");

/*=========================================
    AUTH CHECK
=========================================*/

/*=========================================
    AUTH CHECK (DEVELOPER MODE)
=========================================*/

onAuthStateChanged(auth,(user)=>{

    if(!user){

        console.log("Developer Mode");

        email.value = "test@student.com";

        return;

    }

    email.value = user.email;

});


/*=========================================
    SAVE INFORMATION
=========================================*/

const form =
document.getElementById("studentForm");

const loader =
document.getElementById("loader");

const message =
document.getElementById("message");

form.addEventListener("submit",async(e)=>{

    e.preventDefault();

    loader.style.display="flex";

    const today = new Date().toLocaleDateString();

    const data = {

    Email: email.value,

    "Student ID": document.getElementById("studentID").value,

    "First Name": document.getElementById("firstName").value,

    "Middle Name": document.getElementById("middleName").value,

    "Last Name": document.getElementById("lastName").value,

    Gender: document.getElementById("gender").value,

    "Birth Date": document.getElementById("birthDate").value,

    "Contact Number": document.getElementById("contactNumber").value,

    Address: document.getElementById("address").value,

    "Emergency Contact": document.getElementById("emergencyContact").value,

    Relationship: document.getElementById("relationship").value,

    "Emergency Number": document.getElementById("emergencyNumber").value,

    Status: "Active",

    "Date Registered": today

};

    try{

        const response = await fetch(
        "https://sheetdb.io/api/v1/mz5l4tdskoqsq",
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                data:data

            })

        });

        loader.style.display="none";

        if(response.ok){

            message.style.color="#74ff9c";

            message.innerHTML=
            "✅ Student Information Saved Successfully!";

            setTimeout(()=>{

                window.location.href="dashboard.html";

            },1800);

        }

        else{

            message.style.color="#ff8b8b";

            message.innerHTML=
            "❌ Failed to save information.";

        }

    }

    catch(error){

        loader.style.display="none";

        console.error(error);

        message.style.color="#ff8b8b";

        message.innerHTML=
        "❌ Network Error.";

    }

});
/*====================================
        CUSTOM CURSOR
====================================*/

const cursor = document.querySelector(".cursor");
const cursorTrail = document.querySelector(".cursor-trail");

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

    document.querySelectorAll("button,a,input,select,textarea").forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursor.style.transform = "translate(-50%,-50%) scale(1.4)";
            cursorTrail.style.transform = "translate(-50%,-50%) scale(1.2)";

        });

        item.addEventListener("mouseleave", () => {

            cursor.style.transform = "translate(-50%,-50%) scale(1)";
            cursorTrail.style.transform = "translate(-50%,-50%) scale(1)";

        });

    });

}