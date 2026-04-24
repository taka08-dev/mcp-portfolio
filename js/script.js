// "use strict"

// {
//     const btn = document.querySelector(".header-menu__hum");
//     const container = document.querySelector(".header-menu__bg");
//     const links = container.querySelectorAll(`a`);

//     btn.addEventListener("click",function(){
//         btn.classList.toggle("active");
//         container.classList.toggle("active");
//     });

//     links.forEach(link => {
//       link.addEventListener(`click`,() => {
//         container.classList.remove(`active`);
//       });
//     });

//     !(function () {
//       const viewport = document.querySelector('meta[name="viewport"]');
//       function switchViewport() {
//         const value =
//           window.outerWidth > 360
//             ? 'width=device-width,initial-scale=1'
//             : 'width=360';
//         if (viewport.getAttribute('content') !== value) {
//           viewport.setAttribute('content', value);
//         }
//       }
//       addEventListener('resize', switchViewport, false);
//       switchViewport();
//     })();
  
//     const targets = document.querySelectorAll(".js-scroll");
  
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("show");
//         } else {
//           entry.target.classList.remove("show");
//         }
//       });
//     });
    
//     targets.forEach((target) => {
//       observer.observe(target);
//     });
  


//     // const images = ["img/canvas01.jpeg","img/canvas02.jpeg","img/canvas03.jpeg","img/canvas04.jpeg","img/canvas05.jpeg","img/canvas06.jpeg"]
//     // const slideImg = document.getElementById("slide_img");
//     // const prev = document.getElementById("prev");
//     // const page = document.getElementById("page");
//     // const next = document.getElementById("next");

//     // let current = 0;

//     // next.addEventListener("click" ,function(){
//     //   if(current + 1 < images.length){
//     //     current++;
//     //     slideImg.src = images[current];
//     //     page.textContent = `${current + 1}/${images.length}`;
//     //   }
//     // });
//     // prev.addEventListener("click" ,function(){
//     //   if(current + 1 > 0){
//     //     current--;
//     //     slideImg.src = images[current];
//     //     page.textContent = `${current + 1}/${images.length}`;
//     //   }
//     // });
//     swipers.forEach(el => {
//       new Swiper(el, {
//         loop: true,
//         effect: 'coverflow',
//         slidesPerView: 3,
    
//         coverflowEffect: {
//           rotate: 50,
//           stretch: 0,
//           depth: 100,
//           modifier: 1,
//           slideShadows: true,
//         },
    
//         breakpoints: {
//           768: {
//             slidesPerView: 4,
//             spaceBetween: 20,
//           },
//           900: {
//             slidesPerView: 5,
//           },
//         },
//       });
//     });
// }


