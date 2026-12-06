/* Flashcard theo bài: flashcard.html?id=a2-l01
   Dữ liệu: data/words/<id>.js -> window.lessonWords[id]  (mục = [từ, thông tin, nghĩa, ví dụ])
   Tiến độ lưu bằng localStorage của trình duyệt, không cần backend. */
(function () {
  "use strict";
  const root = document.getElementById("fcRoot");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = src => new Promise(res => { const el = document.createElement("script"); el.src = src; el.onload = () => res(true); el.onerror = () => res(false); document.head.appendChild(el); });

  const lessons = (window.lessons || []).filter(l => l.parts && l.parts.woerter).sort((a, b) => a.level.localeCompare(b.level) || a.number - b.number);
  const params = new URLSearchParams(location.search);
  const id = (lessons.find(l => l.id === params.get("id")) || lessons[0] || {}).id;
  if (!id) { root.innerHTML = `<p class="fc-empty">Chưa có bài nào có từ vựng.</p>`; return; }
  const lesson = lessons.find(l => l.id === id);
  document.body.dataset.nav = lesson.level.toLowerCase();
  document.title = `Flashcard · ${lesson.level} Bài ${lesson.number}`;

  // ----- Lưu tiến độ (an toàn khi localStorage bị chặn) -----
  const KEY = "fc:" + id;
  const store = {
    read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    write(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } }
  };
  const saved = store.read();
  const known = new Set(saved.known || []);
  const st = { order: [], pos: 0, flipped: false, shuffled: false, onlyNew: !!saved.onlyNew, viFirst: !!saved.viFirst };
  let deck = [];

  const persist = () => store.write({ known: [...known], onlyNew: st.onlyNew, viFirst: st.viFirst });
  const gender = w => /^der\s/.test(w) ? "der" : /^die\s/.test(w) ? "die" : /^das\s/.test(w) ? "das" : "";

  function buildOrder() {
    let idx = deck.map((_, i) => i).filter(i => !(st.onlyNew && known.has(deck[i].w)));
    if (st.shuffled) for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    st.order = idx; st.pos = Math.min(st.pos, Math.max(idx.length - 1, 0)); st.flipped = false;
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\(.*?\)/g, "")); u.lang = "de-DE"; u.rate = .9;
    speechSynthesis.speak(u);
  }

  function render() {
    const total = deck.length, done = deck.filter(c => known.has(c.w)).length;
    const opts = lessons.map(l => `<option value="${l.id}"${l.id === id ? " selected" : ""}>${l.level} · Bài ${l.number}: ${esc(l.titleDe)}</option>`).join("");
    const head = `
      <div class="fc-top">
        <select id="fcLesson" aria-label="Chọn bài">${opts}</select>
        <a class="fc-back-link" href="bai.html?id=${id}#woerter">Về bài</a>
      </div>
      <div class="fc-tools">
        <button class="fc-chip" id="fcShuffle" aria-pressed="${st.shuffled}">Xáo trộn</button>
        <button class="fc-chip" id="fcNew" aria-pressed="${st.onlyNew}">Chỉ từ chưa thuộc</button>
        <button class="fc-chip" id="fcDir" aria-pressed="${st.viFirst}">Hiện nghĩa Việt trước</button>
        <button class="fc-chip" id="fcReset">Xóa tiến độ</button>
      </div>
      <div class="fc-progress"><span>Đã thuộc ${done} / ${total} từ</span><div class="fc-bar"><i style="width:${total ? done / total * 100 : 0}%"></i></div></div>`;

    if (!st.order.length) {
      root.innerHTML = head + `<div class="fc-empty"><p>${st.onlyNew ? "Bạn đã thuộc hết các từ trong bài này." : "Bài này chưa có từ vựng."}</p>${st.onlyNew ? `<button class="fc-chip" id="fcAll">Ôn lại tất cả</button>` : ""}</div>`;
      bind(); return;
    }
    const c = deck[st.order[st.pos]], g = gender(c.w);
    const front = st.viFirst ? `<div class="fc-main">${esc(c.vi)}</div>` : `<div class="fc-main">${esc(c.w)}</div>${c.info ? `<div class="fc-info">${esc(c.info)}</div>` : ""}`;
    const back = st.viFirst
      ? `<div class="fc-main">${esc(c.w)}</div>${c.info ? `<div class="fc-info">${esc(c.info)}</div>` : ""}${c.ex ? `<p class="fc-ex">${esc(c.ex)}</p>` : ""}`
      : `<div class="fc-main">${esc(c.vi)}</div>${c.ex ? `<p class="fc-ex">${esc(c.ex)}</p>` : ""}`;
    root.innerHTML = head + `
      <div class="fc-stage">
        <div class="fc-card${st.flipped ? " is-flipped" : ""}" id="fcCard" data-g="${g}" role="button" tabindex="0" aria-label="Lật thẻ">
          <div class="fc-face front">${front}<button class="fc-speak" id="fcSpeak" aria-label="Nghe phát âm">🔊</button><span class="fc-hint">Chạm để lật</span></div>
          <div class="fc-face back">${back}</div>
        </div>
      </div>
      <div class="fc-actions">
        <button class="fc-btn no" id="fcNo">Chưa thuộc</button>
        <button class="fc-btn yes" id="fcYes">Đã thuộc</button>
      </div>
      <div class="fc-nav">
        <button id="fcPrev" aria-label="Thẻ trước"${st.pos === 0 ? " disabled" : ""}>‹</button>
        <span>${st.pos + 1} / ${st.order.length}</span>
        <button id="fcNext" aria-label="Thẻ sau"${st.pos >= st.order.length - 1 ? " disabled" : ""}>›</button>
      </div>`;
    bind();
  }

  const $ = s => document.getElementById(s);
  const go = d => { const n = st.pos + d; if (n >= 0 && n < st.order.length) { st.pos = n; st.flipped = false; render(); } };
  const mark = yes => {
    const w = deck[st.order[st.pos]].w;
    yes ? known.add(w) : known.delete(w);
    persist();
    if (st.onlyNew && yes) { buildOrder(); render(); }       // thẻ vừa thuộc rời khỏi bộ ôn
    else if (st.pos < st.order.length - 1) go(1); else render();
  };

  function bind() {
    $("fcLesson").onchange = e => { location.href = "flashcard.html?id=" + e.target.value; };
    $("fcShuffle").onclick = () => { st.shuffled = !st.shuffled; st.pos = 0; buildOrder(); render(); };
    $("fcNew").onclick = () => { st.onlyNew = !st.onlyNew; st.pos = 0; persist(); buildOrder(); render(); };
    $("fcDir").onclick = () => { st.viFirst = !st.viFirst; persist(); st.flipped = false; render(); };
    $("fcReset").onclick = () => { if (confirm("Xóa tiến độ của bài này?")) { known.clear(); persist(); buildOrder(); render(); } };
    if ($("fcAll")) $("fcAll").onclick = () => { st.onlyNew = false; persist(); buildOrder(); render(); };
    if (!$("fcCard")) return;
    $("fcCard").onclick = e => { if (e.target.closest("#fcSpeak")) return; st.flipped = !st.flipped; $("fcCard").classList.toggle("is-flipped", st.flipped); };
    $("fcSpeak").onclick = () => speak(deck[st.order[st.pos]].w);
    $("fcYes").onclick = () => mark(true);
    $("fcNo").onclick = () => mark(false);
    $("fcPrev").onclick = () => go(-1);
    $("fcNext").onclick = () => go(1);
  }

  // Phím tắt: ← → chuyển thẻ, Space/Enter lật thẻ
  document.addEventListener("keydown", e => {
    if (/SELECT|INPUT/.test(e.target.tagName) || !$("fcCard")) return;
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === " " || e.key === "Enter") { if (e.target.tagName === "BUTTON") return; e.preventDefault(); $("fcCard").click(); }
  });

  load(`data/words/${id}.js`).then(() => {
    deck = ((window.lessonWords || {})[id] || []).flatMap(g => g.items).map(([w, info, vi, ex]) => ({ w, info, vi, ex }));
    buildOrder(); render();
  });
})();
