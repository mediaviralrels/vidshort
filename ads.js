/*
  VIDHUB — MONETAG
  Popunder zone baru: 12388465
  Direct Link: dipasang pada tombol sponsor di halaman pemutar.
  Jangan menambahkan script popunder yang sama lebih dari sekali di halaman.
*/
(() => {
  const ZONE_ID = "12388465";
  const SCRIPT_URL = "https://llvpn.com/tag.min.js";

  // Muat satu kali per halaman. Sistem frekuensi/eligibility tetap mengikuti Monetag.
  if (document.querySelector(`script[data-vidhub-zone="${ZONE_ID}"]`)) return;
  const script = document.createElement("script");
  script.dataset.zone = ZONE_ID;
  script.dataset.vidhubZone = ZONE_ID;
  script.src = SCRIPT_URL;
  script.async = true;
  (document.head || document.documentElement).appendChild(script);
})();