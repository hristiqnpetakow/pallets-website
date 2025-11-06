// Mobile menu
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  toggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});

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

// Counter
function animateStats() {
  const stats = document.querySelectorAll(".stat");
  stats.forEach((stat) => {
    const target = +stat.getAttribute("data-target");
    const numberElement = stat.querySelector("h3");
    let count = 0;
    const increment = target / 99;

    function update() {
      count += increment;
      if (count < target) {
        numberElement.innerText = Math.ceil(count);
        requestAnimationFrame(update);
      } else {
        numberElement.innerText = target + "+";
      }
    }

    update();
  });
}

let statsAnimated = false;
window.addEventListener("scroll", () => {
  const section = document.querySelector("section.py-24.bg-white");
  const sectionTop = section.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;

  if (sectionTop < windowHeight && !statsAnimated) {
    animateStats();
    statsAnimated = true;
  }
});
