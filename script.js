// ============================================
// YASHI TIWARI — PORTFOLIO SCRIPT
// ============================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Header scroll state + scroll progress bar ---------- */
  const header = document.getElementById("header");
  const scrollProgress = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTop");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 10);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + "%";

    scrollTopBtn.classList.toggle("visible", scrollY > 500);
  });

  /* ---------- Scroll-to-top button ---------- */
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Hamburger menu (mobile nav) ---------- */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // close mobile nav after a link is tapped
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Smooth scrolling navigation ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 76; // header height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* ---------- Hire Me button (optional — only wires up if present) ---------- */
  const hireMeBtn = document.getElementById("hireMeBtn");
  if (hireMeBtn) {
    hireMeBtn.addEventListener("click", () => {
      alert("Thanks for the interest! 🎀 Reach out at yashitiwari2006@gmail.com and let's talk.");
    });
  }

  /* ---------- Show / hide "More about me" ---------- */
  const toggleAboutBtn = document.getElementById("toggleAbout");
  const moreAbout = document.getElementById("moreAbout");
  const toggleAboutLabel = document.getElementById("toggleAboutLabel");

  toggleAboutBtn.addEventListener("click", () => {
    const isOpen = moreAbout.classList.toggle("open");
    toggleAboutBtn.classList.toggle("open", isOpen);
    toggleAboutLabel.textContent = isOpen ? "Show less" : "Read more about me";
  });

  /* ---------- Animate skill bars when in view ---------- */
  const skillFills = document.querySelectorAll(".skill-fill");
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ---------- Contact form validation ---------- */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  const fields = {
    name: {
      input: document.getElementById("name"),
      row: document.getElementById("name").closest(".form-row"),
      error: document.getElementById("nameError"),
      validate: (val) => val.trim().length >= 2 || "Please enter your name (2+ characters)."
    },
    email: {
      input: document.getElementById("email"),
      row: document.getElementById("email").closest(".form-row"),
      error: document.getElementById("emailError"),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) || "Please enter a valid email address."
    },
    message: {
      input: document.getElementById("message"),
      row: document.getElementById("message").closest(".form-row"),
      error: document.getElementById("messageError"),
      validate: (val) => val.trim().length >= 10 || "Message should be at least 10 characters."
    }
  };

  function validateField(field) {
    const result = field.validate(field.input.value);
    if (result === true) {
      field.row.classList.remove("invalid");
      field.error.textContent = "";
      return true;
    } else {
      field.row.classList.add("invalid");
      field.error.textContent = result;
      return false;
    }
  }

  Object.values(fields).forEach(field => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.row.classList.contains("invalid")) validateField(field);
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.classList.remove("show");

    let allValid = true;
    Object.values(fields).forEach(field => {
      if (!validateField(field)) allValid = false;
    });

    if (allValid) {
      formSuccess.classList.add("show");
      contactForm.reset();
      setTimeout(() => formSuccess.classList.remove("show"), 5000);
    }
  });

});