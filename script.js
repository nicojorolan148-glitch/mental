/*==================================================
        LCC BAIS WELLNESS PORTAL
        SCRIPT.JS - PART 1
==================================================*/

"use strict";

/*==================================================
                INITIALIZE WEBSITE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initNavigation();
    initCursor();
    initParticles();
    initPetals();
    initScrollReveal();
    initHeader();
    initHeroAnimation();

});

/*==================================================
                LOADER
==================================================*/

function initLoader(){

    const loader = document.getElementById("loader");

    if(!loader) return;

    document.body.classList.add("loading");
    document.body.style.overflow = "hidden";

    setTimeout(() => {

        loader.classList.add("loaded");

        setTimeout(() => {

            loader.classList.add("loader-hidden");

            document.body.classList.remove("loading");

            document.body.style.overflow = "auto";

        },600);

    },1800);

}

/*==================================================
                SMOOTH NAVIGATION
==================================================*/

function initNavigation(){

    document.querySelectorAll('nav a[href^="#"]').forEach(link=>{

        link.addEventListener("click",e=>{

            e.preventDefault();

            const target=document.querySelector(

                link.getAttribute("href")

            );

            if(target){

                target.scrollIntoView({

                    behavior:"smooth",

                    block:"start"

                });

            }

        });

    });

}

/*==================================================
                HEADER EFFECT
==================================================*/

function initHeader(){

    const header=document.querySelector("header");

    if(!header) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY>30){

            header.classList.add("header-scroll");

        }else{

            header.classList.remove("header-scroll");

        }

    });

}

/*==================================================
                HERO INTRO
==================================================*/

function initHeroAnimation(){

    const hero=document.querySelector(".hero-box");

    if(!hero) return;

    hero.animate(

        [

            {

                opacity:0,

                transform:"translateY(60px)"

            },

            {

                opacity:1,

                transform:"translateY(0)"

            }

        ],

        {

            duration:1000,

            easing:"ease-out",

            fill:"forwards"

        }

    );

}

/*==================================================
                CUSTOM CURSOR
==================================================*/

function initCursor(){

    if(window.innerWidth<=768) return;

    const cursor=document.querySelector(".cursor");

    const trail=document.querySelector(".cursor-trail");

    if(!cursor || !trail) return;

    let mouseX=0;
    let mouseY=0;

    let trailX=0;
    let trailY=0;

    document.addEventListener("mousemove",e=>{

        mouseX=e.clientX;
        mouseY=e.clientY;

        cursor.style.left=mouseX+"px";
        cursor.style.top=mouseY+"px";

    });

    function animate(){

        trailX+=(mouseX-trailX)*0.18;
        trailY+=(mouseY-trailY)*0.18;

        trail.style.left=trailX+"px";
        trail.style.top=trailY+"px";

        requestAnimationFrame(animate);

    }

    animate();

    document.querySelectorAll(

        "a,button,.card,.member-card"

    ).forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            cursor.classList.add("active");
            trail.classList.add("active");

        });

        item.addEventListener("mouseleave",()=>{

            cursor.classList.remove("active");
            trail.classList.remove("active");

        });

    });

}

/*==================================================
                FLOATING PARTICLES
==================================================*/

function initParticles(){

    const container=document.querySelector(".particles-container");

    if(!container) return;

    container.innerHTML="";

    const total = window.innerWidth < 768 ? 18 : 55;

    for(let i=0;i<total;i++){

        const particle=document.createElement("span");

        particle.className="particle";

        particle.style.left=Math.random()*100+"%";

        particle.style.top=Math.random()*100+"%";

        const size=Math.random()*8+4;

        particle.style.width=size+"px";
        particle.style.height=size+"px";

        particle.style.opacity=Math.random()*0.6+0.2;

        particle.style.animationDuration=
        (10+Math.random()*10)+"s";

        particle.style.animationDelay=
        Math.random()*6+"s";

        container.appendChild(particle);

    }

}
/*==================================================
        SCRIPT.JS - PART 2
==================================================*/

/*==================================================
            FLOWER PETALS
==================================================*/

function initPetals(){

    const canvas=document.getElementById("petals");

    if(!canvas) return;

    const ctx=canvas.getContext("2d");

    function resize(){

        canvas.width=window.innerWidth;
        canvas.height=window.innerHeight;

    }

    resize();

    window.addEventListener("resize",resize);

    const petals=[];

    class Petal{

        constructor(){

            this.reset();

        }

        reset(){

            this.x=Math.random()*canvas.width;

            this.y=Math.random()*canvas.height;

            this.size=Math.random()*8+5;

            this.speed=Math.random()*1.5+0.5;

            this.swing=Math.random()*2;

            this.angle=Math.random()*Math.PI*2;

        }

        update(){

            this.y+=this.speed;

            this.x+=Math.sin(this.angle)*this.swing;

            this.angle+=0.02;

            if(this.y>canvas.height+20){

                this.y=-20;

                this.x=Math.random()*canvas.width;

            }

        }

        draw(){

            ctx.beginPath();

            ctx.fillStyle="rgba(180,255,190,.45)";

            ctx.ellipse(

                this.x,

                this.y,

                this.size/2,

                this.size,

                Math.PI/4,

                0,

                Math.PI*2

            );

            ctx.fill();

        }

    }

    for(let i=0;i<35;i++){

        petals.push(new Petal());

    }

    function animate(){

        ctx.clearRect(

            0,

            0,

            canvas.width,

            canvas.height

        );

        petals.forEach(p=>{

            p.update();

            p.draw();

        });

        requestAnimationFrame(animate);

    }

    animate();

}

/*==================================================
            SCROLL REVEAL
==================================================*/

function initScrollReveal(){

    const items=document.querySelectorAll(

        ".section,.card,.about-card,.contact-card,.member-card"

    );

    const observer=new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold:0.15

        }

    );

    items.forEach(item=>{

        item.classList.add("hidden");

        observer.observe(item);

    });

}

/*==================================================
            TEAM PROFILE
==================================================*/

function initTeamCards(){

    const buttons=document.querySelectorAll(".profile-btn");

    buttons.forEach(button=>{

        button.addEventListener("click",e=>{

            e.stopPropagation();

            const card=button.closest(".member-card");

            card.classList.toggle("active");

            if(card.classList.contains("active")){

                button.innerHTML=

                '<i class="fas fa-eye-slash"></i> Hide Profile';

            }

            else{

                button.innerHTML=

                '<i class="fas fa-user"></i> View Profile';

            }

        });

    });

}

initTeamCards();

/*==================================================
            HERO PARALLAX
==================================================*/

document.addEventListener(

    "mousemove",

    e=>{

        const hero=document.querySelector(".hero-box");

        if(!hero) return;

        const x=

        (window.innerWidth/2-e.clientX)/60;

        const y=

        (window.innerHeight/2-e.clientY)/60;

        hero.style.transform=

        `translate(${x}px,${y}px)`;

    }

);

/*==================================================
            BUTTON ANIMATION
==================================================*/

document.querySelectorAll(

".primary,.secondary,.student-btn,.admin-btn"

).forEach(button=>{

    button.addEventListener(

        "mouseenter",

        ()=>{

            button.style.transform=

            "translateY(-4px) scale(1.03)";

        }

    );

    button.addEventListener(

        "mouseleave",

        ()=>{

            button.style.transform=

            "translateY(0) scale(1)";

        }

    );

});

/*==================================================
            LOGO GLOW
==================================================*/

const logo=document.querySelector(".logo");

if(logo){

    setInterval(()=>{

        logo.classList.toggle("logo-glow");

    },1800);

}
/*==================================================
        SCRIPT.JS - PART 3
==================================================*/

/*==================================================
            MOUSE GLOW
==================================================*/

function initMouseGlow(){

    const glow=document.createElement("div");

    glow.className="mouse-glow";

    document.body.appendChild(glow);

    document.addEventListener("mousemove",e=>{

        glow.style.left=(e.clientX-220)+"px";

        glow.style.top=(e.clientY-220)+"px";

    });

}

initMouseGlow();

/*==================================================
            RIPPLE EFFECT
==================================================*/

function initRipple(){

    document.addEventListener("click",e=>{

        const ripple=document.createElement("span");

        ripple.className="ripple";

        ripple.style.left=e.clientX+"px";

        ripple.style.top=e.clientY+"px";

        document.body.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },700);

    });

}

initRipple();

/*==================================================
            MOBILE OPTIMIZATION
==================================================*/

function initMobile(){

    if(window.innerWidth<=768){

        document.body.classList.add("mobile-device");

    }else{

        document.body.classList.remove("mobile-device");

    }

}

initMobile();

window.addEventListener(

    "resize",

    initMobile

);

/*==================================================
            RESIZE
==================================================*/

let resizeTimer;

window.addEventListener("resize",()=>{

    clearTimeout(resizeTimer);

    resizeTimer=setTimeout(()=>{

        initParticles();

    },300);

});

/*==================================================
            PAUSE ANIMATIONS
==================================================*/

document.addEventListener(

    "visibilitychange",

    ()=>{

        if(document.hidden){

            document.body.classList.add("paused");

        }else{

            document.body.classList.remove("paused");

        }

    }

);

/*==================================================
            DISABLE IMAGE DRAG
==================================================*/

document.querySelectorAll("img").forEach(img=>{

    img.draggable=false;

});

/*==================================================
            CONSOLE
==================================================*/

console.clear();

console.log(

"%c🌿 LCC BAIS WELLNESS PORTAL",

"color:#8CFF96;font-size:28px;font-weight:bold;"

);

console.log(

"%cWeb-Based Mental Health Support System",

"color:white;font-size:15px;"

);

console.log(

"%cDeveloped by Capstone Team",

"color:#8CFF96;font-size:15px;"

);

console.log(

"%cLead Developer: Nico Jorolan",

"color:#8CFF96;font-size:14px;"

);

console.log(

"%cSystem Ready ✔",

"color:#8CFF96;font-size:13px;"

);

/*==================================================
            WEBSITE READY
==================================================*/

window.addEventListener("load",()=>{

    console.log(

        "Homepage Loaded Successfully."

    );

});

/* =========================
   STUDENT PORTAL TRANSITION
========================= */

const studentPortal = document.getElementById("studentPortal");

if (studentPortal) {

    studentPortal.addEventListener("click", function (e) {

        e.preventDefault();

        const loader = document.getElementById("loader");

        if (loader) {

            loader.style.display = "flex";
            loader.style.opacity = "1";

            const title = loader.querySelector("p");
            if (title) {
                title.textContent = "Loading Student Portal...";
            }

             setTimeout(() => {
    window.location.href = "student-login.html";
}, 3000);

        } else {

            window.location.href = "student-login.html";

        }

    });

}