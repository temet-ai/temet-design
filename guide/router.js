(() => {
  const SEQ = __SEQ__, TITLES = __TITLES__, FIRST = "__FIRST__";
  const pages = new Map([...document.querySelectorAll(".pg")].map((a) => [a.dataset.page, a]));
  const navsecs = [...document.querySelectorAll(".s-navsec")];
  const toc = document.getElementById("toc");
  const css = getComputedStyle(document.documentElement);
  // Durations and movements come from motion.js, the one place they are written.
  const D = (n) => window.MOTION.d(n), FADE = (n) => window.MOTION.fade(n);
  const OUT = css.getPropertyValue("--ease-out").trim(), IN = css.getPropertyValue("--ease-in").trim();
  let current = null;

  // Numbered marks on anatomy drawings: placed at the top-left corner of each part marked data-n.
  function mark(root) {
    root.querySelectorAll(".anat .stage").forEach((st) => {
      st.querySelectorAll(".anat-mark, .anat-line").forEach((m) => m.remove());
      const box = st.getBoundingClientRect();
      st.querySelectorAll("[data-n]").forEach((el) => {
        const r = el.getBoundingClientRect(), at = el.dataset.at || "t", gap = 14, sz = 20;
        const L = r.left - box.left, T = r.top - box.top, W = r.width, H = r.height;
        let x, y, line;
        if (at === "t") { x = L + W / 2 - sz / 2; y = T - gap - sz; line = [L + W / 2, y + sz, 1, gap]; }
        else if (at === "b") { x = L + W / 2 - sz / 2; y = T + H + gap; line = [L + W / 2, T + H, 1, gap]; }
        else if (at === "l") { x = L - gap - sz; y = T + H / 2 - sz / 2; line = [x + sz, T + H / 2, gap, 1]; }
        else { x = L + W + gap; y = T + H / 2 - sz / 2; line = [L + W, T + H / 2, gap, 1]; }
        const m = document.createElement("span"); m.className = "anat-mark"; m.textContent = el.dataset.n;
        m.style.left = x + "px"; m.style.top = y + "px"; st.appendChild(m);
        const l = document.createElement("span"); l.className = "anat-line";
        l.style.left = line[0] + "px"; l.style.top = line[1] + "px"; l.style.width = line[2] + "px"; l.style.height = line[3] + "px"; st.appendChild(l);
      });
    });
  }

  function buildToc(pg) {
    toc.innerHTML = "";
    pg.querySelectorAll("section[data-toc]").forEach((s) => {
      const a = document.createElement("a"); a.href = "#" + s.id; a.textContent = s.dataset.toc; toc.appendChild(a);
      s.querySelectorAll("h3[id]").forEach((h) => {
        const b = document.createElement("a"); b.href = "#" + h.id; b.className = "sub";
        b.textContent = (h.querySelector(".hd") || h).textContent.trim(); toc.appendChild(b);
      });
    });
    toc.parentElement.style.visibility = toc.children.length > 1 ? "" : "hidden";  // one entry only repeats the title
  }

  // On this page marks the last section that has reached the top. At the end of the page, where the last
  // sections cannot reach it, it marks the one the address names, else the last.
  function spy() {
    if (!current) return;
    const secs = [...current.querySelectorAll("section[data-toc]")];
    const line = document.querySelector(".s-top").offsetHeight + parseFloat(css.getPropertyValue("--s5"));
    let at = secs.filter((s) => s.getBoundingClientRect().top <= line).pop() || secs[0];
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1) {
      const named = secs.find((s) => "#" + s.id === decodeURIComponent(location.hash) && s.getBoundingClientRect().top > 0);
      at = named || secs[secs.length - 1];
    }
    toc.querySelectorAll("a").forEach((l) => l.toggleAttribute("aria-current", !!at && l.getAttribute("href") === "#" + at.id));
  }

  function nextPrev(pg) {
    pg.querySelector(".pg-next")?.remove();
    const i = SEQ.indexOf(pg.dataset.page);
    const prev = SEQ[i - 1], next = SEQ[i + 1];
    const el = document.createElement("nav"); el.className = "pg-next"; el.setAttribute("aria-label", "Previous and next");
    el.innerHTML = (prev ? `<a href="#${prev}"><span>Previous</span><b>${TITLES[prev]}</b></a>` : "<span></span>") +
                   (next ? `<a class="next" href="#${next}"><span>Next</span><b>${TITLES[next]}</b></a>` : "");
    pg.appendChild(el);
  }

  // The side nav keeps the current item in its middle, without moving the page.
  function centreNav() {
    const nav = document.querySelector(".s-nav");
    const a = nav.querySelector(".s-navsec:not([hidden]) a[aria-current]");
    if (!a) return;
    const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
    nav.scrollTop += r.top + r.height / 2 - (n.top + nav.clientHeight / 2);
  }

  function show() {
    const raw = decodeURIComponent(location.hash.slice(1)) || FIRST;
    if (raw === "all") { pages.forEach((p) => { p.hidden = false; mark(p); }); return; }
    const [id, anchor] = raw.split(":");
    const pg = pages.get(id) || pages.get(FIRST);
    if (pg !== current) {
      pages.forEach((p) => (p.hidden = p !== pg));
      current = pg;
      const sec = pg.dataset.section;
      document.querySelectorAll(".s-sections a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.sec === sec));
      if (!document.getElementById("q").value) navsecs.forEach((n) => (n.hidden = n.dataset.section !== sec));
      document.title = (TITLES[id] || "Design system") + " | Design system";
      buildToc(pg); nextPrev(pg); requestAnimationFrame(() => mark(pg));
      if (!anchor) window.scrollTo(0, 0);
    }
    document.querySelectorAll(".s-nav a[data-to]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.to === pg.dataset.page));
    centreNav();
    if (anchor) document.getElementById(id + ":" + anchor)?.scrollIntoView();
    spy();
  }
  addEventListener("scroll", spy, { passive: true });
  addEventListener("hashchange", show);
  addEventListener("resize", () => current && mark(current));
  document.fonts.ready.then(() => current && mark(current));

  // Search: filters every page in the guide by title and summary.
  const q = document.getElementById("q"), res = document.querySelector('.s-navsec[data-section="search"]');
  q.addEventListener("input", () => {
    const t = q.value.trim().toLowerCase();
    if (!t) { res.hidden = true; navsecs.forEach((n) => (n.hidden = n.dataset.section !== current.dataset.section)); return; }
    const hits = [...document.querySelectorAll(".s-navsec:not([data-section=search]) a[data-search]")].filter((a) => a.dataset.search.includes(t));
    res.innerHTML = '<div class="c-nav-group">Results</div>' + (hits.length ? hits.map((a) => a.outerHTML).join("") : '<p class="s-empty">No page matches.</p>');
    navsecs.forEach((n) => (n.hidden = n !== res));
  });
  q.addEventListener("keydown", (e) => { if (e.key === "Enter") { const a = res.querySelector("a"); if (a) location.hash = a.getAttribute("href"); } if (e.key === "Escape") { q.value = ""; q.dispatchEvent(new Event("input")); } });

  // Specimens that work: section stacks, tabs, motion demos.
  function setOpen(sec, open) {
    window.MOTION.section(sec, open);
  }
  document.addEventListener("click", (e) => {
    const h = e.target.closest(".c-sec-head");
    if (h) { const s = h.closest(".c-sec"); setOpen(s, !s.hasAttribute("data-open")); }
    const t = e.target.closest(".c-tab");
    if (t) pickTab(t);
    const pl = e.target.closest("[data-play]");
    if (pl && window.PLAY && window.PLAY[pl.dataset.play]) window.PLAY[pl.dataset.play](pl.closest(".demo") || document);
  });
  function placeInd(list) {
    const t = list.querySelector('.c-tab[aria-selected="true"]'), ind = list.querySelector(".c-tab-ind");
    if (t && ind) { ind.style.width = t.offsetWidth + "px"; ind.style.transform = `translateX(${t.offsetLeft}px)`; }
  }
  function pickTab(t) {
    const list = t.closest(".c-tabs");
    list.querySelectorAll(".c-tab").forEach((x) => {
      const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(x.getAttribute("aria-controls")); if (panel) panel.hidden = !on;
    });
    placeInd(list);
  }
  document.addEventListener("keydown", (e) => {
    const t = e.target.closest?.(".c-tab"); if (!t) return;
    const tabs = [...t.closest(".c-tabs").querySelectorAll(".c-tab")], i = tabs.indexOf(t);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (step) { const n = tabs[(i + step + tabs.length) % tabs.length]; pickTab(n); n.focus(); }
  });
  const placeAll = () => document.querySelectorAll(".c-tabs").forEach(placeInd);
  addEventListener("hashchange", () => requestAnimationFrame(placeAll));
  document.fonts.ready.then(placeAll);
  window.SETOPEN = setOpen; window.D = D; window.FADE = FADE; window.EASE = { OUT, IN };

  show(); placeAll();
})();
