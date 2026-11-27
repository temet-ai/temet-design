// Motion demos on the Motion page. Each demo plays by itself while it is on screen, rests in its finished state, then
// plays again, until the reader pauses it. Under reduced motion a demo waits for Play. Durations and curves are read
// from the tokens, times the speed the reader picked. A demo's box keeps the height of its finished state, so the
// page below it never moves.
(() => {
  const tok = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const num = (n) => parseFloat(tok(n)) || 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const HOVER = "linear-gradient(var(--layer-hover), var(--layer-hover))";
  const PRESSED = "linear-gradient(var(--layer-pressed), var(--layer-pressed))";
  const DEMOS = {};

  // One run of one demo. t() is a token duration at the chosen speed; at() runs a step that many ms from now.
  function begin(demo, k) {
    const timers = [];
    demo._stop = () => {
      timers.forEach(clearTimeout);
      demo.getAnimations({ subtree: true }).forEach((a) => { if (!(a instanceof CSSAnimation) && !(a instanceof CSSTransition)) a.cancel(); });
    };
    return { k, t: (n) => num(n) * k, at: (ms, fn) => timers.push(setTimeout(fn, ms)) };
  }
  // A script of steps: wait() moves the clock on, then() runs a step at the current time, now is the length so far.
  function script(R) {
    let now = 0;
    return { wait(ms) { now += ms; }, then(fn) { R.at(now, fn); }, get now() { return now; } };
  }
  const ani = (el, from, to, duration, easing, more = {}) => el.animate([from, to], { duration, easing, ...more });
  const press = (el, R) => { el.classList.add("is-pressed"); R.at(R.t("--d-state"), () => el.classList.remove("is-pressed")); };

  // The drawn pointer: on() is a point on an element, away() a resting place in the box's lower corner.
  function pointer(demo, R) {
    const box = demo.querySelector(".demo-box"), p = box.querySelector(".f-ptr");
    const tr = (xy) => `translate(${xy[0]}px, ${xy[1]}px)`;
    const on = (el, fx = 0.5, fy = 0.6) => {
      const b = box.getBoundingClientRect(), r = el.getBoundingClientRect();
      return [r.left - b.left + r.width * fx, r.top - b.top + r.height * fy];
    };
    const away = () => [box.clientWidth - 3 * num("--f-ptr"), box.clientHeight - 2 * num("--f-ptr")];
    const at = demo._ptr || away();
    p.style.transform = tr(at);
    return {
      on, away,
      set(xy) { demo._ptr = xy; p.style.transform = tr(xy); },
      go(xy) {
        const from = demo._ptr || away();
        demo._ptr = xy; p.style.transform = tr(xy);
        if (R) ani(p, { transform: tr(from) }, { transform: tr(xy) }, R.t("--d-stage"), tok("--ease-state"));
      },
    };
  }

  // The movements come from motion.js: the same functions the working components on every page call. A demo only
  // sets the speed and draws the pointer.
  const M = window.MOTION;
  const setSec = (sec, open, R, rows = true) => M.section(sec, open, { k: R.k, rows });
  const openNow = (sec) => {
    sec.setAttribute("data-open", ""); sec.querySelector(".c-sec-head").setAttribute("aria-expanded", "true");
    sec.querySelector(".c-sec-body").style.height = "auto";
  };
  const unfold = (menu, R, dur) => M.unfold(menu, [...menu.querySelectorAll(".c-mi")], { k: R.k, dur });

  // Build-up of one area. how: "order" (the system's build-up), "wrong" (the don't: rows before their area) or
  // "reduced" (everything at once, as under reduced motion).
  function buildUp(box, R, how) {
    const lead = R.t("--d-small"), rows = [...box.querySelectorAll(".f-bu-head, .f-bu-body > *")];
    if (how === "reduced") { ani(box, { opacity: 0 }, { opacity: 0 }, lead); return lead; }
    if (how === "wrong") {
      const body = rows.slice(1), cs = getComputedStyle(box);
      const after = M.arrive(body, { k: R.k, start: lead });
      ani(box, { borderColor: "transparent", backgroundColor: "transparent" }, { borderColor: cs.borderColor, backgroundColor: cs.backgroundColor },
        R.t("--d-panel"), tok("--ease-out"), { delay: after, fill: "backwards" });
      return M.arrive([rows[0]], { k: R.k, start: after + R.t("--d-panel") });
    }
    return M.buildUp(box, { k: R.k, lead, rows });
  }
  const buildRest = (box) => { box.querySelector(":scope > svg.m-draw")?.remove(); box.style.borderColor = ""; };

  // A timeline: a line sweeps the axis in time and each bar fills over its own length.
  function sweep(tl, R) {
    const lead = R.t("--d-small"), total = +tl.dataset.total * R.k, tr = tl.querySelector(".tr");
    let ph = tl.querySelector(".f-ph");
    if (!ph) { ph = document.createElement("span"); ph.className = "f-ph"; ph.innerHTML = "<b></b>"; tl.appendChild(ph); }
    const axis = tl.querySelector(".ax");
    Object.assign(ph.style, { left: tr.offsetLeft + "px", width: tr.offsetWidth + "px", top: "0px", height: axis.offsetTop + axis.offsetHeight + "px" });
    ani(ph.firstChild, { transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${tr.offsetWidth}px)`, opacity: 1 }, total, "linear", { delay: lead });
    tl.querySelectorAll(".tr > i").forEach((b) => ani(b, { transform: "scaleX(0)" }, { transform: "scaleX(1)" }, +b.dataset.d * R.k, "linear", { delay: lead + +b.dataset.s * R.k, fill: "backwards" }));
    return lead + total;
  }

  // Waiting: the bar fills, one line arrives per finished step, and the count rises with them.
  function fillWait(el, R) {
    const bar = el.querySelector(".c-progress-fill"), count = el.querySelector(".c-prog-head .val");
    const lines = [...el.querySelectorAll(".f-wait-lines > *")], n = lines.length, step = R.t("--d-stage");
    const say = (i) => { count.textContent = `${i} of ${n} checks`; };
    lines.forEach((l) => (l.style.visibility = "hidden")); bar.style.width = "0%"; say(0);
    lines.forEach((l, i) => R.at(step * (i + 1), () => {
      l.style.visibility = "";
      M.show(l, { k: R.k });
      bar.style.width = ((i + 1) / n) * 100 + "%"; say(i + 1);
    }));
    return step * n + R.t("--d-small");
  }
  const waitRest = (el) => {
    const lines = [...el.querySelectorAll(".f-wait-lines > *")];
    lines.forEach((l) => (l.style.visibility = ""));
    el.querySelector(".c-progress-fill").style.width = "100%";
    el.querySelector(".c-prog-head .val").textContent = `${lines.length} of ${lines.length} checks`;
  };

  // ----- The demos: run() plays one pass and returns its length; rest() puts the finished state back. -----
  DEMOS.buildup = {
    run: (d, R) => Math.max(...[...d.querySelectorAll(".f-bu")].map((b) => buildUp(b, R, "order"))),
    rest: (d) => d.querySelectorAll(".f-bu").forEach(buildRest),
  };
  DEMOS.reduced = {
    run: (d, R) => Math.max(...[...d.querySelectorAll(".f-bu")].map((b) => buildUp(b, R, b.closest("[data-reduced]") ? "reduced" : "order"))),
    rest: DEMOS.buildup.rest,
  };
  DEMOS["dd-build"] = {
    run: (d, R) => Math.max(...[...d.querySelectorAll(".f-bu")].map((b) => buildUp(b, R, b.closest("[data-order=wrong]") ? "wrong" : "order"))),
    rest: DEMOS.buildup.rest,
  };

  DEMOS.timing = { run: (d, R) => Math.max(...[...d.querySelectorAll(".f-tl")].map((t) => sweep(t, R))), rest: () => {} };
  DEMOS["buildup-tl"] = DEMOS.timing;

  DEMOS.curves = {
    run: (d, R) => {
      const lead = R.t("--d-small"), T = R.t("--f-curve-run");
      d.querySelectorAll(".f-cv").forEach((cv) => {
        const ease = tok(cv.dataset.ease), o = { delay: lead, fill: "backwards" };
        ani(cv.querySelector(".f-cx"), { transform: "translateX(0)" }, { transform: "translateX(100%)" }, T, "linear", o);
        ani(cv.querySelector(".f-cy"), { transform: "translateY(0)" }, { transform: "translateY(-100%)" }, T, ease, o);
        ani(cv.querySelector(".f-cmove"), { transform: "translateX(0)" }, { transform: "translateX(100%)" }, T, ease, o);
      });
      return lead + T;
    },
    rest: () => {},
  };

  // A section closes and opens again under the pointer.
  DEMOS.expand = {
    run: (d, R) => {
      const sec = d.querySelector(".f-target-sec"), head = sec.querySelector(".c-sec-head"), ptr = pointer(d, R), s = script(R);
      s.then(() => ptr.go(ptr.on(head, 0.25))); s.wait(R.t("--d-stage") + R.t("--d-state"));
      s.then(() => { press(head, R); setSec(sec, false, R); }); s.wait(R.t("--d-small") + 2 * R.t("--d-stage"));
      s.then(() => { press(head, R); setSec(sec, true, R); }); s.wait(R.t("--d-panel") + 2 * R.t("--d-stagger") + R.t("--d-stage"));
      s.then(() => ptr.go(ptr.away())); s.wait(R.t("--d-stage"));
      return s.now;
    },
    rest: (d) => { openNow(d.querySelector(".f-target-sec")); pointer(d).set(pointer(d).away()); },
  };

  // A second click while the section closes reverses it from where it is.
  DEMOS.interrupt = {
    run: (d, R) => {
      const sec = d.querySelector(".f-target-sec"), head = sec.querySelector(".c-sec-head"), ptr = pointer(d, R), s = script(R);
      s.then(() => ptr.go(ptr.on(head, 0.25))); s.wait(R.t("--d-stage") + R.t("--d-state"));
      s.then(() => { press(head, R); setSec(sec, false, R); }); s.wait(R.t("--d-small") * 0.5);
      s.then(() => { press(head, R); setSec(sec, true, R, false); }); s.wait(R.t("--d-panel") + R.t("--d-stage"));
      s.then(() => ptr.go(ptr.away())); s.wait(R.t("--d-stage"));
      return s.now;
    },
    rest: DEMOS.expand.rest,
  };

  const arriveRows = (els, R, start) => M.arrive(els, { k: R.k, start });

  // A side pane in the real window: closed with its close button, opened again from a row. The main area narrows and
  // widens at once; once the pane is in place, its head and sections arrive one after another.
  DEMOS.pane = {
    run: (d, R) => {
      const win = d.querySelector(".f-mo-win"), pane = win.querySelector(".f-lay-r-pane"), close = pane.querySelector(".f-lay-push");
      const row = win.querySelector(".f-lay-r-main tbody tr"), ptr = pointer(d, R), s = script(R);
      s.then(() => ptr.go(ptr.on(close))); s.wait(R.t("--d-stage") + R.t("--d-state"));
      s.then(() => { press(close, R); M.pane(pane, false, { k: R.k }); });
      s.wait(R.t("--d-small"));
      s.then(() => { win.classList.add("f-mo-closed"); row.classList.remove("sel"); pane.getAnimations().forEach((a) => a.cancel()); }); s.wait(R.t("--d-stage"));
      s.then(() => ptr.go(ptr.on(row.querySelector("a") || row, 0.4))); s.wait(R.t("--d-stage") + R.t("--d-state"));
      s.then(() => {
        row.classList.add("sel"); win.classList.remove("f-mo-closed");
        M.pane(pane, true, { k: R.k, parts: [...pane.querySelectorAll(".f-lay-pane-head, .c-sec-head, .c-sec[data-open] .c-line")] });
      });
      s.wait(R.t("--d-panel") + 6 * R.t("--d-stagger") + R.t("--d-small") + R.t("--d-stage"));
      s.then(() => ptr.go(ptr.away())); s.wait(R.t("--d-stage"));
      return s.now;
    },
    rest: (d) => {
      const win = d.querySelector(".f-mo-win");
      win.classList.remove("f-mo-closed"); win.querySelector(".f-lay-r-pane").getAnimations().forEach((a) => a.cancel());
      win.querySelectorAll(".f-lay-r-main tbody tr").forEach((r, i) => r.classList.toggle("sel", i === 0));
      pointer(d).set(pointer(d).away());
    },
  };

  // Menu: an item is chosen and the menu closes; the button is clicked and the menu unfolds again.
  DEMOS.menu = {
    run: (d, R) => {
      const btn = d.querySelector(".f-menu-btn"), menu = d.querySelector(".f-menu-pos"), item = menu.querySelector(".c-mi");
      const ptr = pointer(d, R), s = script(R);
      s.then(() => ptr.go(ptr.on(item, 0.35))); s.wait(R.t("--d-stage"));
      s.then(() => (item.style.backgroundImage = HOVER)); s.wait(R.t("--d-stage"));
      s.then(() => (item.style.backgroundImage = PRESSED)); s.wait(R.t("--d-state"));
      s.then(() => {
        item.style.backgroundImage = ""; btn.classList.remove("is-pressed"); btn.setAttribute("aria-expanded", "false");
        M.fold(menu, { k: R.k }); menu.style.opacity = "0";
      });
      s.wait(R.t("--d-state") + 2 * R.t("--d-stage"));
      s.then(() => ptr.go(ptr.on(btn))); s.wait(R.t("--d-stage") + R.t("--d-state"));
      s.then(() => { btn.classList.add("is-pressed"); btn.setAttribute("aria-expanded", "true"); s.len = unfold(menu, R, R.t("--d-small")); });
      s.wait(R.t("--d-small") + 3 * R.t("--d-stagger") + R.t("--d-stage"));
      s.then(() => ptr.go(ptr.away())); s.wait(R.t("--d-stage"));
      return s.now;
    },
    rest: (d) => {
      const btn = d.querySelector(".f-menu-btn"), menu = d.querySelector(".f-menu-pos");
      btn.classList.add("is-pressed"); btn.setAttribute("aria-expanded", "true"); menu.style.opacity = "";
      menu.querySelectorAll(".c-mi").forEach((i) => (i.style.backgroundImage = ""));
      pointer(d).set(pointer(d).away());
    },
  };

  // Tooltip: the pointer leaves, the tooltip stays its time and goes; the pointer comes back, rests, and it shows.
  DEMOS.tooltip = {
    run: (d, R) => {
      const btn = d.querySelector(".f-tipdemo .c-btn"), tip = d.querySelector(".f-tipdemo .c-tip"), ptr = pointer(d, R), s = script(R);
      ptr.set(ptr.on(btn)); s.wait(R.t("--d-stage"));
      s.then(() => { ptr.go(ptr.away()); btn.classList.remove("is-hover"); }); s.wait(R.t("--d-tooltip-hide"));
      s.then(() => { M.hide(tip, { k: R.k }); tip.style.opacity = "0"; });
      s.wait(R.t("--d-state") + 2 * R.t("--d-stage"));
      s.then(() => ptr.go(ptr.on(btn))); s.wait(R.t("--d-stage"));
      s.then(() => btn.classList.add("is-hover")); s.wait(R.t("--d-tooltip-delay"));
      s.then(() => { tip.style.opacity = ""; M.show(tip, { k: R.k }); }); s.wait(R.t("--d-small"));
      return s.now;
    },
    rest: (d) => {
      const btn = d.querySelector(".f-tipdemo .c-btn");
      btn.classList.add("is-hover"); d.querySelector(".f-tipdemo .c-tip").style.opacity = "";
      pointer(d).set(pointer(d).on(btn));
    },
  };

  // Page change in the real window: the main area's content fades out, then the next page builds up from the top
  // (title, count, then its rows); the top bar, the nav bar and the side pane stay still.
  const PAGES = { "All sessions": { meta: "316 sessions, 4 running", only: "" }, Running: { meta: "4 sessions running", only: "Running" } };
  const navLabel = (a) => a.textContent.trim().replace(/\d+$/, "");
  function showPage(d, name) {
    const main = d.querySelector(".f-lay-r-main");
    d.querySelectorAll(".f-lay-r-nav .c-nav a").forEach((a) => (navLabel(a) === name ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    main.querySelector(".f-mo-title").textContent = name;
    main.querySelector(".f-lay-meta").textContent = PAGES[name].meta;
    main.querySelectorAll("tbody tr").forEach((tr) => (tr.style.display = !PAGES[name].only || tr.textContent.includes(PAGES[name].only) ? "" : "none"));
  }
  DEMOS.page = {
    run: (d, R) => {
      const main = d.querySelector(".f-lay-r-main"), ptr = pointer(d, R), s = script(R);
      const go = (name) => {
        const a = [...d.querySelectorAll(".f-lay-r-nav .c-nav a")].find((x) => navLabel(x) === name);
        s.then(() => ptr.go(ptr.on(a, 0.3))); s.wait(R.t("--d-stage"));
        s.then(() => {
          press(a, R);
          M.change(main, () => showPage(d, name), () => [...main.querySelectorAll(".f-lay-head-row, .f-lay-meta, thead tr, tbody tr")].filter((x) => x.style.display !== "none"), { k: R.k, at: R.at });
        });
        s.wait(R.t("--d-small") + 5 * R.t("--d-stagger") + R.t("--d-small"));
      };
      go("Running"); s.wait(4 * R.t("--d-stage")); go("All sessions");
      s.then(() => ptr.go(ptr.away())); s.wait(R.t("--d-stage"));
      return s.now;
    },
    rest: (d) => { showPage(d, "All sessions"); d.querySelector(".f-lay-r-main").style.opacity = ""; pointer(d).set(pointer(d).away()); },
  };

  // Streaming text: words arrive one at a time, each fading in where it stays; a still mark follows the last word.
  DEMOS.stream = {
    run: (d, R) => {
      const a = d.querySelector(".f-stream-a"), words = (a.dataset.text ||= a.textContent).split(" "), s = script(R);
      a.textContent = "";
      const caret = document.createElement("span"); caret.className = "f-caret"; a.appendChild(caret);
      const each = Math.max(R.t("--d-stagger"), 1);
      s.wait(R.t("--d-stage"));
      words.forEach((w, i) => {
        s.then(() => {
          const sp = document.createElement("span"); sp.textContent = (i ? " " : "") + w;
          a.insertBefore(sp, caret); ani(sp, { opacity: 0 }, { opacity: 1 }, R.t("--d-state"), tok("--ease-effects"));
        });
        // Words come in small bursts, as text arrives from a stream.
        s.wait(each * (i % 4 === 3 ? 3 : 1));
      });
      s.then(() => caret.remove()); s.wait(R.t("--d-state"));
      return s.now;
    },
    rest: (d) => { const a = d.querySelector(".f-stream-a"); if (a.dataset.text) a.textContent = a.dataset.text; },
  };

  DEMOS.wait = { run: (d, R) => fillWait(d.querySelector(".f-wait"), R), rest: (d) => waitRest(d.querySelector(".f-wait")) };
  DEMOS["dd-wait"] = { run: (d, R) => fillWait(d.querySelector(".f-wait-lines").closest(".f-wait"), R), rest: (d) => waitRest(d.querySelector(".f-wait-lines").closest(".f-wait")) };

  // Activity: the bars and icons run on their own cycle; the filling bar jumps to a new value once per cycle.
  DEMOS.activity = {
    run: (d, R) => {
      const fill = d.querySelector(".f-act-fill"), loop = num("--d-loop"), steps = [20, 35, 60, 80, 100];
      fill.style.width = "0%";
      steps.forEach((v, i) => R.at(loop * (i + 1) * R.k / 2, () => (fill.style.width = v + "%")));
      return loop * (steps.length + 1) * R.k / 2;
    },
    rest: (d) => (d.querySelector(".f-act-fill").style.width = "100%"),
  };

  // Handover: running bar, then a filling bar once the total is known, then the result where the bar was.
  DEMOS.handover = {
    run: (d, R) => {
      const bar = d.querySelector(".f-ho-bar"), done = d.querySelector(".f-ho-done"), prog = bar.querySelector(".c-progress");
      const fill = prog.querySelector(".c-progress-fill"), val = bar.querySelector(".val"), s = script(R), n = 5, step = num("--d-loop") * R.k / 2;
      bar.style.opacity = "1"; done.style.opacity = "0";
      prog.classList.add("indet"); fill.style.width = ""; val.textContent = "Starting";
      s.wait(num("--d-loop") * R.k * 1.5);
      s.then(() => { prog.classList.remove("indet"); fill.style.width = (1 / n) * 100 + "%"; val.textContent = `1 of ${n} sessions`; });
      for (let i = 2; i <= n; i++) { s.wait(step); s.then(() => { fill.style.width = (i / n) * 100 + "%"; val.textContent = `${i} of ${n} sessions`; }); }
      s.wait(R.t("--d-stage"));
      s.then(() => {
        bar.style.opacity = "0"; done.style.opacity = "1"; M.swap(bar, done, { k: R.k });
      });
      s.wait(R.t("--d-small"));
      return s.now;
    },
    rest: (d) => {
      const bar = d.querySelector(".f-ho-bar"), prog = bar.querySelector(".c-progress");
      prog.classList.remove("indet"); prog.querySelector(".c-progress-fill").style.width = "100%";
      bar.querySelector(".val").textContent = "5 of 5 sessions"; bar.style.opacity = ""; d.querySelector(".f-ho-done").style.opacity = "";
    },
  };

  // Neighbours: a spinner becomes a tick, a number goes from 91 to 100, a count rises beside a button. On the do side
  // the tick takes the spinner's square and the number keeps room for three figures; on the don't side the text jumps.
  const COUNTS = [1, 4, 9, 12, 18, 23, 31, 37, 44, 48];
  function rise(d, R, total = 48) {
    const step = R.t("--d-stage"), last = COUNTS.length - 1;
    d.querySelectorAll(".f-st-row").forEach((row) => {
      const busy = row.querySelector(".f-busy"), done = row.querySelector(".f-done");
      if (!busy) return;
      if (row.classList.contains("f-loose")) { row.classList.add("f-running"); R.at(step * last, () => row.classList.remove("f-running")); return; }
      busy.style.opacity = "1"; done.style.opacity = "0";
      R.at(step * last, () => {
        if (!R.t("--d-small")) { busy.style.opacity = ""; done.style.opacity = ""; return; }
        busy.style.opacity = ""; done.style.opacity = ""; M.swap(busy, done, { k: R.k });
      });
    });
    COUNTS.forEach((c, i) => R.at(step * i, () => {
      d.querySelectorAll(".c-progress-fill").forEach((f) => (f.style.width = (c / total) * 100 + "%"));
      d.querySelectorAll(".f-steady-n, .f-jitter-t").forEach((x) => (x.textContent = `${c} of ${total}`));
      d.querySelectorAll(".f-num, .f-num-loose").forEach((x) => (x.textContent = String(91 + i)));
    }));
    return step * last + R.t("--d-small");
  }
  const riseRest = (d) => {
    d.querySelectorAll(".f-st-row").forEach((row) => {
      row.classList.remove("f-running");
      row.querySelectorAll(".f-busy, .f-done").forEach((ic) => (ic.style.opacity = ""));
    });
    rise(d, { t: () => 0, at: (ms, fn) => fn() });
  };
  DEMOS.steady = { run: rise, rest: riseRest };

  // Do and don't: a menu unfolding at the right time and at 600 ms.
  DEMOS["dd-menu"] = {
    run: (d, R) => Math.max(...[...d.querySelectorAll(".f-ddm")].map((fig) => {
      const btn = fig.querySelector(".f-menu-btn"), menu = fig.querySelector(".f-menu-pos"), lead = R.t("--d-stage");
      const dur = fig.dataset.ms ? +fig.dataset.ms * R.k : R.t(fig.dataset.tok);
      btn.classList.remove("is-pressed"); menu.style.opacity = "0";
      R.at(lead, () => { btn.classList.add("is-pressed"); unfold(menu, R, dur); });
      return lead + dur + R.t("--d-stagger") * 2;
    })),
    rest: (d) => d.querySelectorAll(".f-ddm").forEach((fig) => { fig.querySelector(".f-menu-btn").classList.add("is-pressed"); fig.querySelector(".f-menu-pos").style.opacity = ""; }),
  };

  // Do and don't: a pane arriving on the curve for entering and on the one for leaving.
  DEMOS["dd-ease"] = {
    run: (d, R) => {
      const lead = R.t("--d-stage"), dur = R.t("--d-panel");
      d.querySelectorAll(".f-ez").forEach((ez) => ani(ez.querySelector(".f-ez-pane"), { transform: "translateX(100%)" }, { transform: "translateX(0)" },
        dur, tok(ez.dataset.ease), { delay: lead, fill: "backwards" }));
      return lead + dur;
    },
    rest: () => {},
  };

  // ----- Running the demos -----
  const state = new Map();
  const hold = () => num("--f-demo-hold");
  function label(demo, st) {
    const b = demo.querySelector("[data-toggle]");
    b.textContent = st.on ? "Pause" : "Play";
    b.setAttribute("aria-label", `${st.on ? "Pause" : "Play"} the ${b.dataset.what} demo`);
    demo.classList.toggle("f-off", !st.on);
  }
  // The box keeps the height of the finished state, measured while the demo rests in it.
  function fit(demo) {
    const box = demo.querySelector(".demo-box"), d = DEMOS[demo.dataset.demo];
    box.style.minHeight = "";
    d.rest(demo);
    if (box.offsetHeight) box.style.minHeight = box.offsetHeight + "px";
  }
  function loop(demo) {
    const st = state.get(demo), d = DEMOS[demo.dataset.demo];
    clearTimeout(st.timer);
    demo._stop?.();
    d.rest(demo);
    if (!(st.on && st.seen)) return;
    const len = d.run(demo, begin(demo, st.k));
    st.timer = setTimeout(() => loop(demo), len + hold());
  }
  function speed(demo, btn) {
    const st = state.get(demo);
    demo.querySelectorAll("[data-speed]").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-sel", on); b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1;
    });
    st.k = btn.dataset.speed === "slow" ? num("--f-slow") : 1;
    st.on = true; label(demo, st); loop(demo);
  }

  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    const st = state.get(e.target);
    if (!st || st.seen === e.isIntersecting) return;
    st.seen = e.isIntersecting;
    if (st.seen) fit(e.target);
    loop(e.target);
  }), { threshold: 0.35 });

  function setup() {
    document.querySelectorAll(".f-demo[data-demo]").forEach((demo) => {
      if (!DEMOS[demo.dataset.demo] || state.has(demo)) return;
      state.set(demo, { on: !reduce.matches, seen: false, k: demo.hasAttribute("data-slow") ? num("--f-slow") : 1, timer: 0 });
      label(demo, state.get(demo));
      seen.observe(demo);
    });
  }
  document.addEventListener("click", (e) => {
    const sp = e.target.closest?.(".f-demo [data-speed]"), tg = e.target.closest?.(".f-demo [data-toggle]");
    if (sp) speed(sp.closest(".f-demo"), sp);
    if (tg) { const demo = tg.closest(".f-demo"), st = state.get(demo); st.on = !st.on; label(demo, st); loop(demo); }
  });
  // The speed buttons are one radio group: the arrow keys move and choose.
  document.addEventListener("keydown", (e) => {
    const b = e.target.closest?.(".f-demo [data-speed]");
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!b || !step) return;
    e.preventDefault();
    const all = [...b.parentElement.querySelectorAll("[data-speed]")], n = all[(all.indexOf(b) + step + all.length) % all.length];
    n.focus(); speed(n.closest(".f-demo"), n);
  });
  reduce.addEventListener("change", () => state.forEach((st, demo) => { st.on = !reduce.matches; label(demo, st); loop(demo); }));
  let resizing = 0;
  addEventListener("resize", () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => state.forEach((st, demo) => { if (st.seen) { demo._stop?.(); fit(demo); loop(demo); } }), 200);
  });
  document.fonts.ready.then(setup);
})();
