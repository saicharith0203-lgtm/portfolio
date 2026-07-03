/*=========================================================
                PORTFOLIO V2
                By Sai Charith
=========================================================*/

/*=========================================================
                PRELOADER
=========================================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("loader-hide");

    }, 1800);

});

/*=========================================================
                AOS
=========================================================*/

AOS.init({

    duration: 1000,

    once: true,

    easing: "ease-in-out"

});

/*=========================================================
                TYPED JS
=========================================================*/

new Typed("#typing", {

    strings: [

        "Full Stack Developer",

        "Frontend Developer",

        "Java Programmer",

        "Cybersecurity Enthusiast"

    ],

    typeSpeed: 70,

    backSpeed: 40,

    backDelay: 1500,

    loop: true

});

/*=========================================================
                STICKY NAVBAR
=========================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    header.classList.toggle("sticky", window.scrollY > 80);

});

/*=========================================================
                MOBILE MENU
=========================================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

const overlay = document.createElement("div");
overlay.className = "nav-overlay";

document.body.appendChild(overlay);

menuBtn.addEventListener("click", () => {

    menuBtn.classList.toggle("active");

    navLinks.classList.toggle("active");

    overlay.classList.toggle("show");

});

overlay.addEventListener("click", () => {

    menuBtn.classList.remove("active");

    navLinks.classList.remove("active");

    overlay.classList.remove("show");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        menuBtn.classList.remove("active");

        navLinks.classList.remove("active");

        overlay.classList.remove("show");

    });

});

/*=========================================================
                ACTIVE NAVIGATION
=========================================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================================================
                DARK / LIGHT MODE
=========================================================*/

const themeBtn = document.querySelector(".theme-toggle");

if (themeBtn) {

    const icon = themeBtn.querySelector("i");

    if (localStorage.getItem("theme") === "light") {

        document.body.classList.add("light");

        icon.classList.replace("fa-moon", "fa-sun");

    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {

            icon.classList.replace("fa-moon", "fa-sun");

            localStorage.setItem("theme", "light");

        } else {

            icon.classList.replace("fa-sun", "fa-moon");

            localStorage.setItem("theme", "dark");

        }

    });

}

/*=========================================================
                SMOOTH SCROLL
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

       const href=this.getAttribute("href");

if(href==="#") return;

const target=document.querySelector(href);
        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

console.log(
"%cPortfolio V2 🚀",
"color:#3B82F6;font-size:20px;font-weight:bold;"
);
/*=========================================================
                CUSTOM CURSOR
=========================================================*/

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (cursorDot && cursorOutline && window.innerWidth > 768) {

    window.addEventListener("mousemove", (e) => {

        cursorDot.style.left = e.clientX + "px";
        cursorDot.style.top = e.clientY + "px";

        cursorOutline.animate({
            left: e.clientX + "px",
            top: e.clientY + "px"
        }, {
            duration: 120,
            fill: "forwards"
        });

    });

    const hoverItems = document.querySelectorAll(
        "a,button,.btn,.project-card,.skill-box,.tech-card,.contact-card,.certificate-card,.achievement-card"
    );

    hoverItems.forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursorOutline.classList.add("cursor-hover");

        });

        item.addEventListener("mouseleave", () => {

            cursorOutline.classList.remove("cursor-hover");

        });

    });

}

/*=========================================================
                MOUSE TRAIL
=========================================================*/

if (window.innerWidth > 768) {

    let lastTrail = 0;

    document.addEventListener("mousemove", (e) => {

        const now = Date.now();

        if (now - lastTrail < 20) return;

        lastTrail = now;

        const trail = document.createElement("div");

        trail.className = "trail";

        trail.style.left = e.clientX + "px";

        trail.style.top = e.clientY + "px";

        trail.style.width = Math.random() * 10 + 6 + "px";

        trail.style.height = trail.style.width;

        trail.style.opacity = Math.random();

        document.body.appendChild(trail);

        setTimeout(() => {

            trail.remove();

        }, 700);

    });

}

/*=========================================================
                SCROLL PROGRESS BAR
=========================================================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});

/*=========================================================
                SCROLL TO TOP
=========================================================*/

const scrollBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollBtn.classList.add("show");

    } else {

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=========================================================
                COUNTER ANIMATION
=========================================================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.dataset.target;

            let current = 0;

            const increment = target / 120;

            const updateCounter = () => {

                current += increment;

                if (current < target) {

                    counter.textContent = Math.floor(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/*=========================================================
                SKILL BAR ANIMATION
=========================================================*/

const progressBars = document.querySelectorAll(".progress-bar");

const progressObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const bar = entry.target;

            const width = bar.style.width;

            bar.style.width = "0";

            setTimeout(() => {

                bar.style.width = width;

            }, 200);

            progressObserver.unobserve(bar);

        }

    });

}, {

    threshold: 0.5

});

progressBars.forEach(bar => {

    progressObserver.observe(bar);

});
/*=========================================================
                PARTICLES.JS
=========================================================*/

if (document.getElementById("particles-js")) {

    particlesJS("particles-js", {

        particles: {

            number: {
                value: 55,
                density: {
                    enable: true,
                    value_area: 900
                }
            },

            color: {
                value: "#3B82F6"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.35
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 160,
                color: "#3B82F6",
                opacity: 0.25,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                out_mode: "out"
            }

        },

        interactivity: {

            detect_on: "canvas",

            events: {

                onhover: {

                    enable: true,

                    mode: "grab"

                },

                onclick: {

                    enable: true,

                    mode: "push"

                }

            }

        },

        retina_detect: true

    });

}

/*=========================================================
                VANILLA TILT
=========================================================*/

VanillaTilt.init(

document.querySelectorAll(

".project-card,.tech-card,.certificate-card,.achievement-card,.stat-card"

),

{

max:12,

speed:400,

glare:true,

"max-glare":0.2,

scale:1.03

}

);

/*=========================================================
                HERO PARALLAX
=========================================================*/

const heroImage=document.querySelector(".hero-image");

if(heroImage){

window.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/45;

const y=(window.innerHeight/2-e.clientY)/45;

heroImage.style.transform=

`translate(${x}px,${y}px)`;

});

}

/*=========================================================
                SOUND TOGGLE
=========================================================*/

const soundBtn=document.querySelector(".sound-toggle");

const hoverSound=document.getElementById("hoverSound");

let soundEnabled=false;

if(soundBtn){

soundBtn.addEventListener("click",()=>{

soundEnabled=!soundEnabled;

soundBtn.innerHTML=soundEnabled

?'<i class="fas fa-volume-up"></i>'

:'<i class="fas fa-volume-mute"></i>';

});

}

document.querySelectorAll(

".btn,.project-card,.tech-card,.certificate-card"

).forEach(item=>{

item.addEventListener("mouseenter",()=>{

if(soundEnabled && hoverSound){

hoverSound.currentTime=0;

hoverSound.play().catch(()=>{});

}

});

});

/*=========================================================
                PROJECT FILTER
=========================================================*/

const filterButtons=document.querySelectorAll(".project-filter button");

const projectCards=document.querySelectorAll(".project-card");

filterButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

filterButtons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

/* Placeholder filtering.
Replace with data-category filtering later if desired. */

projectCards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(30px)";

setTimeout(()=>{

card.style.opacity="1";

card.style.transform="translateY(0)";

},250);

});

});

});

/*=========================================================
                REVEAL EFFECT
=========================================================*/

const revealItems=document.querySelectorAll(

".project-card,.tech-card,.certificate-card,.achievement-card"

);

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{

threshold:.2

});

revealItems.forEach(item=>{

revealObserver.observe(item);

});

/*=========================================================
                PERFORMANCE
=========================================================*/

window.addEventListener("pageshow",()=>{

document.body.classList.add("loaded");

});

/*=========================================================
                DISABLE RIGHT CLICK
                (Optional)
=========================================================*/

// document.addEventListener("contextmenu",(e)=>{

//     e.preventDefault();

// });

/*=========================================================
                CONSOLE MESSAGE
=========================================================*/

console.log(

"%cPortfolio V2 by Sai Charith 🚀",

"color:#3B82F6;font-size:22px;font-weight:bold;"

);

console.log(

"%cDesigned with HTML • CSS • JavaScript",

"color:#8B5CF6;font-size:14px;"

);