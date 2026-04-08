// =============================================
// NISHAT ARSHI - PORTFOLIO WEBSITE
// JavaScript Functionality
// =============================================

// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 2200);
});

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById("cursor");
const cursorFollower = document.getElementById("cursorFollower");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX - 5 + "px";
  cursor.style.top = e.clientY - 5 + "px";
  cursorFollower.style.left = e.clientX - 17 + "px";
  cursorFollower.style.top = e.clientY - 17 + "px";
});

document
  .querySelectorAll("a, button, .project-card, .skill-tag, .filter-btn")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("hover");
      cursorFollower.classList.add("hover");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hover");
      cursorFollower.classList.remove("hover");
    });
  });

// ===== PARTICLES BACKGROUND =====
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
let animationId;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.5;
    this.speedY = (Math.random() - 0.5) * 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = window.innerWidth < 768 ? 30 : 60;
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 150) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(99, 102, 241, ${0.05 * (1 - distance / 150)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });
  connectParticles();
  animationId = requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ===== NAVBAR =====
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  // Navbar scroll effect
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Active nav link based on scroll position
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ===== MOBILE MENU =====
function toggleMenu() {
  const navLinksEl = document.getElementById("navLinks");
  const menuBtn = document.getElementById("menuBtn");
  navLinksEl.classList.toggle("active");
  menuBtn.classList.toggle("active");
  document.body.style.overflow = navLinksEl.classList.contains("active")
    ? "hidden"
    : "";
}

function closeMenu() {
  const navLinksEl = document.getElementById("navLinks");
  const menuBtn = document.getElementById("menuBtn");
  navLinksEl.classList.remove("active");
  menuBtn.classList.remove("active");
  document.body.style.overflow = "";
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ===== TYPING EFFECT =====
const roles = [
  "Web Developer",
  "Frontend Developer",
  "MERN Stack Developer",
  "WordPress Developer",
  "Shopify Developer",
  "UI/UX Enthusiast",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleElement = document.getElementById("heroRole");

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    roleElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    roleElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 40 : 80;

  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 2500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 500;
  }

  setTimeout(typeRole, typeSpeed);
}

typeRole();

// ===== REVEAL ON SCROLL =====
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }
);

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// ===== COUNTER ANIMATION =====
const statCards = document.querySelectorAll(".stat-card");

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const target = parseInt(card.getAttribute("data-count"));
        const numberEl = card.querySelector(".stat-number");
        const suffix = numberEl.textContent.includes("+") ? "+" : "";

        let count = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        const updateCounter = () => {
          count += increment;
          if (count < target) {
            numberEl.textContent = Math.floor(count) + suffix;
            requestAnimationFrame(updateCounter);
          } else {
            numberEl.textContent = target + suffix;
          }
        };

        updateCounter();
        counterObserver.unobserve(card);
      }
    });
  },
  { threshold: 0.5 }
);

statCards.forEach((card) => {
  counterObserver.observe(card);
});

// ===== SKILL BARS ANIMATION =====
const skillBarFills = document.querySelectorAll(".skill-bar-fill");

const skillBarObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.getAttribute("data-width");
        setTimeout(() => {
          fill.style.width = width + "%";
        }, 200);
        skillBarObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.5 }
);

skillBarFills.forEach((fill) => {
  skillBarObserver.observe(fill);
});

// ===== CGPA COUNTER =====
const cgpaNumber = document.querySelector(".cgpa-number");

if (cgpaNumber) {
  const cgpaObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = parseFloat(cgpaNumber.getAttribute("data-target"));
          let count = 0;
          const duration = 2000;
          const increment = target / (duration / 16);

          const updateCGPA = () => {
            count += increment;
            if (count < target) {
              cgpaNumber.textContent = count.toFixed(2);
              requestAnimationFrame(updateCGPA);
            } else {
              cgpaNumber.textContent = target.toFixed(2);
            }
          };

          updateCGPA();
          cgpaObserver.unobserve(cgpaNumber);
        }
      });
    },
    { threshold: 0.5 }
  );

  cgpaObserver.observe(cgpaNumber);
}

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Update active button
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    projectCards.forEach((card, index) => {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        card.style.display = "block";
        card.style.animation = "none";
        card.offsetHeight; // Trigger reflow
        card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const btn = this.querySelector(".btn-submit");
  const originalContent = btn.innerHTML;

  // Loading state
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
  btn.disabled = true;

  // Simulate sending
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Message Sent!</span>';
    btn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";

    // Reset after delay
    setTimeout(() => {
      btn.innerHTML = originalContent;
      btn.style.background = "";
      btn.disabled = false;
      this.reset();
    }, 3000);
  }, 1500);
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ===== PARALLAX EFFECT =====
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg && scrolled < window.innerHeight) {
    heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
});

// ===== TILT EFFECT FOR PROJECT CARDS =====
if (window.innerWidth > 768) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenu();
  }
});

// ===== PRELOAD OPTIMIZATION =====
document.addEventListener("DOMContentLoaded", () => {
  // Add staggered animation delay to skill categories
  document.querySelectorAll(".skill-category").forEach((cat, index) => {
    cat.style.transitionDelay = `${index * 0.1}s`;
  });

  // Add staggered animation delay to project cards
  document.querySelectorAll(".project-card").forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
  });
});

// ===== CONSOLE EASTER EGG =====
console.log(
  "%c👋 Hi there! Thanks for checking out my portfolio!",
  "color: #6366f1; font-size: 16px; font-weight: bold;"
);
console.log(
  "%c🚀 Built by Nishat Arshi | Web Developer",
  "color: #ec4899; font-size: 14px;"
);
console.log(
  "%c📧 Contact: nishatarshi@email.com",
  "color: #06b6d4; font-size: 12px;"
);