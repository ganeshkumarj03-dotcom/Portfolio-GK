const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const setMenu = (open) => {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
};
menu.addEventListener("click", () =>
  setMenu(menu.getAttribute("aria-expanded") !== "true"),
);
navigation.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
const projects = [
  {
    title: "SafeSOS",
    category: "NLP / Mobile application",
    description: "AI-Based Women Safety Application",
    features: [
      "AI-powered mobile app sending SOS alerts with live location, audio and video.",
      "Voice distress detection using NLP techniques for hands-free emergency activation.",
      "Emergency alert system activated by a power button press.",
    ],
    tech: ["Python", "NLP", "Android"],
    repo: "https://github.com/ganeshkumarj03-dotcom/women-safety-main",
  },
  {
    title: "AI-Driven Freelancing Platform",
    category: "Machine learning / Web platform",
    description: "Intelligent Job Matching",
    features: [
      "Intelligent platform using machine learning for automated job–freelancer matching.",
      "Recommendation engine based on user skills and profile data.",
      "AI-based skill analysis for efficient project allocation.",
    ],
    tech: ["ML", "React.js", "Firebase"],
    repo: "https://github.com/ganeshkumarj03-dotcom/AI-Freelance-Assistance",
  },
  {
    title: "Q-SAGE AI",
    category: "Generative AI / Education",
    description: "Automated Question Paper and Question Bank Generator",
    features: [
      "Intelligent system generating exam questions from syllabus documents.",
      "Bloom’s Taxonomy Level and CO mapping for difficulty classification.",
      "Analytics module for duplication detection.",
    ],
    tech: ["LLM", "RAG", "Python"],
    repo: "https://github.com/ganeshkumarj03-dotcom/Q-SAGE-AI",
  },
  {
    title: "QR Photo Finder",
    category: "Computer vision / Photo retrieval",
    description: "Smart Event Photo Retrieval System",
    features: [
      "Scan a QR code and upload a selfie to retrieve matching photos.",
      "Intelligent face recognition to search through event galleries.",
      "Instant photo downloads for event attendees.",
    ],
    tech: ["Computer Vision", "AI", "Node.js"],
    repo: "https://github.com/ganeshkumarj03-dotcom/QR-PHOTO-FINDER",
  },
  {
    title: "Apollo-IO",
    category: "Agentic AI / Internship project",
    description: "AI-powered Lead Intelligence Platform · Zuntra Digital",
    features: [
      "Built FastAPI backend services and REST APIs with PostgreSQL integration.",
      "Implemented LangGraph-based AI workflows for company intelligence, lead qualification, lead scoring, and intelligent automation.",
      "Developed a Chrome extension for browser intelligence, secure data collection, and backend integration to support lead analysis and sales automation.",
    ],
    tech: [
      "FastAPI",
      "PostgreSQL",
      "LangGraph",
      "REST APIs",
      "Chrome Extension",
    ],
  },
];
const dialog = document.querySelector("#project-dialog");
const projectOrder = [4, 2, 0, 1, 3];
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let lastOpener, currentProject;
function animatePanel() {
  if (motionPreference.matches || !dialog.animate) return;
  dialog.getAnimations().forEach((animation) => animation.cancel());
  dialog.animate(
    [
      { opacity: 0.3, transform: "translateY(14px) scale(.985)" },
      { opacity: 1, transform: "translateY(0) scale(1)" },
    ],
    { duration: 300, easing: "cubic-bezier(.2,.7,.2,1)" },
  );
}
function openProject(index, opener) {
  const project = projects[index];
  if (!project) return;
  if (opener) lastOpener = opener;
  currentProject = index;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-description").textContent =
    project.description;
  document.querySelector("#dialog-features").replaceChildren(
    ...project.features.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
  document.querySelector("#dialog-tech").replaceChildren(
    ...project.tech.map((text) => {
      const chip = document.createElement("span");
      chip.textContent = text;
      return chip;
    }),
  );
  const repoLink = document.querySelector("#dialog-repo");
  repoLink.hidden = !project.repo;
  if (project.repo) repoLink.href = project.repo;
  else repoLink.removeAttribute("href");
  document.querySelector("#project-position").textContent =
    `${projectOrder.indexOf(index) + 1} / ${projectOrder.length}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("modal-open");
  animatePanel();
}
document
  .querySelectorAll(".project-visual")
  .forEach((button) =>
    button.addEventListener("click", () =>
      openProject(Number(button.closest(".project").dataset.project), button),
    ),
  );
document
  .querySelectorAll("[data-open]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      openProject(Number(button.dataset.open), button),
    ),
  );
function changeProject(direction) {
  const next =
    (projectOrder.indexOf(currentProject) + direction + projectOrder.length) %
    projectOrder.length;
  openProject(projectOrder[next]);
}
document
  .querySelector("#previous-project")
  .addEventListener("click", () => changeProject(-1));
document
  .querySelector("#next-project")
  .addEventListener("click", () => changeProject(1));
document
  .querySelector(".dialog-close")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    dialog.close();
});
dialog.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  lastOpener?.focus();
});
if ("IntersectionObserver" in window) {
  const sections = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting)
          navigation
            .querySelectorAll("a")
            .forEach((a) =>
              a.classList.toggle("active", a.hash === `#${entry.target.id}`),
            );
    },
    { rootMargin: "-15% 0px -55% 0px" },
  );
  document
    .querySelectorAll("main > section[id]")
    .forEach((section) => sections.observe(section));
}
// Progressive scroll reveals: content remains visible without JavaScript or in reduced-motion mode.
if ("IntersectionObserver" in window && !motionPreference.matches) {
  const revealTargets = document.querySelectorAll(
    ".section-heading, .project, .about-mark, .about-copy, .experience-card, .skill-row, .contact-heading, .contact-description, .contact-links",
  );
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08 },
  );
  revealTargets.forEach((target, index) => {
    target.classList.add("scroll-reveal");
    target.style.setProperty(
      "--reveal-delay",
      `${target.classList.contains("project") ? (index % 2) * 90 : 0}ms`,
    );
    revealObserver.observe(target);
  });
  motionPreference.addEventListener("change", () => {
    if (motionPreference.matches)
      revealTargets.forEach((target) => target.classList.add("is-visible"));
  });
}
// Animate arrival after in-page navigation, without blocking native links or history.
document.querySelectorAll('a[href^="#"]').forEach((link) =>
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target || motionPreference.matches || !target.animate) return;
    const heading = target.querySelector("h1, h2");
    if (heading)
      heading.animate(
        [
          { opacity: 0.4, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 650, easing: "ease-out" },
      );
  }),
);
// The content and CSS sculpture work independently of WebGL and this lazy module.
import("./scene.js")
  .then(({ initScene }) => initScene())
  .catch(() => {
    document.querySelector("#scene-instructions").textContent =
      "Connected intelligence / orbital study";
    document.querySelector("#scene").removeAttribute("tabindex");
  });

// Native HTML submission remains available if JavaScript is disabled.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const nameField = contactForm.elements.namedItem("name");
const messageField = contactForm.elements.namedItem("message");
let sending = false;

contactForm.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
  if (!sending) {
    formStatus.textContent = "";
    delete formStatus.dataset.state;
  }
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (sending) return;
  nameField.setCustomValidity(nameField.value.trim() ? "" : "Please enter your name.");
  messageField.setCustomValidity(
    messageField.value.trim().length < messageField.minLength
      ? "Please enter at least 10 characters, excluding spaces at either end."
      : "",
  );
  if (!contactForm.reportValidity()) return;
  sending = true;
  const button = contactForm.querySelector('button[type="submit"]');
  const originalLabel = button.innerHTML;
  button.disabled = true;
  button.textContent = "Sending…";
  contactForm.setAttribute("aria-busy", "true");
  formStatus.textContent = "Sending your message…";
  formStatus.dataset.state = "pending";
  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(contactForm)).toString(),
    });
    if (!response.ok) throw new Error("Submission rejected");
    contactForm.reset();
    formStatus.dataset.state = "success";
    formStatus.textContent = "Thank you! Your message was submitted. Please check your email for my reply.";
  } catch {
    formStatus.dataset.state = "error";
    formStatus.textContent =
      "We couldn’t confirm your submission. Your message is still here. Please try again, or email ganeshkumarj03@gmail.com.";
  } finally {
    sending = false;
    button.disabled = false;
    button.innerHTML = originalLabel;
    contactForm.removeAttribute("aria-busy");
  }
});
