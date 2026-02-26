const projectData = [
  {
    title: "Mentor Sync",
    term: "Güz 2024",
    summary: "Mentor ve mentee buluşmalarını planlayan mini takvim aracı.",
    team: "Ela, Baran, Sude",
    github: "https://github.com/ornek/mentor-sync",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    tags: ["Platform", "Planlama"],
  },
  {
    title: "Mentor Spotlight",
    term: "Güz 2024",
    summary: "Mentor hikayelerini kısa video serileriyle görünür kılan proje.",
    team: "Ceren, Ozan",
    github: "https://github.com/ornek/mentor-spotlight",
    image: "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=800&q=80",
    tags: ["Hikaye", "Medya"],
  },
  {
    title: "Onboarding Map",
    term: "Güz 2024",
    summary: "Yeni katılımcılar için mentorluk yolculuğunu adım adım anlatan rehber.",
    team: "Serra, Umut",
    github: "https://github.com/ornek/onboarding-map",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    tags: ["Rehber", "İçerik"],
  },
  {
    title: "Skill Atlas",
    term: "Bahar 2025",
    summary: "Mentorluk boyunca edinilen becerileri haritalayan dashboard.",
    team: "Pelin Yaşar, Haluk",
    github: "https://github.com/ornek/skill-atlas",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    tags: ["Dashboard", "Analitik"],
  },
  {
    title: "Hayvan Hakları ve Mama Dağıtımı",
    term: "Bahar 2025",
    summary: "Sokak hayvanları için mama dağıtımı ve farkındalık kampanyası.",
    team: "Pelin Yaşar, Göksun Gökmen, Betül Açıkoğlu",
    github: "https://github.com/ornek/hayvan-haklari-mama",
    image: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=800&q=80",
    tags: ["Sosyal Sorumluluk", "Topluluk"],
  },
  {
    title: "Kampüs Dayanışma",
    term: "Bahar 2025",
    summary: "Kampüste ihtiyaç sahipleri için yardım ağı ve eşleştirme sistemi.",
    team: "Buse, Alp",
    github: "https://github.com/ornek/kampus-dayanisma",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
    tags: ["Sosyal", "Ağ"],
  },
  {
    title: "Mentor Pulse",
    term: "Güz 2025",
    summary: "Program memnuniyetini haftalık nabız anketi ile ölçer.",
    team: "Bora, Deniz, Selin",
    github: "https://github.com/ornek/mentor-pulse",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    tags: ["Anket", "Topluluk"],
  },
  {
    title: "Project Relay",
    term: "Güz 2025",
    summary: "Ekipler arasında bilgi aktarımı için kısa özetler kutusu.",
    team: "Kerem, Asli",
    github: "https://github.com/ornek/project-relay",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=80",
    tags: ["Paylaşım", "Sunum"],
  },
  {
    title: "Mentor Match",
    term: "Güz 2025",
    summary: "Mentor ve mentee eşleşmelerini ilgi alanlarına göre öneren motor.",
    team: "Eda, Burak, Tolga",
    github: "https://github.com/ornek/mentor-match",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    tags: ["Eşleşme", "Algoritma"],
  },
  {
    title: "Mentor Journal",
    term: "Bahar 2026",
    summary: "Mentor notlarını etkileşimli günlük olarak saklayan arayüz.",
    team: "Yagiz, Nisa, Cem",
    github: "https://github.com/ornek/mentor-journal",
    image: "https://images.unsplash.com/photo-1545239351-ef35f43d514b?auto=format&fit=crop&w=800&q=80",
    tags: ["Notlar", "Arşiv"],
  },
  {
    title: "Mentor Studio",
    term: "Bahar 2026",
    summary: "Mentorluk oturumları için canlı geri bildirim panosu.",
    team: "Sena, Arda",
    github: "https://github.com/ornek/mentor-studio",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    tags: ["Geri Bildirim", "Canlı"],
  },
  {
    title: "Mentor Playbook",
    term: "Bahar 2026",
    summary: "Tüm mentorluk oturumlarını şablonlarla standartlaştıran içerik kitabı.",
    team: "Derya, Halit",
    github: "https://github.com/ornek/mentor-playbook",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
    tags: ["İçerik", "Dokümantasyon"],
  },
];

const grid = document.getElementById("projectGrid");
const projectCount = document.getElementById("projectCount");
const searchInput = document.getElementById("search");
const tagFilters = document.getElementById("tagFilters");
const featuredTitle = document.getElementById("featuredTitle");
const featuredSummary = document.getElementById("featuredSummary");
const featuredMeta = document.getElementById("featuredMeta");
const featuredActions = document.getElementById("featuredActions");
const featuredImage = document.getElementById("featuredImage");
const modal = document.getElementById("modal");
const openModalButton = document.getElementById("openModal");
const closeModalButton = document.getElementById("closeModal");
const openFormButton = document.getElementById("openForm");
const form = document.getElementById("projectForm");

let searchQuery = "";
let activeTag = "all";
let projects = [...projectData];

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
});

const renderCards = () => {
  grid.innerHTML = "";
  const filtered = projects.filter((project) => {
    const query = searchQuery.toLowerCase();
    const matchQuery =
      project.title.toLowerCase().includes(query) ||
      project.team.toLowerCase().includes(query) ||
      project.summary.toLowerCase().includes(query);
    const matchTag = activeTag === "all" || project.tags.includes(activeTag);
    return matchQuery && matchTag;
  });

  projectCount.textContent = filtered.length.toString();

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <img src="${project.image}" alt="${project.title}" />
      <span class="badge">${project.term}</span>
      <h3 class="project-title">${project.title}</h3>
      <p>${project.summary}</p>
      <div class="project-meta">
        <span>${project.team}</span>
        <span>${project.tags.join(" ")}</span>
      </div>
      <div class="project-links">
        <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
        <a href="${project.image}" target="_blank" rel="noreferrer">Görsel</a>
      </div>
    `;

    grid.appendChild(card);
  });
};

const renderFeatured = () => {
  const featured = projects[0];
  if (!featured) {
    return;
  }

  featuredTitle.textContent = featured.title;
  featuredSummary.textContent = featured.summary;
  featuredMeta.textContent = `${featured.term} • ${featured.team}`;
  featuredActions.innerHTML = `
    <a href="${featured.github}" target="_blank" rel="noreferrer">GitHub</a>
    <a href="${featured.image}" target="_blank" rel="noreferrer">Görsel</a>
  `;
  featuredImage.style.backgroundImage = `url("${featured.image}")`;
};

const renderTagFilters = () => {
  const tags = Array.from(new Set(projects.flatMap((project) => project.tags))).sort();
  tagFilters.innerHTML = "";

  const allButton = document.createElement("button");
  allButton.className = "chip";
  allButton.type = "button";
  allButton.dataset.tag = "all";
  allButton.textContent = "Tüm etiketler";
  tagFilters.appendChild(allButton);

  tags.forEach((tag) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.dataset.tag = tag;
    button.textContent = tag;
    tagFilters.appendChild(button);
  });

  tagFilters.querySelectorAll(".chip").forEach((button) => {
    if (button.dataset.tag === activeTag) {
      button.classList.add("is-active");
    }

    button.addEventListener("click", () => {
      activeTag = button.dataset.tag;
      tagFilters.querySelectorAll(".chip").forEach((chip) => {
        chip.classList.toggle("is-active", chip.dataset.tag === activeTag);
      });
      renderCards();
    });
  });
};

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value.trim();
  renderCards();
});

openModalButton.addEventListener("click", () => {
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
});

closeModalButton.addEventListener("click", () => {
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
});

openFormButton.addEventListener("click", () => {
  document.getElementById("gonder").scrollIntoView({ behavior: "smooth" });
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const newProject = {
    title: formData.get("title"),
    term: formData.get("term"),
    summary: formData.get("summary"),
    team: formData.get("team") || "Ekip bilgisi yok",
    github: formData.get("github") || "#",
    image:
      formData.get("image") ||
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    tags: ["Yeni", "Prototip"],
  };

  projects = [newProject, ...projects];
  form.reset();
  renderTagFilters();
  renderFeatured();
  renderCards();
});

const scrollButton = document.getElementById("scrollProjects");
const termCardGrids = document.querySelectorAll(".term-card-grid");
const termItems = document.querySelectorAll(".term-item");

const renderTermCards = () => {
  termCardGrids.forEach((gridItem) => {
    const term = gridItem.dataset.term;
    const termProjects = projectData.filter((project) => project.term === term);
    gridItem.innerHTML = "";

    termProjects.forEach((project) => {
      const card = document.createElement("article");
      card.className = "term-card";
      card.innerHTML = `
        <img src="${project.image}" alt="${project.title}" />
        <h4>${project.title}</h4>
        <p>${project.summary}</p>
        <div class="term-card-meta">
          <span>${project.team}</span>
          <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      `;
      gridItem.appendChild(card);
    });

    if (gridItem.closest("details")?.open) {
      gridItem.style.maxHeight = `${gridItem.scrollHeight}px`;
    }
  });
};

const setupTermAnimations = () => {
  termItems.forEach((item) => {
    const summary = item.querySelector("summary");
    const gridItem = item.querySelector(".term-card-grid");
    if (!summary || !gridItem) {
      return;
    }

    summary.addEventListener("click", (event) => {
      event.preventDefault();

      if (item.classList.contains("is-open")) {
        gridItem.style.maxHeight = "0px";
        item.classList.remove("is-open");
        window.setTimeout(() => {
          item.removeAttribute("open");
        }, 350);
        return;
      }

      item.setAttribute("open", "");
      item.classList.add("is-open");
      gridItem.style.maxHeight = `${gridItem.scrollHeight}px`;
    });
  });
};

scrollButton.addEventListener("click", () => {
  document.getElementById("koleksiyon").scrollIntoView({ behavior: "smooth" });
});

renderCards();
renderTermCards();
setupTermAnimations();
renderFeatured();
renderTagFilters();
