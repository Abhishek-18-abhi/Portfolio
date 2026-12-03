// Mobile navigation toggle
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const header = document.querySelector(".site-header");

if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Sticky header & active section link highlight
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

function updateScrollState() {
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 36);
  }

  let currentId = "home";
  const scrollPos = window.scrollY + 140;

  sections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop) {
      currentId = sec.id;
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

// Smooth typing effect
const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Data Analyst",
  "BCA Student"
];
const typingEl = document.querySelector(".typing");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
  if (!typingEl) return;

  const activeWord = roles[roleIndex];

  if (!isDeleting) {
    charIndex++;
    typingEl.textContent = activeWord.slice(0, charIndex);

    if (charIndex === activeWord.length) {
      isDeleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = activeWord.slice(0, charIndex);

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 320);
      return;
    }
  }

  setTimeout(typeRole, isDeleting ? 45 : 85);
}

typeRole();

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectGrid = document.querySelector(".project-grid");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (projectGrid) {
      projectGrid.classList.toggle("filtered", filter !== "all");
    }

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Scroll reveal observer (guarantees elements above or inside viewport reveal immediately)
const revealItems = document.querySelectorAll(".reveal");

function revealVisibleInViewport() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  revealItems.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= vh - 20) {
      el.classList.add("visible");
    }
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px -20px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealVisibleInViewport, { passive: true });
  window.addEventListener("hashchange", revealVisibleInViewport);
  revealVisibleInViewport();
} else {
  revealItems.forEach((el) => el.classList.add("visible"));
}
