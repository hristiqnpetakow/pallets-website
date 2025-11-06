// Mobile menu
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  toggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});

// Contact form
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    let hasError = false;

    if (name.value.trim() === "") {
      document.getElementById("nameError").classList.remove("hidden");
      name.classList.add("border-red-500");
      hasError = true;
    } else {
      document.getElementById("nameError").classList.add("hidden");
      name.classList.remove("border-red-500");
    }

    if (email.value.trim() === "") {
      document.getElementById("emailError").classList.remove("hidden");
      email.classList.add("border-red-500");
      hasError = true;
    } else {
      document.getElementById("emailError").classList.add("hidden");
      email.classList.remove("border-red-500");
    }

    if (message.value.trim() === "") {
      document.getElementById("messageError").classList.remove("hidden");
      message.classList.add("border-red-500");
      hasError = true;
    } else {
      document.getElementById("messageError").classList.add("hidden");
      message.classList.remove("border-red-500");
    }

    if (!hasError) {
      document.getElementById("successMessage").classList.remove("hidden");
      form.reset();

      setTimeout(() => {
        document.getElementById("successMessage").classList.add("hidden");
      }, 5000);
    }
  });
});
