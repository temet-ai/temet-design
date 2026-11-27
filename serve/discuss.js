// Discuss panel and live reload for `temet-design serve`. Loaded only by the local server.
(() => {
  const S = sessionStorage, targets = new Map();
  let version = null, current = null, shown = "";

  const panel = document.createElement("aside");
  panel.className = "dz-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Discuss this section");
  // mike-keep: ts-html-sink fixed markup written once from this file; no value from outside it
  panel.innerHTML = `
    <header class="dz-head">
      <div class="dz-where"><span class="dz-page"></span><b class="dz-section"></b><a class="dz-link"></a></div>
      <button type="button" class="c-btn quiet icon sm dz-close" aria-label="Close"><svg class="ic" aria-hidden="true"><use href="#i-close"/></svg></button>
    </header>
    <div class="dz-thread" aria-live="polite"></div>
    <p class="dz-error" hidden></p>
    <form class="dz-form">
      <p class="dz-quote" hidden></p>
      <label class="vh" for="dz-text">Message</label>
      <textarea id="dz-text" class="c-input dz-text" rows="4" placeholder="Ask, or say what to change"></textarea>
      <div class="dz-actions"><span class="dz-hint">Ctrl+Enter sends</span><button type="submit" class="c-btn primary sm">Send to Claude</button></div>
    </form>`;
  document.body.append(panel);

  const build = document.createElement("div");
  build.className = "dz-build";
  build.hidden = true;
  build.setAttribute("role", "status");
  const buildLead = document.createElement("b");
  buildLead.textContent = "Build failed. The page shows the last good build. ";
  const buildText = document.createElement("span");
  build.append(buildLead, buildText);
  document.body.append(build);

  const $ = (sel) => panel.querySelector(sel);
  const text = $(".dz-text");

  function selectionIn(scope) {
    const s = getSelection();
    if (!s || s.isCollapsed || !s.anchorNode || !scope.contains(s.anchorNode)) return "";
    return s.toString().trim().slice(0, 1500);
  }

  function addButton(heading, anchor, page, section, scope) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "c-btn quiet sm dz-btn";
    b.dataset.anchor = anchor;
    b.setAttribute("aria-label", "Discuss " + (section === "Whole page" ? page : page + ", " + section));
    const label = document.createElement("span");
    label.textContent = "Discuss";
    const n = document.createElement("span");
    n.className = "dz-n";
    b.append(label, n);
    let picked = "";
    b.addEventListener("mousedown", () => { picked = selectionIn(scope); });
    b.addEventListener("click", () => open({ ...targets.get(anchor), quote: picked || selectionIn(scope) }));
    heading.classList.add("dz-h");
    heading.append(b);
    targets.set(anchor, { anchor, page, section, scope });
  }

  document.querySelectorAll(".pg").forEach((pg) => {
    const h1 = pg.querySelector(":scope > h1");
    const page = h1 ? h1.textContent.trim() : pg.dataset.page;
    if (h1) addButton(h1, pg.dataset.page, page, "Whole page", pg);
    pg.querySelectorAll("section[id]").forEach((sec) => {
      const h2 = sec.querySelector(":scope > h2");
      if (h2) addButton(h2, sec.id, page, sec.dataset.toc || h2.textContent.trim(), sec);
      sec.querySelectorAll("h3[id]").forEach((h3) => addButton(h3, h3.id, page, (sec.dataset.toc || "") + " › " + (h3.querySelector(".hd") || h3).textContent.trim(), sec));
    });
  });

  function open(t) {
    current = t;
    document.querySelectorAll(".dz-current").forEach((x) => x.classList.remove("dz-current"));
    if (t.scope.tagName === "SECTION") t.scope.classList.add("dz-current");
    $(".dz-page").textContent = t.page;
    $(".dz-section").textContent = t.section;
    const link = $(".dz-link");
    link.href = "#" + t.anchor;
    link.textContent = location.origin + "/#" + t.anchor;
    const q = $(".dz-quote");
    q.hidden = !t.quote;
    q.textContent = t.quote ? "“" + t.quote + "”" : "";
    panel.hidden = false;
    document.body.classList.add("dz-on");
    shown = "";
    S.setItem("dz-open", JSON.stringify({ anchor: t.anchor, quote: t.quote || "" }));
    text.value = S.getItem("dz-draft:" + t.anchor) || "";
    loadThread();
    text.focus();
  }

  function close() {
    panel.hidden = true;
    current = null;
    document.body.classList.remove("dz-on");
    document.querySelectorAll(".dz-current").forEach((x) => x.classList.remove("dz-current"));
    S.removeItem("dz-open");
  }

  function line(cls, value) {
    const p = document.createElement("p");
    p.className = cls;
    p.textContent = value;
    return p;
  }

  async function loadThread() {
    if (!current) return;
    const th = await (await fetch("/__thread?anchor=" + encodeURIComponent(current.anchor))).json();
    const key = JSON.stringify(th.messages);
    if (key === shown) return;
    shown = key;
    const box = $(".dz-thread");
    box.replaceChildren();
    if (!th.messages.length) box.append(line("dz-empty", "No messages about this section yet."));
    for (const m of th.messages) {
      const d = document.createElement("div");
      d.className = "dz-msg " + m.role;
      d.append(line("dz-who", (m.role === "you" ? "You" : "Claude") + " · " + m.at));
      if (m.quote) d.append(line("dz-q", "“" + m.quote + "”"));
      d.append(line("dz-t", m.text));
      if (m.role === "you" && (m.state === "queued" || m.state === "working")) {
        const w = document.createElement("div");
        w.className = "dz-wait";
        w.append(line("", m.state === "working" ? "Claude is working on this" : "Waiting for the message before it"), document.createElement("i"));
        d.append(w);
      }
      if (m.state === "error") d.append(line("dz-err", "Not answered: " + (m.error || "unknown error")));
      box.append(d);
    }
    box.scrollTop = box.scrollHeight;
  }

  $(".dz-close").addEventListener("click", close);
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  text.addEventListener("input", () => { if (current) S.setItem("dz-draft:" + current.anchor, text.value); });
  text.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) $(".dz-form").requestSubmit(); });
  $(".dz-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = text.value.trim();
    if (!msg || !current) return;
    const send = $(".dz-form [type=submit]");
    const err = $(".dz-error");
    send.disabled = true;
    err.hidden = true;
    try {
      const r = await fetch("/__discuss", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ anchor: current.anchor, page: current.page, section: current.section, text: msg,
          quote: current.quote || "", sectionText: (current.scope.innerText || "").slice(0, 6000) }),
      });
      if (!r.ok) throw new Error((await r.json()).error || String(r.status));
      text.value = "";
      S.removeItem("dz-draft:" + current.anchor);
      current.quote = "";
      $(".dz-quote").hidden = true;
      shown = "";
      await loadThread();
    } catch (x) {
      err.textContent = "Not sent: " + x.message;
      err.hidden = false;
    } finally {
      send.disabled = false;
    }
  });

  async function poll() {
    let s;
    try { s = await (await fetch("/__state")).json(); } catch { return; }
    if (version === null) version = s.version;
    else if (s.version !== version && !s.error) {
      S.setItem("dz-scroll", String(scrollY));
      location.reload();
      return;
    }
    build.hidden = !s.error;
    if (s.error) buildText.textContent = s.error.split("\n").slice(-3).join(" ");
    document.querySelectorAll(".dz-btn").forEach((b) => {
      const n = s.counts[b.dataset.anchor] || 0;
      b.querySelector(".dz-n").textContent = n ? String(n) : "";
      b.classList.toggle("has", n > 0);
    });
    if (current) loadThread();
  }
  setInterval(poll, 1500);
  poll();

  const saved = JSON.parse(S.getItem("dz-open") || "null");
  if (saved && targets.has(saved.anchor)) open({ ...targets.get(saved.anchor), quote: saved.quote });
  const y = S.getItem("dz-scroll");
  if (y !== null) {
    S.removeItem("dz-scroll");
    requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, Number(y))));
  }
})();
