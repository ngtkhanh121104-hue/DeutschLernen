(function () {
  const links = [["mau_cau.html", "Kommunikation"], ["ngu_phap.html", "Grammatik"], ["chia_dong_tu.html", "Konjugation"], ["so_tay_tu_vung.html", "Wortschatz"], ["flashcard.html", "Flashcard", "flashcard"]];
  const active = document.body.dataset.nav || "";    // "a1" | "a2"
  const page = document.body.dataset.page || "";     // "flashcard"
  const nav = [["a1.html", "A1", "a1"], ["a2.html", "A2", "a2"]]
    .map(([h, t, k]) => `<a href="${h}" class="nav-link${active === k && !page ? " active" : ""}">${t}</a>`).join("")
    + links.map(([h, t, k]) => `<a href="${h}" class="nav-link${k && k === page ? " active" : ""}">${t}</a>`).join("");
  const toggle = document.body.dataset.sidebar === "yes"
    ? `<button class="sidebar-toggle" type="button" aria-label="Mở mục lục" aria-controls="page-sidebar" aria-expanded="false"><span class="sidebar-toggle-icon" aria-hidden="true"><span></span></span></button>` : "";
  const header = document.getElementById("site-header");
  if (header) header.innerHTML = `<div class="header-inner">${toggle}<a href="index.html" class="logo"><span class="flag">🇩🇪</span> DeutschLernen</a><nav class="site-nav">${nav}</nav></div><div class="stripe"></div>`;
  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = "<p>Chúc bạn học tiếng Đức thật tốt và sớm chinh phục mục tiêu của mình! Viel Erfolg beim Deutschlernen und viel Spaß!</p>";
})();