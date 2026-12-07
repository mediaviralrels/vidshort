(() => {
  const grid = document.getElementById("videoGrid");
  const search = document.getElementById("searchInput");
  const categoryList = document.getElementById("categoryList");
  const pagination = document.getElementById("pagination");
  const perPage = 12;
  let allVideos = [], activeCategory = "Semua", currentPage = 1, query = "";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));

  function renderCategories() {
    const categories = ["Semua", ...new Set(allVideos.map(v => v.category).filter(Boolean))];
    categoryList.innerHTML = categories.map(c =>
      `<button class="category-chip ${c === activeCategory ? "selected" : ""}" data-category="${esc(c)}">${esc(c)}</button>`
    ).join("");
    categoryList.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category; currentPage = 1; renderCategories(); renderVideos();
    }));
  }

  function filtered() {
    return allVideos.filter(v => {
      const matchCategory = activeCategory === "Semua" || v.category === activeCategory;
      const haystack = `${v.title || ""} ${v.category || ""} ${v.description || ""}`.toLowerCase();
      return matchCategory && haystack.includes(query);
    });
  }

  function renderVideos() {
    const items = filtered();
    const pageCount = Math.max(1, Math.ceil(items.length / perPage));
    currentPage = Math.min(currentPage, pageCount);
    const visible = items.slice((currentPage - 1) * perPage, currentPage * perPage);
    if (!visible.length) {
      grid.innerHTML = `<div class="empty-state">${allVideos.length ? "Video tidak ditemukan. Coba kata kunci lain." : "Koleksi masih kosong. Tambahkan video melalui file <b>videos.json</b>."}</div>`;
    } else {
      grid.innerHTML = visible.map(v => {
        const id = esc(v.id);
        const thumb = v.thumbnail ? `<img src="${esc(v.thumbnail)}" alt="${esc(v.title)}" loading="lazy" onerror="this.style.display='none'">` : "";
        return `<a class="video-card" href="video.html?id=${encodeURIComponent(v.id)}">
          <div class="thumb"><div class="thumb-fallback">VH</div>${thumb}<span class="play-bubble">▶</span>${v.duration ? `<span class="duration">${esc(v.duration)}</span>` : ""}</div>
          <div class="card-meta"><h3>${esc(v.title || "Video tanpa judul")}</h3><p>${esc(v.category || "Video pilihan")}</p></div>
        </a>`;
      }).join("");
    }
    pagination.innerHTML = pageCount > 1 ? Array.from({length: pageCount}, (_, i) =>
      `<button class="page-btn ${currentPage === i + 1 ? "active" : ""}" data-page="${i + 1}">${i + 1}</button>`
    ).join("") : "";
    pagination.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
      currentPage = Number(btn.dataset.page); renderVideos(); window.scrollTo({top: document.getElementById("koleksi").offsetTop - 80, behavior:"smooth"});
    }));
  }

  search.addEventListener("input", () => { query = search.value.trim().toLowerCase(); currentPage = 1; renderVideos(); });
  fetch("videos.json").then(r => { if (!r.ok) throw new Error("videos.json tidak ditemukan"); return r.json(); })
    .then(data => { allVideos = Array.isArray(data) ? data.filter(v => v && v.id && v.src) : []; renderCategories(); renderVideos(); })
    .catch(() => { grid.innerHTML = `<div class="empty-state">Gagal memuat videos.json. Pastikan file tersedia di folder utama GitHub Pages.</div>`; });
})();