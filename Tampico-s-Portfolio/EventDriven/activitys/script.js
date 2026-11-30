const projects = [
  {
    title: "Activity 1",
    description: "My EventDriven Activity 1.",
    icon: "✧",
    tags: ["HTML"],
    liveUrl: "./Activity1.html",
  },
  {
    title: "Activity 2",
    description: "My EventDriven Activity 2.",
    icon: "✧",
    tags: ["HTML"],
    liveUrl: "./activity2.html",
  },
  {
    title: "Activity 3",
    description: "My EventDriven Activity 3.",
    icon: "✧",
    tags: ["HTML", "CSS"],
    liveUrl: "./activity3.html",
  },
  {
    title: "Activity 5",
    description: "My EventDriven Activity 5.",
    icon: "✧",
    tags: ["HTML", "JavaScript"],
    liveUrl: "./activity5.html",
  },
  {
    title: "Activity 6",
    description: "My EventDriven Activity 6.",
    icon: "✧",
    tags: ["HTML", "JavaScript"],
    liveUrl: "./activity6.html",
  },
  {
    title: "Activity 7",
    description: "My EventDriven Activity 7.",
    icon: "✧",
    tags: ["HTML", "JavaScript"],
    liveUrl: "./activity7.html",
  },
  {
    title: "Activity 8",
    description: "My EventDriven Activity 8.",
    icon: "✧",
    tags: ["HTML", "JavaScript", "CSS"],
    liveUrl: "./activity8.html",
  },
  {
    title: "Activity 9",
    description: "My EventDriven Activity 9.",
    icon: "✧",
    tags: ["HTML", "JavaScript", "CSS"],
    liveUrl: "./Activity9/activity9.html",
  },

  {
    title: "Activity 10",
    description: "My EventDriven Activity 10.",
    icon: "✧",
    tags: ["HTML", "JavaScript", "CSS"],
    liveUrl: "./Activity10/activity10.html",
  },

  {
    title: "Activity 11",
    description: "My EventDriven Activity 11.",
    icon: "✧",
    tags: ["HTML", "JavaScript", "CSS"],
    liveUrl: "./Activity11/activity11.html",
  },

  {
    title: "Activity 12",
    description: "My EventDriven Activity 12.",
    icon: "✧",
    tags: ["HTML", "JavaScript", "CSS"],
    liveUrl: "./Activity12/activity12.html",
  },
  {
    title: "Cosplay rental shop",
    description: "My EventDriven Activity 12.",
    icon: "✧",
    tags: ["HTML", "JavaScript", "CSS"],
    liveUrl: "./Cosplay/activity4.html",
  },
];

/* =========================================
   CREATE ACTIVITY CARDS
========================================= */

const projectGrid = document.getElementById("projectGrid");

function safe(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function createProjectCards() {
  if (!projectGrid) return;

  projectGrid.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("div");

    card.className = "project-card";

    const tags = project.tags
      .map((tag) => `<span>${safe(tag)}</span>`)
      .join("");

    card.innerHTML = `
      <div class="project-art">
        ${safe(project.icon)}
      </div>

      <div class="project-body">

        <h3>${safe(project.title)}</h3>

        <p>${safe(project.description)}</p>

        <div class="project-tags">
          ${tags}
        </div>

        <div class="project-actions">
          <a
            href="${safe(project.liveUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Activity ↗
          </a>
        </div>

      </div>
    `;

    projectGrid.appendChild(card);
  });
}

/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* =========================================
   RUN PORTFOLIO
========================================= */

createProjectCards();
