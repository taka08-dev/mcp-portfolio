const items = document.querySelectorAll('.accordion__item');

items.forEach(item => {
  const header = item.querySelector('.accordion__header');
  const content = item.querySelector('.accordion__content');

  let swiperMain;
  let swiperThumbs;

  header.addEventListener('click', () => {

    // 他閉じる
    items.forEach(i => {
      if (i !== item) {
        i.classList.remove('is-open');
        i.querySelector('.accordion__content').style.height = 0;
      }
    });

    if (item.classList.contains('is-open')) {
      item.classList.remove('is-open');
      content.style.height = 0;
    } else {
      item.classList.add('is-open');
      content.style.height = content.scrollHeight + 'px';

      // 🔥 ここだけで初期化
      if (!swiperMain) {

        const main = item.querySelector('.swiper-main');
        const thumbs = item.querySelector('.swiper-thumbs');

        if (!main || !thumbs) return;

        swiperThumbs = new Swiper(thumbs, {
          slidesPerView: 3,
          spaceBetween: 10,
          watchSlidesProgress: true, // ← これ重要

          freeMode: true,
          slideToClickedSlide: true,
          loop:true,

          breakpoints: {
            768: {
              slidesPerView: 3.5
            }
          }
        });

        swiperMain = new Swiper(main, {
          thumbs: {
            swiper: swiperThumbs && !swiperThumbs.destroyed ? swiperThumbs : null,
          },
        });
      }
    }

  });
});