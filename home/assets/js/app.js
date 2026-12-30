/* Logika Interaktif Multi-Halaman DIGTA — Material You Vanilla JS */
document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const topAppBar = document.getElementById("topAppBar");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const drawerClose = document.getElementById("drawerClose");
  const navDrawer = document.getElementById("navDrawer");
  const drawerScrim = document.getElementById("drawerScrim");
  const snackbar = document.getElementById("snackbar");

  let snackbarTimer = null;

  function showSnackbar(message) {
    if (!snackbar) return;
    snackbar.textContent = message;
    snackbar.classList.add("show");
    clearTimeout(snackbarTimer);
    snackbarTimer = setTimeout(() => {
      snackbar.classList.remove("show");
    }, 2800);
  }

  function syncDynamicTheme(mode) {
    if (!window.DIGTA_M3) return;
    const savedPreset = localStorage.getItem("digta-m3-seed") || "ungu-digta";
    const seed = window.DIGTA_M3.PRESETS[savedPreset] || window.DIGTA_M3.PRESETS["ungu-digta"];
    window.DIGTA_M3.applyMaterialYouSeed(seed.hue, seed.sat, mode);
  }

  /* 1. Day / Night Theme Toggle */
  const savedTheme = localStorage.getItem("digta-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }
  syncDynamicTheme(htmlEl.getAttribute("data-theme") || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("digta-theme", next);
      syncDynamicTheme(next);
      showSnackbar(next === "dark" ? "Mode Malam aktif" : "Mode Siang aktif");
    });
  }

  /* 2. Material You Seed Color Switcher */
  const seedDots = document.querySelectorAll(".seed-dot");
  seedDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const key = dot.dataset.seed;
      if (!window.DIGTA_M3 || !window.DIGTA_M3.PRESETS[key]) return;

      seedDots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");

      localStorage.setItem("digta-m3-seed", key);
      const mode = htmlEl.getAttribute("data-theme") || "light";
      const seed = window.DIGTA_M3.PRESETS[key];
      window.DIGTA_M3.applyMaterialYouSeed(seed.hue, seed.sat, mode);
      showSnackbar(`Warna Material You: ${seed.name}`);
    });
  });

  /* 3. Sticky App Bar Elevation */
  if (topAppBar) {
    window.addEventListener("scroll", () => {
      topAppBar.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });
  }

  /* 4. Mobile Navigation Drawer */
  function openDrawer() {
    if (!navDrawer || !drawerScrim) return;
    navDrawer.classList.add("open");
    drawerScrim.classList.add("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    if (!navDrawer || !drawerScrim) return;
    navDrawer.classList.remove("open");
    drawerScrim.classList.remove("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawerScrim) drawerScrim.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  /* 5. Filter Chips & Pilar Filter (khusus halaman index.html) */
  const filterChips = document.querySelectorAll(".filter-chip");
  const projectCards = document.querySelectorAll(".project-card");

  function applyCategoryFilter(filter) {
    if (!filterChips.length) return;
    filterChips.forEach((c) => {
      c.classList.toggle("active", c.getAttribute("data-filter") === filter);
    });
    projectCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      const match = filter === "all" || cat === filter;
      card.classList.toggle("hidden", !match);
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      applyCategoryFilter(chip.getAttribute("data-filter"));
    });
  });

  document.querySelectorAll("[data-pillar]").forEach((pillarLink) => {
    pillarLink.addEventListener("click", () => {
      const targetFilter = pillarLink.getAttribute("data-pillar");
      applyCategoryFilter(targetFilter);
    });
  });

  /* 6. Modals (Aman di halaman yang tidak punya projectModal) */
  const projectModal = document.getElementById("projectModal");
  const contactModal = document.getElementById("contactModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");

  function closeAllModals() {
    if (projectModal) projectModal.hidden = true;
    if (contactModal) contactModal.hidden = true;
  }

  document.querySelectorAll("[data-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!projectModal) return;
      const id = btn.getAttribute("data-detail");
      const item = window.DIGTA_PROJECTS && window.DIGTA_PROJECTS[id];
      if (!item) return;

      if (modalCategory) modalCategory.textContent = item.category;
      if (modalTitle) modalTitle.textContent = item.title;
      if (modalDesc) modalDesc.textContent = item.description;
      if (modalHighlights) {
        modalHighlights.innerHTML = item.highlights
          .map((tag) => `<span class="chip chip-tertiary">${tag}</span>`)
          .join("");
      }

      projectModal.hidden = false;
    });
  });

  document.querySelectorAll("[data-open-contact]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeDrawer();
      closeAllModals();
      if (contactModal) contactModal.hidden = false;
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  [projectModal, contactModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeAllModals();
    }
  });

  /* 7. Copy Email & Contact Form */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const studioEmail = document.getElementById("studioEmail");

  if (copyEmailBtn && studioEmail) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(studioEmail.textContent.trim());
        showSnackbar("Email halo@digta.my.id disalin");
      } catch {
        showSnackbar("Email: halo@digta.my.id");
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      contactForm.reset();
      closeAllModals();
      showSnackbar(`Terima kasih, ${name}! Pesan siap diteruskan ke DIGTA.`);
    });
  }
});
