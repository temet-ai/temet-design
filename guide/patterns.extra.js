/* Patterns: one block per page, each in its own scope. */

/* ---- data-table ---- */
(() => {
  // Sort one column, select rows, open a row's action menu.
  function sortBy(btn) {
    const th = btn.closest("th"), table = th.closest("table"), tbody = table.tBodies[0];
    const col = [...th.parentNode.children].indexOf(th);
    const next = th.getAttribute("aria-sort") === "descending" ? "ascending" : "descending";
    th.setAttribute("aria-sort", next);
    btn.setAttribute("aria-label", btn.dataset.name + (next === "descending" ? ", sorted high to low. Sort low to high" : ", sorted low to high. Sort high to low"));
    const rows = [...tbody.rows].sort((a, b) => {
      const x = parseFloat(a.cells[col].dataset.v), y = parseFloat(b.cells[col].dataset.v);
      return next === "descending" ? y - x : x - y;
    });
    rows.forEach((r) => tbody.appendChild(r));
  }
  function syncSel(dt) {
    const boxes = [...dt.querySelectorAll("tbody .c-check")], all = dt.querySelector("thead .c-check");
    const n = boxes.filter((b) => b.checked).length;
    boxes.forEach((b) => { const tr = b.closest("tr"); tr.classList.toggle("sel", b.checked); tr.setAttribute("aria-selected", String(b.checked)); });
    if (all) { all.checked = n === boxes.length; all.indeterminate = n > 0 && n < boxes.length; }
    const none = dt.querySelector(".p-dt-none"), some = dt.querySelector(".p-dt-some");
    if (none && some) {
      none.hidden = n > 0; some.hidden = n === 0;
      some.querySelectorAll("[data-count]").forEach((el) => (el.textContent = el.dataset.count.replace("#", n).replace("sessions", n === 1 ? "session" : "sessions")));
    }
  }
  function closeMenus() {
    document.querySelectorAll(".p-rowmenu:not([hidden])").forEach((m) => {
      m.hidden = true;
      const b = document.querySelector(`[aria-controls="${m.id}"]`);
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  function openRowMenu(btn) {
    const dt = btn.closest(".p-dt"), menu = dt.querySelector(".p-rowmenu");
    const was = btn.getAttribute("aria-expanded") === "true";
    closeMenus();
    dt.querySelectorAll(".p-rowbtn").forEach((b) => b.setAttribute("aria-expanded", "false"));
    if (was) return;
    btn.setAttribute("aria-controls", menu.id); btn.setAttribute("aria-expanded", "true");
    menu.setAttribute("aria-label", "Actions for " + btn.dataset.row);
    const d = dt.getBoundingClientRect(), r = btn.getBoundingClientRect();
    menu.hidden = false;
    menu.style.top = r.bottom - d.top + 4 + "px";
    menu.style.left = r.right - d.left - menu.offsetWidth + "px";
    menu.querySelector(".c-mi").focus();
    menu._from = btn;
  }
  document.addEventListener("click", (e) => {
    const clr = e.target.closest(".p-dt [data-clear]");
    if (clr) { const dt = clr.closest(".p-dt"); dt.querySelectorAll(".c-check").forEach((b) => (b.checked = false)); syncSel(dt); return; }
    const s = e.target.closest(".p-sort");
    if (s) sortBy(s);
    const rb = e.target.closest(".p-rowbtn");
    if (rb) { openRowMenu(rb); return; }
    const mi = e.target.closest(".p-rowmenu .c-mi");
    if (mi) { const m = mi.closest(".p-rowmenu"); closeMenus(); m._from?.focus(); return; }
    if (!e.target.closest(".p-rowmenu")) closeMenus();
  });
  document.addEventListener("change", (e) => {
    const cb = e.target.closest(".p-dt .c-check");
    if (!cb) return;
    const dt = cb.closest(".p-dt");
    if (cb.closest("thead")) dt.querySelectorAll("tbody .c-check").forEach((b) => (b.checked = cb.checked));
    syncSel(dt);
  });
  document.addEventListener("keydown", (e) => {
    const m = e.target.closest?.(".p-rowmenu");
    if (m && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const items = [...m.querySelectorAll(".c-mi")], i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
    }
    if (e.key === "Escape") { const open = document.querySelector(".p-rowmenu:not([hidden])"); if (open) { closeMenus(); open._from?.focus(); } }
  });
  document.querySelectorAll(".p-dt").forEach(syncSel);
})();

/* ---- popover-dialog ---- */
(() => {
  // The Filter sessions button opens and closes its popover; Escape closes it and returns focus.
  function togglePop(trig, open) {
    const pop = document.getElementById(trig.getAttribute("aria-controls"));
    if (!pop) return;
    open = open ?? pop.hidden;
    const was = !pop.hidden;
    pop.hidden = !open;
    trig.setAttribute("aria-expanded", String(open));
    if (open && !was) window.MOTION.unfold(pop, [...pop.children]);   // unfolds like every popout
    if (open) pop.querySelector("input, button")?.focus();
  }
  document.addEventListener("click", (e) => {
    const pt = e.target.closest(".p-pop-trig");
    if (pt) { togglePop(pt); return; }
    const pc = e.target.closest("[data-pop-close]");
    if (pc) { const t = document.querySelector(`[aria-controls="${pc.closest(".c-pop").id}"]`); if (t) { togglePop(t, false); t.focus(); } }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const pop = e.target.closest?.(".c-pop") || document.querySelector(".p-popwrap .c-pop:not([hidden])");
    if (pop && !pop.hidden) { const t = document.querySelector(`[aria-controls="${pop.id}"]`); if (t) { togglePop(t, false); t.focus(); } }
  });
})();

/* ---- form ---- */
(() => {
  // Check the fields on submit and fill the error summary; its links move focus to their fields.
  function validate(form) {
    const items = [];
    form.querySelectorAll("[data-rule]").forEach((f) => {
      const v = f.value.trim(), rule = f.dataset.rule;
      const bad = rule === "required" ? v.length === 0 : rule === "number" ? !/^\d+(\.\d{1,2})?$/.test(v) : false;
      const err = document.getElementById(f.id + "-err");
      f.classList.toggle("err", bad);
      f.setAttribute("aria-invalid", String(bad));
      if (err) err.hidden = !bad;
      if (bad) items.push([f.id, f.dataset.msg]);
    });
    const sum = form.querySelector(".c-errsum");
    if (!sum) return;
    sum.hidden = items.length === 0;
    if (items.length) {
      sum.querySelector("b span").textContent = items.length === 1 ? "Fix 1 field" : `Fix ${items.length} fields`;
      sum.querySelector("ul").innerHTML = items.map(([id, m]) => `<li><a href="#${id}" data-field="${id}">${m}</a></li>`).join("");
      sum.focus();
    } else {
      const done = form.querySelector(".p-form-done");
      if (done) done.hidden = false;
    }
  }
  document.addEventListener("click", (e) => {
    const el = e.target.closest(".c-errsum a[data-field]");
    if (el) { e.preventDefault(); document.getElementById(el.dataset.field)?.focus(); return; }
    const sub = e.target.closest("[data-validate]");
    if (sub) { e.preventDefault(); validate(sub.closest("form")); }
  });
})();

/* ---- chart ---- */
(() => {
  // Exact value on hover and focus; the arrow keys move between values.
  function showTip(el) {
    const ch = el.closest(".p-chart"), tip = ch.querySelector(".p-ctip");
    if (!tip) return;
    tip.textContent = el.dataset.tip;
    tip.hidden = false;
    const c = ch.getBoundingClientRect(), r = el.getBoundingClientRect();
    let x = r.left - c.left + r.width / 2 - tip.offsetWidth / 2;
    x = Math.max(4, Math.min(x, c.width - tip.offsetWidth - 4));
    tip.style.left = x + "px";
    tip.style.top = r.top - c.top - tip.offsetHeight - 6 + "px";
  }
  function hideTip(el) { const t = el.closest(".p-chart")?.querySelector(".p-ctip"); if (t) t.hidden = true; }
  document.addEventListener("mouseover", (e) => { const el = e.target.closest?.(".p-chart [data-tip]"); if (el) showTip(el); });
  document.addEventListener("mouseout", (e) => { const el = e.target.closest?.(".p-chart [data-tip]"); if (el && document.activeElement !== el) hideTip(el); });
  document.addEventListener("focusin", (e) => { const el = e.target.closest?.(".p-chart [data-tip]"); if (el) showTip(el); });
  document.addEventListener("focusout", (e) => { const el = e.target.closest?.(".p-chart [data-tip]"); if (el) hideTip(el); });
  document.addEventListener("keydown", (e) => {
    const el = e.target.closest?.(".p-chart [data-tip]");
    if (!el) return;
    const all = [...el.closest("svg").querySelectorAll("[data-tip]")], i = all.indexOf(el);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = all[(i + step + all.length) % all.length];
    all.forEach((x) => x.setAttribute("tabindex", x === n ? "0" : "-1"));
    n.focus();
  });
})();

/* ---- panel ---- */
(() => {
  // Up and Down move between section headers. The close button closes the side pane and the main area takes its
  // width; Show details brings it back. Rerun tests runs the tests check again.
  const ICON = (id) => `<svg class="ic sm" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const STATUS = (kind, id, word) => `<span class="c-status ${kind}">${ICON(id)}${word}</span>`;
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { const side = e.target.closest?.(".p-split .p-pside"); if (side) { e.preventDefault(); pane(side.closest(".p-split"), false); } return; }
    const h = e.target.closest?.(".p-panel .c-sec-head");
    if (!h || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return;
    const all = [...h.closest(".p-panel").querySelectorAll(".c-sec-head")];
    const next = all[all.indexOf(h) + (e.key === "ArrowDown" ? 1 : -1)];
    if (next) { e.preventDefault(); next.focus(); }
  });
  // The pane slides out to its edge and then the main area widens at once; it comes back the same way and its
  // contents arrive once it is in place (motion.js).
  function pane(win, open) {
    const side = win.querySelector(":scope > .p-pside"), M = window.MOTION;
    const set = () => {
      win.classList.toggle("closed", !open);
      win.querySelectorAll(":scope > .c-handle, :scope > .p-pside").forEach((el) => (el.hidden = !open));
      const show = win.querySelector("[data-pn-show]");
      show.hidden = open;
      (open ? win.querySelector("[data-pn-close]") : show).focus();
    };
    if (open) { set(); M.pane(side, true, { parts: [...side.querySelectorAll(".p-panel-head, .c-sec-head, .c-sec[data-open] .c-line, .p-panel-acts")] }); return; }
    setTimeout(set, M.pane(side, false));
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".p-split [data-pn-close]");
    if (c) { pane(c.closest(".p-split"), false); return; }
    const s = e.target.closest(".p-split [data-pn-show]");
    if (s) { pane(s.closest(".p-split"), true); return; }
    const r = e.target.closest("[data-pn-rerun]");
    if (!r || r.classList.contains("loading")) return;
    const pn = r.closest(".p-panel"), tests = [...pn.querySelectorAll(".c-line")].find((l) => l.textContent.startsWith("tests"));
    const end = pn.querySelector(".c-sec-head .end");
    if (!tests) return;
    r.classList.add("loading"); r.setAttribute("aria-busy", "true");
    // mike-keep: ts-html-sink the HTML is a fixed template in this file built from string literals; no part comes from the page, the URL or input
    tests.querySelector(".c-status").outerHTML = STATUS("info", "running", "Running");
    // mike-keep: ts-html-sink the HTML is a fixed template in this file built from string literals; no part comes from the page, the URL or input
    if (end) end.innerHTML = STATUS("info", "running", "1 running");
    setTimeout(() => {
      // mike-keep: ts-html-sink the HTML is a fixed template in this file built from string literals; no part comes from the page, the URL or input
      tests.querySelector(".c-status").outerHTML = STATUS("success", "ok", "Passed");
      // mike-keep: ts-html-sink the HTML is a fixed template in this file built from string literals; no part comes from the page, the URL or input
      if (end) end.innerHTML = STATUS("success", "ok", "All passed");
      r.classList.remove("loading"); r.removeAttribute("aria-busy");
    }, 1800);
  });
})();

/* ---- messages ---- */
(() => {
  // Pause, Restart capture and Raise budget report their result in a toast at the lower right; the banner and
  // the callout leave when what they report ends. A toast with no action leaves after the toast time, counted from
  // when it is first seen and held while the pointer or focus is on it; the close button and Escape close one at once.
  // When a focused toast or link goes, focus goes back to the fleet's button. A banner or callout that left comes
  // back when its result toast leaves, so the drawing can be run again.
  const root = getComputedStyle(document.documentElement);
  const ms = (name) => parseFloat(root.getPropertyValue(name)) || 0;
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const move = (name) => (window.D ? window.D(name) : still() ? 0 : ms(name));      // a movement: none under reduced motion
  const fade = (name) => (window.FADE ? window.FADE(name) : ms(still() ? "--d-state" : name));  // opacity alone
  const ICON = (id, sm) => `<svg class="ic${sm ? " sm" : ""}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const CLOSE = (about) => `<button class="c-btn quiet icon sm" aria-label="Close message about ${about}" data-msg-close>${ICON("close")}</button>`;
  const TOAST = {
    paused: `<div class="c-toast success" role="status">${ICON("ok")}<span>Fleet docker-kit paused.</span><a href="#messages" data-msg-resume>Resume</a>${CLOSE("docker-kit")}</div>`,
    running: `<div class="c-toast success" role="status">${ICON("ok")}<span>Fleet docker-kit is running again.</span><span></span>${CLOSE("docker-kit")}</div>`,
    restarted: `<div class="c-toast success" role="status">${ICON("ok")}<span>Capture restarted on deus.</span><span></span>${CLOSE("capture")}</div>`,
    raised: `<div class="c-toast success" role="status">${ICON("ok")}<span>Budget for docker-kit raised to $50.</span><span></span>${CLOSE("the budget")}</div>`,
  };
  const home = (win) => win.querySelector("[data-msg-demo]");
  function leave(t) {
    if (!t || t._gone) return;
    t._gone = true; clearTimeout(t._timer);
    const win = t.closest(".p-win");
    if (t._restore) { t._restore(); t._restore = null; }
    if (t.contains(document.activeElement)) home(win)?.focus();
    window.MOTION.edge(t, false).finished.then(() => t.remove());
  }
  function arm(t) {
    if (t.querySelector("a")) return;  // a toast with an action stays until it is acted on or closed
    const start = () => { clearTimeout(t._timer); t._timer = setTimeout(() => leave(t), ms("--d-toast")); };
    t.addEventListener("mouseenter", () => clearTimeout(t._timer));
    t.addEventListener("mouseleave", () => { if (!t.contains(document.activeElement)) start(); });
    t.addEventListener("focusin", () => clearTimeout(t._timer));
    t.addEventListener("focusout", (e) => { if (!t.contains(e.relatedTarget)) start(); });
    // The time runs from when the toast is first seen.
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); start(); } });
    io.observe(t);
  }
  function show(win, kind) {
    const at = win.querySelector(".p-toast-at");
    const hadFocus = at.contains(document.activeElement);
    at.querySelectorAll(".c-toast").forEach((t) => { clearTimeout(t._timer); if (t._restore) t._restore(); t.remove(); });   // a new toast replaces the one on screen
    // mike-keep: ts-html-sink the HTML is a fixed template in this file built from string literals; no part comes from the page, the URL or input
    at.insertAdjacentHTML("beforeend", TOAST[kind]);
    const t = at.lastElementChild;
    if (hadFocus) home(win)?.focus();
    window.MOTION.edge(t, true);
    arm(t);
    return t;
  }
  function setPaused(win, paused) {
    const b = home(win);
    b.textContent = paused ? "Resume" : "Pause";
    b.dataset.paused = String(paused);
    win.querySelectorAll("[data-msg-st]").forEach((td) => {
      const s = td.querySelector(".c-status.info, .c-status.p-was-running");
      if (!s) return;
      // mike-keep: ts-html-sink the HTML is a fixed template in this file built from string literals; no part comes from the page, the URL or input
      s.outerHTML = paused ? `<span class="c-status neutral p-was-running">${ICON("wait", 1)}Paused</span>` : `<span class="c-status info">${ICON("running", 1)}Running</span>`;
    });
    show(win, paused ? "paused" : "running");
  }
  // The banner or callout closes its height, so what is below slides up, as the expand pattern does in reverse.
  function drop(el, win, kind) {
    const parent = el.parentElement, next = el.nextSibling;
    if (el.contains(document.activeElement)) home(win)?.focus();
    window.MOTION.collapse(el, false).finished.then(() => {
      el.remove();
      const t = show(win, kind);
      t._restore = () => { parent.insertBefore(el, next); window.MOTION.collapse(el, true); };
    });
  }
  document.addEventListener("click", (e) => {
    const d = e.target.closest("[data-msg-demo]");
    if (d) { setPaused(d.closest(".p-win"), d.dataset.paused !== "true"); return; }
    const r = e.target.closest("[data-msg-resume]");
    if (r) { e.preventDefault(); setPaused(r.closest(".p-win"), false); return; }
    const rs = e.target.closest("[data-msg-restart]");
    if (rs) { e.preventDefault(); drop(rs.closest(".c-banner"), rs.closest(".p-win"), "restarted"); return; }
    const rb = e.target.closest("[data-msg-raise]");
    if (rb) { e.preventDefault(); drop(rb.closest(".c-msg"), rb.closest(".p-win"), "raised"); return; }
    const c = e.target.closest(".p-toast-at [data-msg-close]");
    if (c) leave(c.closest(".c-toast"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const t = e.target.closest?.(".p-toast-at .c-toast");
    if (t) leave(t);
  });
  document.querySelectorAll(".p-toast-at .c-toast").forEach(arm);
})();

/* ---- nav-bar ---- */
(() => {
  // A group label opens and closes its group of items.
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button.c-nav-group[aria-expanded]");
    if (!b) return;
    const box = document.getElementById(b.getAttribute("aria-controls")), open = b.getAttribute("aria-expanded") !== "true";
    if (!box) return;
    // A group opens and closes the way a section does (motion.js): its items arrive as it opens.
    b.setAttribute("aria-expanded", String(open));
    const t = window.MOTION.grow(box, open, { rows: open ? [...box.children] : [] });
    setTimeout(() => { if (b.getAttribute("aria-expanded") === String(open)) { box.hidden = !open; box.style.height = ""; } }, t);
  });
})();
