 
 // Explore Lab Button Animation index.html
const exploreBtn = document.querySelector("#explore-btn");
const exploreArrow = document.querySelector(".explore-arrow");

exploreBtn.addEventListener("click", function (event) {

  event.preventDefault();
  const destination = this.href;
  const tl = gsap.timeline({
    onComplete: () => {
      window.location.href = destination;
    }
  });

  // Button press
  tl.to(exploreBtn, {
    scale: 0.94,
    duration: 0.15,
    ease: "power2.out"
  })

  // moves the arrow forward
  .to(exploreArrow, {
    x: 8,
    y: -8,
    duration: 0.2,
    ease: "power2.out"
  }, "<")


  .to(".hero-wrap", {
    opacity: 0,
    y: -20,
    duration: 0.4,
    ease: "power2.inOut"
  });
});
 

// ABOUT PAGE TRANSITION
const aboutLink = document.querySelector(".about-link");

if (aboutLink) {
    aboutLink.addEventListener("click", function(event) {
        event.preventDefault();

        const destination = this.href;

        const tl = gsap.timeline({
            onComplete: () => {
                window.location.href = destination;
            }
        });

        tl.to("main", {
            opacity: 0,
            y: -20,
            duration: 0.4,
            ease: "power2.inOut"
        });
    });
}



 
 
 // Make stickers draggable on index.html 
gsap.registerPlugin(Draggable);

const stickers = document.querySelectorAll(".sticker");

stickers.forEach((sticker) => {

  Draggable.create(sticker, {
    type: "x,y",

    onPress: function () {

      sticker.style.zIndex = 20;

      gsap.to(sticker, {
        scale: 1.12,
        rotation: "+=5",
        duration: 0.2,
        ease: "power2.out"
      });

    },

    onRelease: function () {
      gsap.to(sticker, {
        scale: 1,
        duration: 0.3,
        ease: "back.out(1.7)"
      });

    }

  });

});