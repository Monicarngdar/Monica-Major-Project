  /* Make stickers draggable on index.html */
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