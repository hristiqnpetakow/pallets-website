
// Mobile menu
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  toggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});

// Swiper 
window.onload = function () {
        const swiperTop = new Swiper(".swiperTop", {
          slidesPerView: 3,
          spaceBetween: 1,
          loop: true,
          freeMode: true,
          speed: 11000,
          autoplay: {
            delay: 0,
            disableOnInteraction: false, // не спира при клик
            pauseOnMouseEnter: false, // не спира при hover
          },
          allowTouchMove: false,
          simulateTouch: false,
        });

        const swiperBottom = new Swiper(".swiperBottom", {
          slidesPerView: 3,
          spaceBetween: 1,
          loop: true,
          freeMode: true,
          speed: 13000,
          autoplay: {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
            reverseDirection: true,
          },
        });

        setInterval(() => {
          swiperTop.autoplay.stop();
          swiperBottom.autoplay.stop();

          swiperTop.params.autoplay.reverseDirection =
            !swiperTop.params.autoplay.reverseDirection;
          swiperBottom.params.autoplay.reverseDirection =
            !swiperBottom.params.autoplay.reverseDirection;

          swiperTop.autoplay.start();
          swiperBottom.autoplay.start();
        }, 7000);
      };

// Faq
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".faq-toggle");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const content = this.nextElementSibling;
      const icon = this.querySelector("span");

      if (content.classList.contains("hidden")) {
        content.classList.remove("hidden");
        icon.textContent = "-";
      } else {
        content.classList.add("hidden");
        icon.textContent = "+";
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const target = document.querySelectorAll(".line");

  target.forEach((trg) => {
    trg.addEventListener("click", function () {
      if (this.classList.contains("border-b")) {
        this.classList.remove("border-b");
      } else {
        this.classList.add("border-b");
      }
    });
  });
});


