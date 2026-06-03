/* ═══════════════════════════════
   CINEMATIC SPLASH
═══════════════════════════════ */

window.addEventListener("load", () => {

  const splash = document.querySelector(".splash");
  const main   = document.querySelector(".main");

  setTimeout(() => {

    splash.classList.add("hide");

    if(main){
      main.classList.add("show");
    }
    
    document.body.classList.add("loaded");

  }, 3200);

});


/* ═══════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════ */

const cursor = document.querySelector(".cursor");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", (e) => {

  mouseX = e.clientX;
  mouseY = e.clientY;

});

function animateCursor(){

  currentX += (mouseX - currentX) * 0.12;
  currentY += (mouseY - currentY) * 0.12;

  cursor.style.transform =
  `translate(${currentX}px, ${currentY}px)`;

  requestAnimationFrame(animateCursor);

}

animateCursor();


/* ═══════════════════════════════
   PARALLAX EFFECT
═══════════════════════════════ */

const leftCoffee  = document.querySelector(".coffee-left");
const rightCoffee = document.querySelector(".coffee-right");

document.addEventListener("mousemove", (e) => {

  const x = (e.clientX / window.innerWidth - 0.5);
  const y = (e.clientY / window.innerHeight - 0.5);

  if(leftCoffee){

    leftCoffee.style.transform =
    `translate(${x * -40}px, ${y * -40}px)
     rotate(-8deg)`;

  }

  if(rightCoffee){

    rightCoffee.style.transform =
    `translate(${x * 40}px, ${y * 40}px)
     rotate(8deg)`;

  }

});


/* ═══════════════════════════════
   PREMIUM NAVBAR
═══════════════════════════════ */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 60){

    navbar.style.background =
    "rgba(5,5,5,0.72)";

    navbar.style.backdropFilter =
    "blur(18px)";

    navbar.style.borderBottom =
    "1px solid rgba(201,168,76,0.12)";

  }

  else{

    navbar.style.background =
    "rgba(0,0,0,0.18)";

    navbar.style.backdropFilter =
    "blur(0px)";

    navbar.style.borderBottom =
    "1px solid transparent";

  }

});


/* ═══════════════════════════════
   SCROLL REVEAL
═══════════════════════════════ */

const sections = document.querySelectorAll("section");

const revealSection = () => {

  const trigger =
  window.innerHeight * 0.85;

  sections.forEach(section => {

    const top =
    section.getBoundingClientRect().top;

    if(top < trigger){
      section.classList.add("active");
    }

  });

};

window.addEventListener("scroll", revealSection);