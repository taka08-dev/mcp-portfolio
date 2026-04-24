
const swipers = document.querySelectorAll('.portfolio__swiper');

swipers.forEach(el => {
  new Swiper(el, {
    loop: true,
    effect: 'coverflow',
    slidesPerView: 3,
  
    preventClicks: false,
    preventClicksPropagation: false,
  
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: true,
    },

    breakpoints:{
      1000:{
        slidesPerView:3.5,
      },
    },
  });
});

const canvas = document.querySelector(`.js-canvas`);
const canvasOpen = document.querySelector(`.js-canvas-open`);
const canvasClose = document.querySelector(`.js-canvas-close`)

canvasOpen.addEventListener(`click`,()=>{
  canvas.classList.add(`is-active`);
});

canvasClose.addEventListener(`click`,()=>{
  canvas.classList.remove(`is-active`);
});


const degital = document.querySelector(`.js-degital`);
const degitalOpen = document.querySelector(`.js-degital-open`);
const degitalClose = document.querySelector(`.js-degital-close`)

degitalOpen.addEventListener(`click`,()=>{
  degital.classList.add(`is-active`);
});

degitalClose.addEventListener(`click`,()=>{
  degital.classList.remove(`is-active`);
});