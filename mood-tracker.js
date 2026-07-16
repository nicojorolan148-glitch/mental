/*==================================================
FIREBASE USER
==================================================*/

import { auth } from "./firebase.js";

import {

    onAuthStateChanged,

    signOut

} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

let currentUserEmail = "";

onAuthStateChanged(auth,(user)=>{

    if(user){

        currentUserEmail = user.email;

        console.log("Logged in as:",currentUserEmail);

        loadMoodHistory();

    }

    else{

        window.location.href="student-login.html";

    }

});
/*==================================================
MOOD SELECTION MODULE
==================================================*/

const moodButtons = document.querySelectorAll(".mood-option");

let selectedMood = "";

moodButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove previous selection
        moodButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked button
        button.classList.add("active");

        // Save selected mood
        selectedMood = button.dataset.mood;

        console.log("Selected Mood:", selectedMood);

    });

});
/*==================================================
PREMIUM LOADER
==================================================*/

const loader = document.getElementById("loader");

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hide");

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }, 1800);

});
/*==================================================
BACK TO DASHBOARD
==================================================*/

const backBtn = document.getElementById("backDashboard");
const transition = document.getElementById("pageTransition");
const transitionText = document.getElementById("transitionText");

if (backBtn) {

    backBtn.addEventListener("click", () => {

        transition.style.display = "flex";

        transitionText.textContent = "Returning to Dashboard...";

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 1800);

    });

}
/*==================================================
SUCCESS POPUP
==================================================*/

const popup = document.getElementById("successPopup");

function showSuccessPopup() {

    popup.classList.add("show");

    setTimeout(() => {

        popup.classList.remove("show");

    }, 2500);

}
/*==================================================
SHEETDB SAVE MODULE
==================================================*/

const API_URL = "https://sheetdb.io/api/v1/4no3r4fsekaic";
const STUDENT_API = "https://sheetdb.io/api/v1/mz5l4tdskoqsq";

const saveMoodBtn = document.getElementById("saveMoodBtn");

saveMoodBtn.addEventListener("click", saveMood);

async function saveMood(){

    if(selectedMood === ""){

        alert("Please select your mood first.");

        return;

    }

    // Temporary email
    // Later we'll replace this with Firebase Authentication
    const email = currentUserEmail;
    const studentName = await getStudentName(email);

    const now = new Date();

    const date = now.toLocaleDateString();

    const time = now.toLocaleTimeString();

    const note = document.getElementById("moodNote").value;

    const stress = document.getElementById("stressLevel").value;

    const energy = document.getElementById("energyLevel").value;

    const sleep = document.getElementById("sleepHours").value;

    const body = {

    data:[

        {

            Email: email,

            StudentName: studentName,

            Date: date,

            Time: time,

            Mood: selectedMood,

            Note: note,

            Stress: stress,

            Energy: energy,

            Sleep: sleep

        }

    ]

};

    try{

        const response = await fetch(API_URL,{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(body)

        });

        if(!response.ok){

            throw new Error("Failed to save.");

        }

        showSuccessPopup();

        clearMoodForm();

        loadMoodHistory();

    }

    catch(error){

        console.error(error);

        alert("Unable to save your mood.");

    }

}
/*==================================================
CLEAR FORM
==================================================*/

function clearMoodForm(){

    moodButtons.forEach(button=>{

        button.classList.remove("active");

    });

    selectedMood="";

    document.getElementById("moodNote").value="";

    document.getElementById("stressLevel").value=3;

    document.getElementById("energyLevel").value=3;

    document.getElementById("sleepHours").value="7";

}
/*==================================================
LOAD MOOD HISTORY
==================================================*/

async function loadMoodHistory(){

    const historyContainer =
    document.getElementById("historyContainer");

    historyContainer.innerHTML = "";

    // Temporary email
    // Replace later with Firebase email
    const email=currentUserEmail;
    try{

        const response = await fetch(API_URL);

        const moods = await response.json();

        const userMoods = moods.filter(item=>{

            return item.Email === email;

        });

        if(userMoods.length===0){

            historyContainer.innerHTML=`

            <div class="empty-history">

                <i class="fas fa-face-smile"></i>

                <h3>No Mood History Yet</h3>

                <p>

                    Your saved mood entries will appear here.

                </p>

            </div>

            `;

            return;

        }

        userMoods.reverse();

        userMoods.forEach(item=>{

            historyContainer.innerHTML += `

            <div class="history-item">

                <div class="history-top">

                    <h3>${item.Mood}</h3>

                    <span>

                        ${item.Date}

                    </span>

                </div>

                <p>

                    ${item.Note}

                </p>

                <div class="history-info">

                    <small>

                        Stress:
                        ${item.Stress}

                    </small>

                    <small>

                        Energy:
                        ${item.Energy}

                    </small>

                    <small>

                        Sleep:
                        ${item.Sleep} hrs

                    </small>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.error(error);

    }

}
/*==================================================
INITIALIZE
==================================================*/

loadMoodHistory();
/*==================================================
LOGOUT
==================================================*/

const logoutBtn=document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.addEventListener("click",async()=>{

        const answer=confirm(

            "Are you sure you want to logout?"

        );

        if(!answer) return;

        try{

            await signOut(auth);

            window.location.href="student-login.html";

        }

        catch(error){

            console.error(error);

        }

    });

}
/*==================================================
CUSTOM CURSOR
==================================================*/

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

document.addEventListener("mousemove",(e)=>{

    cursorDot.style.left = e.clientX + "px";
    cursorDot.style.top = e.clientY + "px";

    cursorRing.style.left = e.clientX + "px";
    cursorRing.style.top = e.clientY + "px";

});

document.querySelectorAll(

    "button,a,input,textarea,select"

).forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        cursorRing.style.width="55px";
        cursorRing.style.height="55px";
        cursorRing.style.background="rgba(87,245,164,.15)";

    });

    item.addEventListener("mouseleave",()=>{

        cursorRing.style.width="38px";
        cursorRing.style.height="38px";
        cursorRing.style.background="transparent";

    });

});
async function getStudentName(email){

    try{

        const response = await fetch(STUDENT_API);

        const students = await response.json();

        const student = students.find(item => item.Email === email);

        if(!student){

            return "";

        }

        return `${student["First Name"]} ${student["Middle Name"]} ${student["Last Name"]}`;

    }catch(error){

        console.error(error);

        return "";

    }

}