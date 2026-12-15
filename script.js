const defaultProjects = [
  {
    title: "MZAJ Music App",
    description: "An interactive music app that pairs a dynamic visualizer with an immersive interface. MZAJ lets users search and discover songs in Arabic and English, matching the right track to every mood.",
    tag: "Music App",
    link: "https://drive.google.com/file/d/1-vkiYYkrfTkqXXDyJZFUyrHeVXM4nbN1/view?usp=sharing",
    github: "https://github.com/waadosama/Mzaj_app.git",
    image: [
      "image/Screenshot 2026-09-17 015701.png",
      "image/Screenshot 2026-09-17 015722.png",
      "image/Screenshot 2026-09-17 015625.png"
    ]
  },
  {
    title: "Orange Summer Edition",
    description: "A summer edition concept for the Orange app, inspired by my internship. Built with FlutterFlow, it adds a playful, interactive feature that brings a summer vibe to the everyday user journey.",
    tag: "Concept Project",
    link: "https://canva.link/uolne6mnfxzw1z2",
    image: [
      "image/Screenshot 2026-09-17 190408.png"
      ,"image/Screenshot 2026-09-17 190432.png",
      "image/Screenshot 2026-09-17 190421.png",
      
    ]
  },
  {
    title: "N'EMA App",
    description: "N'EMA connects charities, bakeries, and restaurants so unsold food reaches people in need instead of the trash  list it, claim it, share it.",
    story: "Businesses post their surplus in seconds, charities browse nearby offers and claim them, and nothing edible goes to waste.",
    tag: "Full-Stack",
    link: "",
    github: "https://github.com/waadosama/Ne-ma-Food-Listings",
    image: ["image/nema1.png",
            "image/nemaa2.png"]
  },
  {
    title: "CampinCraft Campaign System",
    description: "A system that helps companies plan and launch marketing campaigns for their products and services. It integrates with social media platforms to extend reach, and generates an AI-driven plan tailored to each campaign.",
    tag: "Backend",
    link: "https://canva.link/g6vct89k3sg9x4s",
    github: "https://github.com/waadosama/graduation-project-BE.git",
    image: [
      "image/Screenshot 2026-09-17 201519.png",
      "image/Screenshot 2026-09-17 201454.png",
      "image/Screenshot 2026-09-17 201506.png",
      "image/Screenshot 2026-09-17 201344.png"
    ]
  },
  {
    title: "Rokan al kahwa app",
    description: "Rokan al kahwa app is desgined For poeple who addicat morining Routine, allows users to order coffee and other drinks from their favorite cafes and restaurants. It also allows users to track their orders and get notifications when their order is ready.",
    tag: "Mobile App",
    link: "https://drive.google.com/file/d/1nYoW5vQw6FHa-v7YpGaEzmyBW0XcyaUR/view?usp=drive_link",
    github: "https://github.com/waadosama/Coffee_shop.git",
    image:"image/rokan.png",
  },
  
  {
    title: "Turn_real كوّن",
    description: "Turn an idea into an action plan but in different way. Write down what you want to build, move through guided stages, and end up with an organized plan that makes it real, also it was from evolution process Of stunning.so",
    tag: "Full-Stack",
    link: "https://drive.google.com/file/d/1t1X4RcoNG80ZPct0EjVS_n9VO1WZZ6zv/view?usp=drive_link",
    github: "https://github.com/waadosama/Turn_real.git",
    image: [
      "image/turn_real.png" ,
      "image/Turn2.png",
      "image/Turnn3.png",
      "image/Turn11.png"
    ]
  },

  
];

const storageKey = "waad-osama-portfolio-v5";
const legacyStorageKey = "waad-osama-portfolio-v4";
const olderStorageKey = "waad-osama-portfolio-v3";
const photoKey = "waad-osama-portrait";

function readStore(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

const stored = readStore(storageKey);
const legacy = readStore(legacyStorageKey);
const older = readStore(olderStorageKey);

// Always start from the list in script.js so new cards and captions show up,
// then layer the visitor's saved edits on top of the matching card.
const projects = defaultProjects.map((project, index) => {
  const saved = stored && stored[index];
  if (saved) return { ...project, ...saved };
  const old = (legacy && legacy[index]) || (older && older[index]);
  // keep photos uploaded through the editor, take everything else from script.js
  return old && old.image ? { ...project, image: old.image } : { ...project };
});

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#edit-dialog");
const form = document.querySelector("#edit-form");
const toast = document.querySelector("#toast");
const portraitInput = document.querySelector("#portrait-input");
const portraitImage = document.querySelector("#portrait-image");
const portraitPlaceholder = document.querySelector("#portrait-placeholder");
const projectImageInput = document.querySelector("#project-image-input");
let editingIndex = 0;
let photoTargetIndex = 0;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function saveProjects() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(projects));
  } catch {
    showToast("Photo is too large for this browser. Try a smaller image.");
  }
}

function loadPortrait() {
  const saved = localStorage.getItem(photoKey);
  if (!saved) return;
  portraitImage.src = saved;
  portraitImage.hidden = false;
  portraitPlaceholder.hidden = true;
}

function renderProjects() {
  grid.innerHTML = projects.map((project, index) => {
    const images = Array.isArray(project.image)
      ? project.image.filter(Boolean)
      : project.image
        ? [project.image]
        : [];
    const demoUrl = safeUrl(project.link);
    const githubUrl = safeUrl(project.github || "");

    const media = images.length
      ? `
        <div class="project-gallery" role="button" tabindex="0"
             aria-label="Browse photos of ${escapeHtml(project.title)}">
          ${images.map((src, imgIndex) => `
            <img
              src="${encodeURI(src)}"
              alt="${escapeHtml(project.title)} — photo ${imgIndex + 1}"
              data-i="${imgIndex}"
            />
          `).reverse().join("")}
          ${images.length > 1 ? `<span class="gallery-count">1 / ${images.length}</span>` : ""}
        </div>
      `
      : `
        <button type="button" class="media-placeholder" data-index="${index}">
          <strong>Add project photo</strong>
          <small>Click to upload an image</small>
        </button>
      `;

    const mission = String(index + 1).padStart(2, "0");
    const fileSlug =
      project.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "") || "project";

    return `
      <article class="project-card" id="project-${index + 1}">
        <div class="window-bar">
          <span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="window-file">${escapeHtml(fileSlug)}.exe</span>
          <span class="window-badge">Mission ${mission}</span>
        </div>

        <div class="project-body">
          <div class="project-media">
            ${media}
          </div>

          <div class="project-info">
            <p class="project-tag">${escapeHtml(project.tag)}</p>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-description">${escapeHtml(project.description)}</p>
            ${project.story ? `<p class="project-story">${escapeHtml(project.story)}</p>` : ""}
            <div class="project-buttons">
              ${demoUrl !== "#" ? `
                <a class="btn btn-primary btn-small" href="${demoUrl}" target="_blank" rel="noreferrer">
                  Live demo <span aria-hidden="true">&#8599;</span>
                </a>
              ` : ""}
              ${githubUrl !== "#" ? `
                <a class="btn btn-ghost btn-small" href="${githubUrl}" target="_blank" rel="noreferrer">
                  GitHub <i class="devicon-github-original"></i>
                </a>
              ` : ""}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".project-gallery").forEach((gallery) => {
    const count = gallery.querySelector(".gallery-count");
    const total = gallery.querySelectorAll("img").length;

    const cycle = () => {
      if (total < 2) return;
      const front = gallery.querySelector("img:last-of-type");
      if (!front) return;
      gallery.prepend(front);
      const next = gallery.querySelector("img:last-of-type");
      if (count && next) {
        count.textContent = `${Number(next.dataset.i || 0) + 1} / ${total}`;
      }
    };

    gallery.addEventListener("click", (event) => {
      event.preventDefault();
      cycle();
    });
    gallery.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        cycle();
      }
    });
  });

  grid.querySelectorAll(".media-placeholder").forEach((button) => {
    button.addEventListener("click", () => {
      photoTargetIndex = Number(button.dataset.index);
      projectImageInput.click();
    });
  });
}

function renderStats() {
  document.querySelectorAll(".js-project-count").forEach((element) => {
    element.textContent = String(projects.length);
  });
  const techTotal = document.querySelectorAll(".skills-list li").length;
  document.querySelectorAll(".js-tech-count").forEach((element) => {
    element.textContent = String(techTotal);
  });
}
 

function openEditor(index) {
  editingIndex = index;
  const project = projects[index];
  form.elements.title.value = project.title;
  form.elements.description.value = project.description;
  form.elements.story.value = project.story || "";
  form.elements.tag.value = project.tag;
  form.elements.link.value = project.link || "";
  if (form.elements.github) {
    form.elements.github.value = project.github || "";
  }
  form.elements.image.value = "";
  dialog.showModal();
}

async function compressImage(file) {
  const bitmap = await createImageBitmap(file);
  const max = 1200;
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.78);
}

portraitInput.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  const dataUrl = await compressImage(file);
  try {
    localStorage.setItem(photoKey, dataUrl);
    portraitImage.src = dataUrl;
    portraitImage.hidden = false;
    portraitPlaceholder.hidden = true;
    showToast("Photo added to intro");
  } catch {
    showToast("Photo is too large. Try a smaller image.");
  }
  event.target.value = "";
});

projectImageInput.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  projects[photoTargetIndex].image = await compressImage(file);
  saveProjects();
  renderProjects();
  showToast("Project photo saved");
  event.target.value = "";
});

form.addEventListener("submit", async (event) => {
  // Cancel / close buttons should just close the dialog, not save.
  if (event.submitter && event.submitter.value === "cancel") return;
  event.preventDefault();
  const file = form.elements.image.files[0];
  projects[editingIndex] = {
    ...projects[editingIndex],
    title: form.elements.title.value.trim(),
    description: form.elements.description.value.trim(),
    story: form.elements.story.value.trim(),
    tag: form.elements.tag.value.trim(),
    link: form.elements.link.value.trim() || "https://example.com",
    github: form.elements.github ? form.elements.github.value.trim() || "https://github.com" : "https://github.com",
    image: file ? await compressImage(file) : projects[editingIndex].image
  };
  saveProjects();
  renderProjects();
  dialog.close();
  showToast("Project saved");
});

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#039;",
    '"': "&quot;"
  })[character]);
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

// Typing line in the hero intro — cycles through what I build.
function startTypeAnimation() {
  const target = document.querySelector("#type-text");
  if (!target) return;

  const phrases = ["Flutter apps", "REST APIs", "clean backends", "clean architecture"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    target.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let deleting = true;

  const tick = () => {
    const phrase = phrases[phraseIndex];
    if (deleting) {
      charIndex -= 1;
      if (charIndex <= 0) {
        charIndex = 0;
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        target.textContent = "";
        window.setTimeout(tick, 350);
        return;
      }
      target.textContent = phrase.slice(0, charIndex);
      window.setTimeout(tick, 40);
      return;
    }
    charIndex += 1;
    if (charIndex >= phrase.length) {
      charIndex = phrase.length;
      target.textContent = phrase;
      deleting = true;
      window.setTimeout(tick, 1600);
      return;
    }
    target.textContent = phrase.slice(0, charIndex);
    window.setTimeout(tick, 95);
  };

  window.setTimeout(tick, 1800);
}

loadPortrait();
renderProjects();
renderStats();
startTypeAnimation();
