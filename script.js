document.addEventListener("DOMContentLoaded", function () {
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);
  });

  AOS.init({
    duration: 800,
    once: true,
    easing: "ease-out",
    offset: 50,
  });

  new Typed(".typed", {
    strings: ["Full-Stack Developer", "Digital Innovator", "Problem Solver"],
    typeSpeed: 70,
    backSpeed: 50,
    loop: true,
    cursorChar: "|",
  });

  VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 10,
    speed: 400,
    glare: true,
    "max-glare": 0.3,
  });

  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${id}`) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { rootMargin: "-30% 0px -70% 0px" }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const button = e.target.querySelector('button[type="submit"]');
      const originalText = button.textContent;

      button.textContent = "Sending...";
      button.disabled = true;

      setTimeout(() => {
        button.textContent = "Message Sent!";
        button.classList.remove("btn-primary");
        button.classList.add("btn-success");

        setTimeout(() => {
          button.textContent = originalText;
          button.disabled = false;
          button.classList.remove("btn-success");
          button.classList.add("btn-primary");
          e.target.reset();
        }, 2500);
      }, 1500);
    });
  }
});
