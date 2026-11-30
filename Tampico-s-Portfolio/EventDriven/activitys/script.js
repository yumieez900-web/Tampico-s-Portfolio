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


const map = L.map("map").setView([8.368, 124.864], 13);


L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);


const locations = [
  {
    id: 1,
    name: "Manolo Fortich Hostpital",
    description: "Public hospital in Manolo Fortich, Bukidnon.",
    lat: 8.3848386,
    lng: 124.8390360,
    color: "#ef4444",
  },
  {
    id: 2,
    name: "Tankulan Barangay Hall",
    description: "Barangay hall in Tankulan, Manolo Fortich.",
    lat: 8.3693817,
    lng: 124.8691719,
    color: "#38bdf8",
  },
  {
    id: 3,
    name: "Manolo Fortich National High School",
    description: "Local educational institution.",
    lat: 8.3684492,
    lng: 124.8633645,
    color: "#22c55e",
  },
  {
    id: 4,
    name: "Manolo Fortich Central Elementary School",
    description: "Local educational institution.",
    lat: 8.3681428,
    lng: 124.8643563,
    color: "#07421d",
  },
  {
    id: 5,
    name: "Northern Bukidnon State College",
    description: "Local educational institution.",
    lat: 8.3600384,
    lng: 124.8680995,
    color: "#1158db",
  }
];


const markersLayer = L.layerGroup().addTo(map);
let markerRefs = {};

// Helper function to create colored circle icons
function createPinIcon(color) {
  return L.divIcon({
    className: "",
    html: `<div class="custom-pin" style="background-color: ${color};"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}


function renderLocations(filteredList) {
  markersLayer.clearLayers();
  markerRefs = {};

  const select = document.getElementById("locationSelect");
  select.innerHTML = '<option value="">-- Choose a location --</option>';

  filteredList.forEach((loc) => {
    
    const marker = L.marker([loc.lat, loc.lng], {
      icon: createPinIcon(loc.color),
    }).bindPopup(`<strong>${loc.name}</strong><br>${loc.description}`);

    marker.addTo(markersLayer);
    markerRefs[loc.id] = marker;

    
    const option = document.createElement("option");
    option.value = loc.id;
    option.textContent = loc.name;
    select.appendChild(option);
  });
}


renderLocations(locations);


const searchInput = document.getElementById("locationSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = locations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(keyword) ||
      loc.description.toLowerCase().includes(keyword)
  );
  renderLocations(filtered);
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderLocations(locations);
});


document.getElementById("locationSelect").addEventListener("change", (e) => {
  const selectedId = Number(e.target.value);
  const selectedLoc = locations.find((loc) => loc.id === selectedId);

  if (selectedLoc && markerRefs[selectedId]) {
    map.setView([selectedLoc.lat, selectedLoc.lng], 15);
    markerRefs[selectedId].openPopup();
  }
});


document.getElementById("zoomOutBtn").addEventListener("click", () => {
  map.zoomOut();
});

document.getElementById("showAllBtn").addEventListener("click", () => {
  if (locations.length === 0) return;
  const bounds = L.latLngBounds(locations.map((loc) => [loc.lat, loc.lng]));
  map.fitBounds(bounds, { padding: [40, 40] });
});
