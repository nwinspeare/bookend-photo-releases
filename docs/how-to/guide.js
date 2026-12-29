(function () {
  const isFr = document.documentElement.lang === "fr";

  const PAGES = isFr
    ? [
        { file: "index.html", step: "★", title: "Commencer ici : l’approche Bookend", group: "Démarrer" },
        { file: "01-ingest.html", step: "01", title: "Importer (cartes & Apple Photos)", group: "Le flux photo principal" },
        { file: "02-browse-organize.html", step: "02", title: "Parcourir, Favoris, Rafales & Piles", group: "Le flux photo principal" },
        { file: "03-cull-rate.html", step: "03", title: "Trier, comparer (2/4) & Vue brute", group: "Le flux photo principal" },
        { file: "04-edit-roundtrip.html", step: "04", title: "RAW → Bitmaps, JXL & « À exporter »", group: "Le flux photo principal" },
        { file: "05-export-share.html", step: "05", title: "Exporter & Publier (Social, Print)", group: "Le flux photo principal" },
        { file: "06-tidy-archive.html", step: "06", title: "Ranger, Renommer, Dates & Historique", group: "Le flux photo principal" },
        { file: "07-metadata-keywords.html", step: "07", title: "Mots-clés, IPTC & Collections intell.", group: "Fonctions avancées" },
        { file: "08-ai-species-faces.html", step: "08", title: "Recherche IA, Espèces & Visages", group: "Fonctions avancées" },
        { file: "09-plugins.html", step: "09", title: "Plugins (Empilement, Panoramas, PS)", group: "Fonctions avancées" },
      ]
    : [
        { file: "index.html", step: "★", title: "Start Here: The Bookend Way", group: "Getting Started" },
        { file: "01-ingest.html", step: "01", title: "Ingest (Cards & Apple Photos)", group: "Core Photography Loop" },
        { file: "02-browse-organize.html", step: "02", title: "Browse, Favorites, Bursts & Stacks", group: "Core Photography Loop" },
        { file: "03-cull-rate.html", step: "03", title: "Cull, Compare (2/4) & Raw View", group: "Core Photography Loop" },
        { file: "04-edit-roundtrip.html", step: "04", title: "Edit RAWs → Bitmaps, JXL & To Export", group: "Core Photography Loop" },
        { file: "05-export-share.html", step: "05", title: "Export & Publish (Social, Print)", group: "Core Photography Loop" },
        { file: "06-tidy-archive.html", step: "06", title: "Tidy, Rename, Dates & History", group: "Core Photography Loop" },
        { file: "07-metadata-keywords.html", step: "07", title: "Keywords, IPTC & Smart Collections", group: "Power Features" },
        { file: "08-ai-species-faces.html", step: "08", title: "AI Search, Species & Faces", group: "Power Features" },
        { file: "09-plugins.html", step: "09", title: "Plugins (Stacking, Panoramas, PS)", group: "Power Features" },
      ];

  const currentFile = (location.pathname.split("/").pop() || "index.html").split("?")[0];
  const idx = PAGES.findIndex((p) => p.file === currentFile);

  // Inject EN <-> FR switcher button into sidebar header & mobile bar
  const altHref = isFr ? "../" + currentFile : "fr/" + currentFile;
  const altLabel = isFr ? "EN" : "FR";
  const altTitle = isFr ? "Switch to English" : "Passer en français";

  const sidebarHead = document.querySelector(".sidebar-head");
  const themeBtn = document.getElementById("themeBtn");
  if (sidebarHead && themeBtn && !sidebarHead.querySelector(".lang-btn")) {
    const wrap = document.createElement("div");
    wrap.className = "head-actions";
    const langLink = document.createElement("a");
    langLink.className = "lang-btn";
    langLink.href = altHref;
    langLink.textContent = altLabel;
    langLink.title = altTitle;
    themeBtn.parentNode.insertBefore(wrap, themeBtn);
    wrap.appendChild(langLink);
    wrap.appendChild(themeBtn);
  }

  const mobileBar = document.querySelector(".mobile-bar");
  const mobileTheme = document.getElementById("mobileThemeBtn");
  if (mobileBar && mobileTheme && !mobileBar.querySelector(".lang-btn")) {
    const wrap = document.createElement("div");
    wrap.className = "head-actions";
    const langLink = document.createElement("a");
    langLink.className = "lang-btn";
    langLink.href = altHref;
    langLink.textContent = altLabel;
    langLink.title = altTitle;
    mobileTheme.parentNode.insertBefore(wrap, mobileTheme);
    wrap.appendChild(langLink);
    wrap.appendChild(mobileTheme);
  }

  // Build sidebar navigation
  const nav = document.getElementById("guideNav");
  if (nav) {
    let lastGroup = "";
    let html = "";
    for (const p of PAGES) {
      if (p.group !== lastGroup) {
        html += `<div class="nav-group">${p.group}</div>`;
        lastGroup = p.group;
      }
      const active = p.file === currentFile ? ' class="active"' : "";
      html += `<a href="${p.file}"${active}><span class="nav-step">${p.step}</span><span>${p.title}</span></a>`;
    }
    html += `<div class="nav-divider"></div>`;
    if (isFr) {
      html += `<div class="nav-group">Référence</div>`;
      html += `<a href="../../bookend-documentation-fr.html"><span class="nav-step">▤</span><span>Référence technique complète</span></a>`;
    } else {
      html += `<div class="nav-group">Reference</div>`;
      html += `<a href="../bookend-documentation.html"><span class="nav-step">▤</span><span>Full Technical Reference</span></a>`;
    }
    nav.innerHTML = html;
  }

  // Build Prev / Next pager automatically
  const pager = document.getElementById("guidePager");
  if (pager && idx >= 0) {
    const prev = idx > 0 ? PAGES[idx - 1] : null;
    const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
    const prevLabel = isFr ? "← Guide précédent" : "← Previous Guide";
    const nextLabel = isFr ? "Guide suivant →" : "Next Guide →";
    let html = "";
    if (prev) {
      html += `<a href="${prev.file}"><span class="pager-dir">${prevLabel}</span><span class="pager-title">${prev.title}</span></a>`;
    } else {
      html += `<span></span>`;
    }
    if (next) {
      html += `<a class="next" href="${next.file}"><span class="pager-dir">${nextLabel}</span><span class="pager-title">${next.title}</span></a>`;
    }
    pager.innerHTML = html;
  }

  // Theme toggle
  const root = document.documentElement;
  const saved = localStorage.getItem("bookend-docs-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const themeBtns = [themeBtn, mobileTheme].filter(Boolean);

  const applyTheme = (mode) => {
    root.setAttribute("data-theme", mode);
    themeBtns.forEach((b) => (b.textContent = mode === "dark" ? "☀" : "☾"));
  };
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  themeBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("bookend-docs-theme", next);
      applyTheme(next);
    })
  );

  // Mobile drawer
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("menuToggle");
  if (toggle && sidebar) {
    toggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  }
})();
