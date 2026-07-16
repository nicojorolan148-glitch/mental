/*==================================================
LCC BAIS STUDENT WELLNESS PORTAL
COUNSELING APPOINTMENT
appointment.js VERSION 2
PART 1
==================================================*/

import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

/*==================================================
SHEETDB APIS
==================================================*/

const STUDENT_API =
"https://sheetdb.io/api/v1/mz5l4tdskoqsq";

const APPOINTMENT_API =
"https://sheetdb.io/api/v1/0wqyl5edbh1dt";

/*==================================================
GLOBAL VARIABLES
==================================================*/

let currentUser = null;
let studentData = null;
let appointments = [];

let selectedTime = "";
let selectedAppointmentType = "";
let selectedPriority = "Normal";

/*==================================================
DOM ELEMENTS
==================================================*/

const $ = id => document.getElementById(id);

const loader = $("loader");

const studentName = $("studentName");
const studentID = $("studentID");
const studentEmail = $("studentEmail");
const studentCourse = $("studentCourse");
const studentYear = $("studentYear");
const studentSection = $("studentSection");

const appointmentDate = $("appointmentDate");
const appointmentReason = $("appointmentReason");
const submitAppointment = $("submitAppointment");

const successPopup = $("successPopup");
const closePopup = $("closePopup");

const appointmentHistory = $("appointmentHistory");

const totalAppointments = $("totalAppointments");
const pendingAppointments = $("pendingAppointments");
const approvedAppointments = $("approvedAppointments");
const completedAppointments = $("completedAppointments");

const liveClock = $("liveClock");
const todayDate = $("todayDate");

const logoutBtn = $("logoutBtn");

const backDashboard = $("backDashboard");

const pageTransition = $("pageTransition");
const transitionText = $("transitionText");

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", init);

async function init(){

    startClock();

    showToday();

    setMinimumDate();

    hideLoader();

    initializeSelections();

    initializePopup();

}

/*==================================================
FIREBASE
==================================================*/

onAuthStateChanged(auth, async(user)=>{

    if(!user){

        location.href="student-login.html";

        return;

    }

    currentUser=user;

    console.log(
        "Logged in:",
        currentUser.email
    );

    await loadStudent();

    await loadAppointments();

});

/*==================================================
LOADER
==================================================*/

function hideLoader(){

    window.addEventListener("load",()=>{

        setTimeout(()=>{

            loader.style.opacity="0";

            loader.style.visibility="hidden";

        },1800);

    });

}

/*==================================================
CLOCK
==================================================*/

function startClock(){

    updateClock();

    setInterval(updateClock,1000);

}

function updateClock(){

    const now=new Date();

    liveClock.textContent=

    now.toLocaleTimeString(

        "en-US",

        {

            hour:"numeric",

            minute:"2-digit",

            second:"2-digit"

        }

    );

}

/*==================================================
TODAY
==================================================*/

function showToday(){

    todayDate.textContent=

    new Date().toLocaleDateString(

        "en-US",

        {

            weekday:"long",

            month:"long",

            day:"numeric",

            year:"numeric"

        }

    );

}

/*==================================================
MINIMUM DATE
==================================================*/

function setMinimumDate(){

    appointmentDate.min=

    new Date()

    .toISOString()

    .split("T")[0];

}

/*==================================================
LOAD STUDENT
==================================================*/

async function loadStudent(){

    try{

        const response=

        await fetch(STUDENT_API);

        const students=

        await response.json();

        studentData=

        students.find(

            student=>

            student.Email &&

            student.Email.toLowerCase()===

            currentUser.email.toLowerCase()

        );

        if(!studentData){

            alert(

                "Student record not found."

            );

            return;

        }

        studentName.textContent=

`${studentData["First Name"]} ${studentData["Middle Name"]} ${studentData["Last Name"]}`.replace(/\s+/g," ").trim();

        studentID.textContent=

        studentData["Student ID"] || "-";

        studentEmail.textContent=

        studentData.Email || "-";

        studentCourse.textContent=

        studentData["Grade/Course"] || "-";

        studentYear.textContent=

        studentData["Year/Grade"] || "-";

        studentSection.textContent=

        studentData.Section || "-";

        console.log(

            "Student Loaded",

            studentData

        );

    }

    catch(error){

        console.error(error);

    }

}

/*==================================================
LOAD APPOINTMENTS
==================================================*/



/*==================================================
HELPERS
==================================================*/

function getCurrentDateTime(){

    return new Date()

    .toLocaleString(

        "en-US",

        {

            year:"numeric",

            month:"2-digit",

            day:"2-digit",

            hour:"2-digit",

            minute:"2-digit",

            second:"2-digit"

        }

    );

}

function generateQueueNumber(){

    if(appointments.length === 0){

        return "Queue 001";

    }

    const numbers = appointments
        .map(item => parseInt((item.QueueNo || "").replace("Queue ", "")))
        .filter(num => !isNaN(num));

    const next = numbers.length ? Math.max(...numbers) + 1 : 1;

    return "Queue " + String(next).padStart(3, "0");

}
/*==================================================
VERSION 2
PART 2A
SELECTIONS + VALIDATION
==================================================*/

/*==================================================
INITIALIZE SELECTIONS
==================================================*/

function initializeSelections(){

    initializeTimeCards();

    initializeAppointmentTypes();

    initializePriorityCards();

}

/*==================================================
TIME CARDS
==================================================*/

function initializeTimeCards(){

    const cards = document.querySelectorAll(".time-card");

    cards.forEach(card=>{

        card.addEventListener("click",()=>{

            cards.forEach(c=>{

                c.classList.remove("active");

            });

            card.classList.add("active");

            selectedTime = card.dataset.time;

        });

    });

}

/*==================================================
APPOINTMENT TYPE
==================================================*/

function initializeAppointmentTypes(){

    const cards = document.querySelectorAll(".appointment-type");

    cards.forEach(card=>{

        card.addEventListener("click",()=>{

            cards.forEach(c=>{

                c.classList.remove("active");

            });

            card.classList.add("active");

            selectedAppointmentType =

            card.dataset.type;

        });

    });

}

/*==================================================
PRIORITY
==================================================*/

function initializePriorityCards(){

    const cards = document.querySelectorAll(".priority-card");

    cards.forEach(card=>{

        card.addEventListener("click",()=>{

            cards.forEach(c=>{

                c.classList.remove("active");

            });

            card.classList.add("active");

            selectedPriority =

            card.dataset.priority;

        });

    });

}

/*==================================================
FORM VALIDATION
==================================================*/

function validateAppointment(){

    if(!appointmentDate.value){

        alert("Please select an appointment date.");

        return false;

    }

    if(selectedTime===""){

        alert("Please select an appointment time.");

        return false;

    }

    if(selectedAppointmentType===""){

        alert("Please choose an appointment type.");

        return false;

    }

    if(appointmentReason.value.trim()===""){

        alert("Please enter your reason.");

        appointmentReason.focus();

        return false;

    }

    return true;

}

/*==================================================
CREATE APPOINTMENT OBJECT
==================================================*/

function createAppointmentData(){

    const queueNo = generateQueueNumber();

    return{

        data:{

            ID: Date.now(),

            QueueNo: queueNo,

            StudentID:

            studentData["Student ID"],

            StudentName:

`${studentData["First Name"]} ${studentData["Middle Name"]} ${studentData["Last Name"]}`

.replace(/\s+/g," ")

.trim(),

            Email:

            studentData.Email,

            Course:

            studentData["Grade/Course"],

            YearLevel:

            studentData["Year/Grade"],

            Section:

            studentData.Section,

            AppointmentDate:

            appointmentDate.value,

            AppointmentTime:

            selectedTime,

            AppointmentType:

            selectedAppointmentType,

            Reason:

            appointmentReason.value.trim(),

            Priority:

            selectedPriority,

            Status:

            "Pending",

            DateSubmitted:

            getCurrentDateTime()

        }

    };

}

/*==================================================
BUTTON EVENT
==================================================*/

submitAppointment.addEventListener(

    "click",

    submitAppointmentRequest

);

/*==================================================
PART 2B
NEXT

✔ Save to SheetDB
✔ Success Popup
✔ Reset Form
✔ Reload History
==================================================*/
/*==================================================
VERSION 2
PART 2B
SUBMIT APPOINTMENT
==================================================*/

async function submitAppointmentRequest(){

    if(!validateAppointment()) return;

    submitAppointment.disabled = true;

    submitAppointment.innerHTML = `
        <i class="fas fa-spinner fa-spin"></i>
        Submitting...
    `;

    try{

        const appointmentData = createAppointmentData();

        const response = await fetch(

            APPOINTMENT_API,

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(appointmentData)

            }

        );

        if(!response.ok){

            throw new Error(
                "Unable to submit appointment."
            );

        }

        /* Refresh */

        await loadAppointments();

        renderAppointments(appointments);

        updateSummaryCards(appointments);

        /* Success */

        successPopup.classList.add("show");

        resetForm();

    }

    catch(error){

        console.error(error);

        alert(
            "Something went wrong while submitting your appointment."
        );

    }

    finally{

        submitAppointment.disabled = false;

        submitAppointment.innerHTML = `

            <i class="fas fa-paper-plane"></i>

            Submit Appointment Request

        `;

    }

}

/*==================================================
RESET FORM
==================================================*/

function resetForm(){

    appointmentDate.value = "";

    appointmentReason.value = "";

    selectedTime = "";

    selectedAppointmentType = "";

    selectedPriority = "Normal";

    document.querySelectorAll(".time-card")
    .forEach(card=>{

        card.classList.remove("active");

    });

    document.querySelectorAll(".appointment-type")
    .forEach(card=>{

        card.classList.remove("active");

    });

    document.querySelectorAll(".priority-card")
    .forEach(card=>{

        card.classList.remove("active");

    });

}

/*==================================================
SUCCESS POPUP
==================================================*/

function initializePopup(){

    closePopup.addEventListener("click",()=>{

        successPopup.classList.remove("show");

    });

    successPopup.addEventListener("click",(e)=>{

        if(e.target===successPopup){

            successPopup.classList.remove("show");

        }

    });

    document.addEventListener("keydown",(e)=>{

        if(e.key==="Escape"){

            successPopup.classList.remove("show");

        }

    });

}
/*==================================================
VERSION 2
PART 3A
APPOINTMENT HISTORY
==================================================*/

/*==================================================
LOAD APPOINTMENTS
==================================================*/

async function loadAppointments(){

    try{

        const response = await fetch(APPOINTMENT_API);

        if(!response.ok){

            throw new Error(
                "Unable to retrieve appointments."
            );

        }

        const data = await response.json();

        appointments = data.filter(item=>{

            return (
                item.Email &&
                currentUser &&
                item.Email.toLowerCase() ===
                currentUser.email.toLowerCase()
            );

        });

        renderAppointments(appointments);

        updateSummaryCards(appointments);

    }

    catch(error){

        console.error(error);

    }

}

/*==================================================
RENDER HISTORY
==================================================*/

function renderAppointments(list){

    appointmentHistory.innerHTML = "";

    if(list.length===0){

        appointmentHistory.innerHTML = `

        <div class="empty-history">

            <i class="fas fa-calendar-xmark"></i>

            <h3>No Appointment History</h3>

            <p>

                Your submitted appointments
                will appear here.

            </p>

        </div>

        `;

        return;

    }

    [...list]

    .sort((a,b)=>{

        return new Date(b.DateSubmitted) -

               new Date(a.DateSubmitted);

    })

    .forEach(item=>{

        appointmentHistory.innerHTML += `

        <div class="appointment-item">

            <div class="appointment-top">

                <div class="appointment-title">

                    <div class="appointment-icon">

                        <i class="fas fa-calendar-check"></i>

                    </div>

                    <div>

                        <h3>

                            ${item.AppointmentType}

                        </h3>

                        <p>

                            ${item.AppointmentDate}

                            •

                            ${item.AppointmentTime}

                        </p>

                    </div>

                </div>

                <span class="status-badge ${item.Status.toLowerCase().replace(/\s+/g,'-')}">

                    ${item.Status}

                </span>

            </div>

            <div class="appointment-details">

                <div class="queue-ticket">

    <div class="queue-title">

        <i class="fas fa-ticket-alt"></i>

        Queue Ticket

    </div>

    <div class="queue-number">

        ${item.QueueNo}

    </div>

</div>
                <div class="detail-card">

    <strong class="detail-title">

        <i class="fas fa-file-lines"></i>

        Reason

    </strong>

    <div class="reason-box">

        <p class="reason-text">

            ${item.Reason}

        </p>

    </div>

</div>

                <div class="detail-card">

    <strong class="detail-title">

        <i class="fas fa-bolt"></i>

        Priority

    </strong>

    <div class="priority-box">

        <span class="priority-badge ${item.Priority.toLowerCase()}">

            ${item.Priority}

        </span>

    </div>

</div>

                <div class="detail-card">

    <strong class="detail-title">

        <i class="fas fa-clock"></i>

        Submitted

    </strong>

    <div class="submitted-box">

        <div class="submitted-date">

            ${
                item.DateSubmitted
                ? new Date(item.DateSubmitted).toLocaleDateString("en-US",{
                    month:"long",
                    day:"numeric",
                    year:"numeric"
                })
                : "Not Available"
            }

        </div>

        <div class="submitted-time">

            ${
                item.DateSubmitted
                ? new Date(item.DateSubmitted).toLocaleTimeString("en-US",{
                    hour:"numeric",
                    minute:"2-digit"
                })
                : "--:--"
            }

        </div>

    </div>

</div>

            ${item.Status==="Pending" ? `

            <div class="appointment-actions">

                <button

                    class="cancel-btn"

                    data-queue="${item.QueueNo}">

                    <i class="fas fa-ban"></i>

                    Cancel Appointment

                </button>

            </div>

            ` : ""}

        </div>

        `;

    });

}
/*==================================================
VERSION 2
PART 3B
SUMMARY • FILTERS • LOGOUT • DASHBOARD
==================================================*/

/*==================================================
SUMMARY CARDS
==================================================*/

function updateSummaryCards(list){

    totalAppointments.textContent = list.length;

    pendingAppointments.textContent =

        list.filter(item =>

            item.Status === "Pending"

        ).length;

    approvedAppointments.textContent =

        list.filter(item =>

            item.Status === "Approved"

        ).length;

    completedAppointments.textContent =

        list.filter(item =>

            item.Status === "Completed"

        ).length;

}

/*==================================================
FILTER BUTTONS
==================================================*/

const filterButtons =

document.querySelectorAll(".filter-btn");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter =

        button.dataset.filter;

        if(filter==="All"){

            renderAppointments(appointments);

            return;

        }

        const filtered =

        appointments.filter(item=>{

            return item.Status===filter;

        });

        renderAppointments(filtered);

    });

});

/*==================================================
BACK TO DASHBOARD
==================================================*/

backDashboard.addEventListener("click",()=>{

    transitionText.textContent =

    "Returning to Dashboard...";

    pageTransition.classList.add("show");

    setTimeout(()=>{

        window.location.href="dashboard.html";

    },1800);

});

/*==================================================
LOGOUT
==================================================*/

logoutBtn.addEventListener("click",async()=>{

    const confirmLogout =

    confirm(

        "Are you sure you want to logout?"

    );

    if(!confirmLogout) return;

    transitionText.textContent =

    "Signing Out...";

    pageTransition.classList.add("show");

    try{

        await signOut(auth);

        setTimeout(()=>{

            window.location.href=

            "student-login.html";

        },1200);

    }

    catch(error){

        console.error(error);

        alert(

            "Unable to logout."

        );

    }

});

/*==================================================
AUTO REFRESH HISTORY
==================================================*/

setInterval(()=>{

    if(currentUser){

        loadAppointments();

    }

},30000);
/*==================================================
VERSION 2
PART 3C
CANCEL APPOINTMENT
==================================================*/

document.addEventListener("click", async (e)=>{

    const button = e.target.closest(".cancel-btn");

    if(!button) return;

    const queueNo = button.dataset.queue;

    const appointment = appointments.find(item=>

        item.QueueNo === queueNo

    );

    if(!appointment){

        alert("Appointment not found.");

        return;

    }

    if(appointment.Status !== "Pending"){

        alert(

            "Only pending appointments can be cancelled."

        );

        return;

    }

    const cancelModal = document.getElementById("cancelModal");
const cancelQueueNumber = document.getElementById("cancelQueueNumber");
const keepAppointment = document.getElementById("keepAppointment");
const confirmCancelBtn = document.getElementById("confirmCancel");

cancelQueueNumber.textContent = queueNo;

cancelModal.classList.add("show");

keepAppointment.onclick = () => {

    cancelModal.classList.remove("show");

};

confirmCancelBtn.onclick = async () => {

    cancelModal.classList.remove("show");

    button.disabled = true;

    button.innerHTML = `
        <i class="fas fa-spinner fa-spin"></i>
        Cancelling...
    `;

    try{

        const response = await fetch(

            `${APPOINTMENT_API}/QueueNo/${encodeURIComponent(queueNo)}`,

            {

                method:"PATCH",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    data:{
                        Status:"Cancelled by Student"
                    }

                })

            }

        );

        if(!response.ok){

            throw new Error("Unable to cancel appointment.");

        }

        await loadAppointments();

        renderAppointments(appointments);

        updateSummaryCards(appointments);

    }

    catch(error){

        console.error(error);

        alert("Unable to cancel appointment.");

    }

};

    
});

/*==================================================
PAGE TRANSITION
==================================================*/

function showTransition(message){

    transitionText.textContent = message;

    pageTransition.classList.add("show");

}

function hideTransition(){

    pageTransition.classList.remove("show");

}

/*==================================================
UTILITY
==================================================*/

function refreshPageData(){

    loadAppointments();

}

/*==================================================
VERSION 2 COMPLETE
==================================================*/

console.log(

"%cAppointment Module Version 2 Loaded",

"color:#57f5a4;font-size:16px;font-weight:bold;"

);
/*==================================================
PREMIUM DASHBOARD CURSOR
==================================================*/

const cursor = document.querySelector(".cursor");

const cursorTrail = document.querySelector(".cursor-trail");

const mouseGlow = document.querySelector(".mouse-glow");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let trailX = mouseX;
let trailY = mouseY;

document.addEventListener("mousemove",(e)=>{

    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";

});

function animateCursor(){

    trailX += (mouseX - trailX) * 0.15;

    trailY += (mouseY - trailY) * 0.15;

    cursorTrail.style.left = trailX + "px";
    cursorTrail.style.top = trailY + "px";

    mouseGlow.style.left = trailX + "px";
    mouseGlow.style.top = trailY + "px";

    requestAnimationFrame(animateCursor);

}

animateCursor();

/*==================================================
CURSOR CLICK EFFECT
==================================================*/

document.addEventListener("mousedown",()=>{

    cursor.style.transform =
    "translate(-50%,-50%) scale(.7)";

    cursorTrail.style.transform =
    "translate(-50%,-50%) scale(.8)";

});

document.addEventListener("mouseup",()=>{

    cursor.style.transform =
    "translate(-50%,-50%) scale(1)";

    cursorTrail.style.transform =
    "translate(-50%,-50%) scale(1)";

});