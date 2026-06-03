// CARD ANIMATION

const cards = document.querySelectorAll(".drink-card");

window.addEventListener("scroll",()=>{

    cards.forEach(card=>{

        const top = window.scrollY;
        const offset = card.offsetTop - 700;

        if(top > offset){

            card.style.opacity="1";
            card.style.transform="translateY(0px)";

        }

    });

});

cards.forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(70px)";
    card.style.transition="0.8s";

});