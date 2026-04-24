const btn = document.querySelector(".header-menu__hum");
const container = document.querySelector(".header-menu__bg");
const links = container.querySelectorAll(`a`);

btn.addEventListener("click",function(){
    btn.classList.toggle("active");
    container.classList.toggle("active");
});

links.forEach(link => {
  link.addEventListener(`click`,() => {
    container.classList.remove(`active`);
  });
});

!(function () {
    const viewport = document.querySelector('meta[name="viewport"]');
    function switchViewport() {
      const value =
        window.outerWidth > 360
          ? 'width=device-width,initial-scale=1'
          : 'width=360';
      if (viewport.getAttribute('content') !== value) {
        viewport.setAttribute('content', value);
      }
    }
    addEventListener('resize', switchViewport, false);
    switchViewport();
  })();

  const targets = document.querySelectorAll(".js-scroll");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      } else {
        entry.target.classList.remove("show");
      }
    });
  });
  
  targets.forEach((target) => {
    observer.observe(target);
  });

  window.onload = function(){
    setTimeout(() => {
      const loader = document.querySelector(".loader__wrap");
      loader.classList.add("loaded")
      const wrapper = document.querySelector(".container");
      wrapper.style.display = "block";
    },1300);
  };