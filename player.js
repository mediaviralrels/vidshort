(() => {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const video = document.getElementById("videoPlayer");
  const placeholder = document.getElementById("playerPlaceholder");
  const title = document.getElementById("videoTitle");
  const description = document.getElementById("videoDescription");
  const related = document.getElementById("relatedList");

  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));

  fetch("videos.json").then(r => r.json()).then(items => {
    const current = items.find(v => String(v.id) === String(id));
    if (!current) {
      title.textContent = "Video tidak ditemukan";
      description.textContent = "Video mungkin sudah dihapus atau tautannya tidak valid.";
      placeholder.querySelector("p").textContent = "Video tidak tersedia";
      return;
    }
    document.title = `${current.title} — VIDHUB`;
    title.textContent = current.title || "Video pilihan";
    description.textContent = current.description || current.category || "Nikmati video pilihan dari VIDHUB.";
    video.src = current.src;
    video.poster = current.thumbnail || "";
    video.load();
    placeholder.style.display = "none";

    const others = items.filter(v => String(v.id) !== String(id)).slice(0, 6);
    related.innerHTML = others.length ? others.map(v => `
      <a class="related-item" href="video.html?id=${encodeURIComponent(v.id)}">
        <div class="related-thumb">VH</div>
        <div><b>${esc(v.title)}</b><small>${esc(v.category || "Video pilihan")}</small></div>
      </a>`).join("") : `<p class="muted">Belum ada video lainnya.</p>`;
  }).catch(() => {
    title.textContent = "Gagal memuat video";
    description.textContent = "Periksa koneksi dan file videos.json.";
  });
})();