
/* =================================
   NOIR® — DIGITAL CREATIVE STUDIO 5.2
================================= */


/* CONTACT EMAIL */
const CONTACT_EMAIL = "hey.noirstudio@gmail.com";


/* PAGE LOADER */
const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 600);
  }
});


/* MOBILE NAVIGATION */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.textContent = "☰";
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}


/* SCROLL PROGRESS */
const progress = document.getElementById("scrollProgress");

function updateProgress() {
  if (!progress) return;

  const total =
    document.documentElement.scrollHeight - window.innerHeight;

  const percent = total > 0
    ? (window.scrollY / total) * 100
    : 0;

  progress.style.width = percent + "%";
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

updateProgress();


/* SCROLL REVEAL */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


/* SERVICES ACCORDION */
const serviceButtons = document.querySelectorAll(".service");

serviceButtons.forEach(button => {
  button.addEventListener("click", () => {

    const id = button.dataset.service;
    const detail = document.getElementById("detail-" + id);

    if (!detail) return;

    const wasOpen = detail.classList.contains("open");

    document.querySelectorAll(".service-detail").forEach(item => {
      item.classList.remove("open");
    });

    serviceButtons.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-expanded", "false");

      const icon = item.querySelector(".service-icon");
      if (icon) icon.textContent = "+";
    });

    if (!wasOpen) {
      detail.classList.add("open");
      button.classList.add("active");
      button.setAttribute("aria-expanded", "true");

      const icon = button.querySelector(".service-icon");
      if (icon) icon.textContent = "×";
    }

  });
});


/* PROJECT DATA */
const projects = {
  forme: {
    category: "01 / E-COMMERCE",
    title: "FORME®",
    description:
      "A conceptual digital storefront focused on modern product presentation, minimal layouts and a clean shopping experience.",
    tags: ["E-commerce", "Web Design", "UI/UX"]
  },

  mono: {
    category: "02 / CREATIVE STUDIO",
    title: "MONO STUDIO",
    description:
      "A conceptual creative studio website exploring bold typography, visual storytelling and a distinctive digital identity.",
    tags: ["Creative Studio", "Brand Identity", "Web Design"]
  },

  atelier: {
    category: "03 / ARCHITECTURE",
    title: "ATELIER",
    description:
      "An architectural concept website built around space, form, minimal composition and editorial presentation.",
    tags: ["Architecture", "Editorial", "Web Design"]
  }
};


/* PROJECT MODAL */
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");

let lastFocusedElement = null;


function openProject(id) {
  const project = projects[id];

  if (!project || !modal) return;

  lastFocusedElement = document.activeElement;

  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;

  modalTags.replaceChildren();

  project.tags.forEach(tag => {
    const element = document.createElement("span");
    element.textContent = tag;
    modalTags.appendChild(element);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (modalClose) modalClose.focus();
}


function closeProject() {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}


/* PROJECT BUTTONS */
document.querySelectorAll("[data-project]").forEach(button => {
  button.addEventListener("click", () => {
    openProject(button.dataset.project);
  });
});


/* MODAL CLOSE */
if (modalClose) {
  modalClose.addEventListener("click", closeProject);
}

if (modal) {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeProject();
    }
  });
}

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    modal &&
    modal.classList.contains("open")
  ) {
    closeProject();
  }
});


/* CONTACT FORM */
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name =
      document.getElementById("name")?.value.trim();

    const email =
      document.getElementById("email")?.value.trim();

    const message =
      document.getElementById("message")?.value.trim();

    const market =
      document.getElementById("market")?.value || "Not specified";

    if (!name || !email || !message) {
      if (formNote) {
        formNote.textContent =
          "Please complete all required fields.";
      }
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      if (formNote) {
        formNote.textContent =
          "Please enter a valid email address.";
      }
      return;
    }

    const subject = encodeURIComponent(
      "New Project Inquiry — NOIR Studio"
    );

    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Market: ${market}\n\n` +
      `Message:\n${message}`
    );

    if (formNote) {
      formNote.textContent =
        "Opening your email app...";
    }

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
}


/* DESKTOP CUSTOM CURSOR */
const cursor = document.getElementById("customCursor");

if (
  cursor &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  document.addEventListener("mousemove", event => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
  });

  document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });

    element.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });
  });
}


/* FOOTER YEAR */
const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* INITIALIZED */
console.log("NOIR® Studio 5.2 — Initialized.");
