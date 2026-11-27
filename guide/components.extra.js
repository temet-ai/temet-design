// Working drawings for the component pages: menu, text field check, inline edit, select list, tabs Home and End,
// nav item, mixed checkboxes, progress, tooltip.
// Tooltips use data-xtip, so they never answer the chart tooltips of the pattern pages (data-tip).
(() => {
  const dur = (name, fallback) => (window.D ? window.D(name) : fallback);
  const ICON = (id, cls = "") => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  // Checkboxes drawn as mixed.
  document.querySelectorAll("[data-mixed]").forEach((c) => (c.indeterminate = true));

  // Every movement comes from motion.js.
  const M = window.MOTION;

  // ---------- Menu: opens below its trigger; arrows, Home, End and letters move; Escape and Tab close ----------
  const items = (a) => [...a.querySelectorAll('.c-menu [role="menuitem"]')];
  const isOpen = (a) => !a.querySelector(".c-menu").hidden;
  function setMenu(a, open, focus) {
    const menu = a.querySelector(".c-menu"), trig = a.querySelector("[data-menu-trigger]");
    if (menu.hidden === !open) { if (open && focus) focus(items(a)); return; }
    menu.hidden = !open;
    trig.setAttribute("aria-expanded", String(open));
    if (open) {
      M.unfold(menu, items(a));
      if (focus) focus(items(a));
    }
  }
  const first = (l) => l[0]?.focus(), last = (l) => l[l.length - 1]?.focus();
  document.addEventListener("click", (e) => {
    // A click elsewhere on the same page closes the menu; clicks in the guide's own nav and top bar do not.
    const pg = e.target.closest?.(".pg");
    document.querySelectorAll(".x-menu-anchor").forEach((a) => { if (pg && pg.contains(a) && !a.contains(e.target)) setMenu(a, false); });
    const trig = e.target.closest?.("[data-menu-trigger]");
    if (trig) { const a = trig.closest(".x-menu-anchor"); setMenu(a, !isOpen(a), first); return; }
    const mi = e.target.closest?.('.x-menu-anchor [role="menuitem"]');
    if (mi) { const a = mi.closest(".x-menu-anchor"); setMenu(a, false); a.querySelector("[data-menu-trigger]").focus(); }
  });
  document.addEventListener("keydown", (e) => {
    const a = e.target.closest?.(".x-menu-anchor"); if (!a) return;
    const trig = a.querySelector("[data-menu-trigger]");
    if (e.target === trig) {
      if (["Enter", " ", "ArrowDown"].includes(e.key)) { e.preventDefault(); setMenu(a, true, first); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setMenu(a, true, last); }
      else if (e.key === "Escape" && isOpen(a)) { e.preventDefault(); setMenu(a, false); }
      else if (e.key === "Tab") setMenu(a, false);
      return;
    }
    const list = items(a), i = list.indexOf(e.target); if (i < 0) return;
    const go = (n) => { e.preventDefault(); list[(n + list.length) % list.length].focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key === "Escape") { e.preventDefault(); setMenu(a, false); trig.focus(); }
    else if (e.key === "Tab") setMenu(a, false);
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setMenu(a, false); trig.focus(); }
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      // A letter moves focus to the next item that starts with it.
      const k = e.key.toLowerCase();
      for (let n = 1; n <= list.length; n++) {
        const it = list[(i + n) % list.length];
        if (it.textContent.trim().toLowerCase().startsWith(k)) { e.preventDefault(); it.focus(); break; }
      }
    }
  });

  // ---------- Text field: the hero's budget is checked when focus leaves it ----------
  document.addEventListener("focusout", (e) => {
    const f = e.target.closest?.('[data-check="usd"]'); if (!f) return;
    const ok = /^\d+(\.\d+)?$/.test(f.value.trim());
    const err = document.getElementById(f.id + "e"), help = document.getElementById(f.id + "h");
    f.classList.toggle("err", !ok);
    if (ok) f.removeAttribute("aria-invalid"); else f.setAttribute("aria-invalid", "true");
    if (err) err.hidden = ok;
    if (help) help.hidden = !ok;
  });

  // ---------- Inline edit: a value becomes a field on click; Enter saves, Escape cancels, leaving saves ----------
  const fmt = (kind, raw) => (kind === "usd" ? `$${raw} per day` : raw);
  function startEdit(btn) {
    const dd = btn.parentElement, kind = btn.dataset.ieKind || "", name = btn.dataset.ieName;
    const input = document.createElement("input");
    input.className = "c-input x-ie-input"; input.value = btn.dataset.ieRaw; input.setAttribute("aria-label", name);
    btn.hidden = true; dd.insertBefore(input, btn); input.focus(); input.select();
    let done = false;
    const clearErr = () => { dd.querySelector(".c-err")?.remove(); input.classList.remove("err"); input.removeAttribute("aria-invalid"); };
    const finish = (save) => {
      if (done) return;
      const v = input.value.trim();
      if (save && kind === "usd" && !/^\d+(\.\d+)?$/.test(v)) {
        clearErr();
        const err = document.createElement("span");
        err.className = "c-err x-ie-err"; err.id = "ie-err-" + name.replace(/\W+/g, "-").toLowerCase(); err.setAttribute("role", "alert");
        err.innerHTML = ICON("stop", "sm") + "Enter a number in dollars, for example 40.";
        input.classList.add("err"); input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", err.id);
        dd.appendChild(err);
        return false;
      }
      done = true;
      if (save && v) { btn.dataset.ieRaw = v; btn.querySelector(".x-ie-text").textContent = fmt(kind, v); btn.setAttribute("aria-label", `Edit ${name.toLowerCase()}, ${fmt(kind, v)}`); }
      clearErr(); input.remove(); btn.hidden = false;
      return true;
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); if (finish(true)) btn.focus(); }
      else if (e.key === "Escape") { e.preventDefault(); finish(false); btn.focus(); }
    });
    input.addEventListener("blur", () => { if (!done && !finish(true)) setTimeout(() => !done && input.focus(), 0); });
  }
  document.addEventListener("click", (e) => { const b = e.target.closest?.("[data-ie]"); if (b) startEdit(b); });

  // ---------- Select: a drawn list that opens, moves its highlight and chooses ----------
  const lbParts = (w) => ({ face: w.querySelector(".x-sel-face"), list: w.querySelector('[role="listbox"]'), opts: [...w.querySelectorAll('[role="option"]')] });
  function lbHighlight(w, o) {
    const { face, opts } = lbParts(w);
    opts.forEach((x) => x.classList.toggle("is-focus", x === o));
    face.setAttribute("aria-activedescendant", o.id);
  }
  function lbOpen(w, open) {
    const { face, list, opts } = lbParts(w);
    const was = !list.hidden;
    list.hidden = !open; face.setAttribute("aria-expanded", String(open));
    if (open && !was) M.unfold(list, opts);
    if (open) lbHighlight(w, opts.find((x) => x.getAttribute("aria-selected") === "true") || opts[0]);
  }
  function lbChoose(w, o) {
    const { face, opts } = lbParts(w);
    opts.forEach((x) => {
      const on = x === o;
      x.setAttribute("aria-selected", String(on));
      x.firstElementChild.outerHTML = on ? ICON("check", "on") : '<span class="x-sp"></span>';
    });
    face.textContent = o.textContent.trim();
    lbOpen(w, false); face.focus();
  }
  document.addEventListener("click", (e) => {
    document.querySelectorAll("[data-listbox]").forEach((w) => { if (!w.contains(e.target) && !lbParts(w).list.hidden && w.closest(".pg")?.contains(e.target)) lbOpen(w, false); });
    const w = e.target.closest?.("[data-listbox]"); if (!w) return;
    const o = e.target.closest('[role="option"]');
    if (o) lbChoose(w, o);
    else if (e.target.closest(".x-sel-face")) lbOpen(w, lbParts(w).list.hidden);
  });
  document.addEventListener("keydown", (e) => {
    const w = e.target.closest?.("[data-listbox]"); if (!w || !e.target.classList.contains("x-sel-face")) return;
    const { list, opts } = lbParts(w), open = !list.hidden;
    const cur = opts.findIndex((x) => x.classList.contains("is-focus"));
    const go = (n) => { e.preventDefault(); if (!open) lbOpen(w, true); else lbHighlight(w, opts[Math.max(0, Math.min(opts.length - 1, n))]); };
    if (e.key === "ArrowDown") go(cur + 1);
    else if (e.key === "ArrowUp") go(cur - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(opts.length - 1);
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (open && cur >= 0) lbChoose(w, opts[cur]); else lbOpen(w, true); }
    else if (e.key === "Escape" && open) { e.preventDefault(); lbOpen(w, false); }
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase(), n = opts.findIndex((x, j) => j > cur && x.textContent.trim().toLowerCase().startsWith(k));
      const m = n >= 0 ? n : opts.findIndex((x) => x.textContent.trim().toLowerCase().startsWith(k));
      if (m >= 0) go(m);
    }
  });

  // ---------- Tabs: Home and End choose the first and last tab (the router handles the arrows) ----------
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Home" && e.key !== "End") return;
    const tab = e.target.closest?.('.c-tabs [role="tab"]'); if (!tab) return;
    const all = [...tab.closest(".c-tabs").querySelectorAll('[role="tab"]')], to = e.key === "Home" ? all[0] : all[all.length - 1];
    e.preventDefault(); to.click(); to.focus();
  });

  // ---------- Nav item: a click moves the current item ----------
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.(".js-nav a"); if (!a) return;
    e.preventDefault();
    a.closest(".js-nav").querySelectorAll("a").forEach((x) => (x === a ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current")));
  });

  // ---------- Progress: Cancel stops the run and says where; Run again starts over; the end shows the result ----------
  const fmtN = (n) => n.toLocaleString("en-GB");
  function progDemo(root) {
    const bar = root.querySelector(".c-progress"), fill = bar.querySelector(".c-progress-fill"), val = root.querySelector(".val");
    const act = root.querySelector("[data-prog-act]"), out = root.querySelector(".x-prog-out"), max = +bar.getAttribute("aria-valuemax");
    const set = (n) => {
      const txt = `${fmtN(n)} of ${fmtN(max)} sessions`;
      fill.style.width = (100 * n) / max + "%"; bar.setAttribute("aria-valuenow", n); bar.setAttribute("aria-valuetext", txt); val.textContent = `${fmtN(n)} of ${fmtN(max)}`;
    };
    const say = (html) => { out.innerHTML = html; };
    return {
      run() {
        clearInterval(root._t); say(""); bar.hidden = false; val.hidden = false; act.textContent = "Cancel";
        let n = 0; set(n);
        root._t = setInterval(() => {
          n = Math.min(max, n + 80); set(n);
          if (n >= max) {
            clearInterval(root._t); root._t = 0; bar.hidden = true; val.hidden = true; act.textContent = "Run again";
            say(`<span class="c-status success">${ICON("ok", "sm")}${fmtN(max)} sessions indexed</span>`);
          }
        }, 120);
      },
      cancel() {
        clearInterval(root._t); root._t = 0; act.textContent = "Run again";
        say(`<div class="c-msg warning">${ICON("warn")}<span>Indexing cancelled at ${bar.getAttribute("aria-valuetext")}.</span><span></span></div>`);
      },
    };
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-prog-act]"); if (!b) return;
    const root = b.closest("[data-index-demo]"), d = progDemo(root);
    if (b.textContent.startsWith("Cancel")) d.cancel(); else d.run();
  });

  // ---------- Tooltip: shows after --d-tooltip-delay on hover or focus; Escape, leaving or blur hides it ----------
  let tip = null, timer = 0, hideTimer = 0, owner = null;
  function tipEl() {
    if (!tip) { tip = document.createElement("div"); tip.className = "c-tip x-float"; tip.setAttribute("role", "tooltip"); tip.id = "x-tip"; tip.hidden = true; document.body.appendChild(tip); }
    return tip;
  }
  function show(t) {
    if (t.hasAttribute("data-xtip-trunc") && t.scrollWidth <= t.clientWidth) return;
    const r = t.getBoundingClientRect(); if (!r.width) return;
    const el = tipEl(), was = !el.hidden && el.getAnimations().length === 0;
    el.getAnimations().forEach((a) => a.cancel());
    el.textContent = t.dataset.xtip || t.textContent.trim();
    el.hidden = false;
    if (!was && !owner) M.show(el);   // fades in when it appears; moving to the next trigger swaps it at once
    const w = el.offsetWidth, h = el.offsetHeight, gap = 4, edge = 8;
    const start = t.hasAttribute("data-xtip-trunc");
    let x = start ? r.left : r.left + r.width / 2 - w / 2;
    x = Math.max(edge, Math.min(innerWidth - w - edge, x));
    let y = r.bottom + gap;
    if (y + h > innerHeight - edge) y = r.top - gap - h;
    el.style.left = x + "px"; el.style.top = y + "px";
    owner = t;
  }
  function hide() { clearTimeout(timer); clearTimeout(hideTimer); if (tip) tip.hidden = true; owner = null; }
  // After the pointer leaves, the tooltip stays its time, then fades out; Escape and focus moving on hide it at once.
  const hideLater = () => {
    clearTimeout(timer); clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { if (tip && !tip.hidden) M.hide(tip).finished.then(hide, () => {}); else hide(); }, dur("--d-tooltip-hide", 1500));
  };
  const arm = (t) => {
    clearTimeout(timer); clearTimeout(hideTimer);
    // Moving from one trigger to the next while a tooltip shows swaps it at once.
    if (owner && owner !== t && tip && !tip.hidden) { show(t); return; }
    if (owner && owner !== t) hide();
    timer = setTimeout(() => show(t), dur("--d-tooltip-delay", 400));
  };
  document.addEventListener("mouseover", (e) => { const t = e.target.closest?.("[data-xtip]"); if (t && t !== owner) arm(t); else if (t) clearTimeout(hideTimer); });
  document.addEventListener("mouseout", (e) => { const t = e.target.closest?.("[data-xtip]"); if (t && !t.contains(e.relatedTarget)) { if (owner === t) hideLater(); else { clearTimeout(timer); } } });
  document.addEventListener("focusin", (e) => { const t = e.target.closest?.("[data-xtip]"); if (t) arm(t); });
  document.addEventListener("focusout", (e) => { if (e.target.closest?.("[data-xtip]")) hide(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && (owner || timer)) hide(); });
  addEventListener("scroll", () => { if (owner) show(owner); }, { passive: true });
  // A trigger marked data-xtip-open shows its tooltip when its page is shown; the next hover replaces it.
  const openMarked = () => {
    hide();
    const t = document.querySelector(`.pg[data-page="${location.hash.slice(1).split(":")[0]}"] [data-xtip-open]`);
    if (t) requestAnimationFrame(() => requestAnimationFrame(() => show(t)));
  };
  addEventListener("hashchange", openMarked);
  addEventListener("load", openMarked);
})();
