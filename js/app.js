/* Логика сайта. Тексты менять не здесь, а в content.js */
(() => {
  const app = document.getElementById("app");
  const root = document.documentElement;

  if (typeof SITE === "undefined") {
    app.innerHTML = `<p class="broken">В файле content.js опечатка, поэтому страница не открылась. Проверь последнее изменение: скорее всего, пропала кавычка или запятая.</p>`;
    return;
  }

  /* ---------- помощники ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // [что-то в скобках] подсвечиваем: это место ещё не заполнено
  const txt = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="blank">$1</span>');
  const paras = (s) => String(s ?? "").trim().split(/\n\s*\n/).map((p) => `<p>${txt(p.trim())}</p>`).join("");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const TILT = [-4, 3, -2, 5, -5, 2, 4, -3];
  let shot = 0;
  const picture = (p) => `
    <span class="pic" data-photo="${esc(p.photo)}">
      <span class="empty"><b>Здесь должно находиться фото</b><small>${esc(p.photo)}.jpg</small></span>
    </span>`;
  const polaroid = (p, cls = "") => `
    <figure class="polaroid ${cls}" style="--tilt:${TILT[shot++ % TILT.length]}deg">
      ${picture(p)}<figcaption>${txt(p.caption)}</figcaption>
    </figure>`;
  const stack = (photos) => `<div class="stack n${(photos || []).length}">${(photos || []).map((p) => polaroid(p)).join("")}</div>`;
  const nextLink = (href, label) => `<p class="next"><a class="btn" href="${href}">${txt(label)}</a></p>`;
  const head = (d) => `<header class="head"><h1>${txt(d.title)}</h1><p>${txt(d.intro)}</p></header>`;

  /* Ищем фото с разными расширениями; если его нет, остаётся пустая рамка */
  const EXT = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
  function loadPhotos(scope) {
    scope.querySelectorAll("[data-photo]").forEach((box) => {
      const name = box.dataset.photo;
      const list = /\.\w{3,4}$/.test(name) ? [name] : EXT.map((e) => `${name}.${e}`);
      const alt = box.parentElement.querySelector("figcaption, .cap")?.textContent || "Семейное фото";
      const attempt = (i) => {
        if (i >= list.length) return;
        const img = new Image();
        img.alt = alt;
        img.onerror = () => attempt(i + 1);
        img.onload = () => box.replaceChildren(img);
        img.src = "photos/" + encodeURIComponent(list[i]);
      };
      attempt(0);
    });
  }

  /* ---------- страницы ---------- */
  const houseScene = () => `
    <svg class="scene" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8fb"/><stop offset="1" stop-color="#a9bce6"/></linearGradient>
        <radialGradient id="glow"><stop offset="0" stop-color="#ffcf73" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf73" stop-opacity="0"/></radialGradient>
        <clipPath id="w1"><rect x="652" y="236" width="84" height="80" rx="6"/></clipPath>
        <clipPath id="w2"><rect x="864" y="236" width="84" height="80" rx="6"/></clipPath>
        <clipPath id="w3"><circle cx="800" cy="138" r="32"/></clipPath>
      </defs>
      <path d="M0 270 Q200 170 430 240 T860 210 T1250 220 T1600 200 V400 H0Z" fill="#33437f"/>
      <path d="M0 320 Q260 230 560 290 T1120 270 T1600 290 V400 H0Z" fill="#5066a8"/>
      <g fill="#24356a"><path d="M300 300l34-96 34 96zM350 306l26-72 26 72zM1230 292l34-100 34 100zM1180 300l24-66 24 66zM120 300l30-84 30 84zM1440 296l30-88 30 88z"/></g>
      <circle class="lamp" cx="800" cy="262" r="255" fill="url(#glow)"/>
      <path d="M0 356 Q400 300 800 338 T1600 340 V400 H0Z" fill="url(#snow)"/>

      <g class="smoke" fill="none" stroke="#c9d5f5" stroke-width="14" stroke-linecap="round" opacity=".5"><path d="M922 66 q-16 -18 0 -34 q16 -16 2 -32"/></g>
      <rect x="902" y="70" width="40" height="80" fill="#8c3a3d"/><rect x="896" y="62" width="52" height="16" rx="7" fill="#eef3ff"/>
      <path d="M620 190 H980 V356 H620Z" fill="#b5483f"/><path d="M900 190 H980 V356 H880Z" fill="#98382f"/>
      <path d="M620 214h360M620 330h360" stroke="#8c332c" stroke-width="3" opacity=".6"/>
      <path d="M690 196 L800 76 L910 196Z" fill="#c4554a"/>
      <path d="M590 206 L800 34 L1010 206 Q998 222 980 212 L800 74 L620 212 Q602 222 590 206Z" fill="#eef3ff"/>
      <path d="M800 34 L1010 206 Q998 222 980 212 L800 74Z" fill="#c5d3f4"/>

      <g class="win"><rect x="652" y="236" width="84" height="80" rx="6"/><rect x="864" y="236" width="84" height="80" rx="6"/><circle cx="800" cy="138" r="32"/></g>
      <g class="inside">
        <g clip-path="url(#w1)">${FAMILY.bust("papa", 678, 446, 0.46)}${FAMILY.bust("mama", 712, 440, 0.44)}</g>
        <g clip-path="url(#w2)">${FAMILY.bust("grandma", 884, 414, 0.42)}${FAMILY.bust("adiya", 926, 400, 0.42)}</g>
        <g clip-path="url(#w3)">${FAMILY.bust("zangar", 787, 240, 0.38)}${FAMILY.bust("sagi", 816, 220, 0.36)}</g>
      </g>
      <g fill="none" stroke="#f7eadb" stroke-width="6"><rect x="652" y="236" width="84" height="80" rx="6"/><rect x="864" y="236" width="84" height="80" rx="6"/><circle cx="800" cy="138" r="32"/></g>
      <path d="M646 318h96M858 318h96" stroke="#eef3ff" stroke-width="11" stroke-linecap="round"/>
      <path d="M768 356 V256 q0 -30 32 -30 q32 0 32 30 V356Z" fill="#2c5a4b"/><path d="M768 356 V256 q0 -30 32 -30 q32 0 32 30 V356" fill="none" stroke="#f7eadb" stroke-width="6"/>
      <circle cx="800" cy="272" r="15" fill="none" stroke="#6da06a" stroke-width="8"/><path d="M792 288 l8 -5 8 5 v9 l-8 -5 -8 5z" fill="#ffd27a"/>
      <circle cx="822" cy="308" r="4" fill="#ffd27a"/>
      <path d="M740 360 Q800 344 860 360 L884 400 H716Z" fill="#f4f7ff"/>

      <g><path d="M530 366 v-24" stroke="#5d3b2c" stroke-width="14"/><path d="M530 176 L574 252 H556 L590 304 H568 L606 352 H454 L492 304 H470 L504 252 H486Z" fill="#2c6a55"/><path d="M530 176 L574 252 H556 L590 304 H568 L606 352 H540Z" fill="#235644"/>
        <path d="M530 156 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2z" fill="#ffd27a"/>
        <g class="bulbs"><circle cx="516" cy="236" r="6"/><circle cx="546" cy="252" r="6"/><circle cx="506" cy="284" r="6"/><circle cx="540" cy="298" r="6"/><circle cx="572" cy="322" r="6"/><circle cx="490" cy="332" r="6"/><circle cx="526" cy="336" r="6"/></g></g>

      <g><circle cx="1066" cy="332" r="34" fill="#f4f7ff"/><path d="M1066 298a34 34 0 0 1 0 68 40 40 0 0 0 0-68z" fill="#c5d3f4"/><circle cx="1066" cy="282" r="24" fill="#f4f7ff"/>
        <path d="M1044 298 q22 14 44 0" stroke="#c23a4b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M1080 302 l6 26" stroke="#c23a4b" stroke-width="10" stroke-linecap="round"/>
        <circle cx="1058" cy="278" r="3" fill="#2b1d1a"/><circle cx="1074" cy="278" r="3" fill="#2b1d1a"/><path d="M1066 283 l-18 5 18 3z" fill="#f28c28"/><path d="M1048 262 h36 M1054 262 v-20 h24 v20" stroke="#2c3654" stroke-width="7" fill="#2c3654" stroke-linecap="round"/></g>
      <g transform="translate(618 372)"><circle cx="0" cy="0" r="12" fill="#f28c28"/><circle cx="22" cy="3" r="12" fill="#e67a16"/><circle cx="10" cy="-14" r="12" fill="#ff9f43"/><path d="M10 -26 q8 -9 14 -3 q-6 7 -14 3z" fill="#3e8a5a"/></g>
    </svg>`;

  const rope = (photos) => `
    <div class="rope"><svg class="rope-line" aria-hidden="true"></svg>${photos.map((p) => `<div class="hang"><i class="peg"></i>${polaroid(p)}</div>`).join("")}</div>`;

  const pages = {
    home: { wall: "night", html: (d = SITE.home) => {
      const half = Math.ceil(d.photos.length / 2);
      return `
      <section class="home">
        <canvas class="snowfall" aria-hidden="true"></canvas>
        <div class="ropes a">${rope(d.photos.slice(0, half))}</div>
        <div class="hello">
          <h1>${txt(d.title)}</h1>
          <p>${txt(d.text)}</p>
          <button class="btn light" type="button">${txt(d.button)}</button>
          <a class="btn go" href="#/history">${txt(d.next)}</a>
        </div>
        <div class="ropes b">${rope(d.photos.slice(half))}</div>
        ${houseScene()}
      </section>`; } },

    history: { wall: "green", html: (d = SITE.history) => `
      ${head(d)}
      <div class="story">${d.chapters.map((c) => `
        <article class="chapter">
          <div class="words"><h2>${txt(c.title)}</h2><p class="when">${txt(c.when)}</p>${paras(c.text)}</div>
          ${stack(c.photos)}
        </article>`).join("")}</div>
      ${nextLink("#/memories", d.nextLabel)}` },

    memories: { wall: "blue", html: (d = SITE.memories) => `
      ${head(d)}<p class="hint">${txt(d.hint)}</p>
      <div class="wall">${d.items.map((m, i) => `
        <button class="flip" type="button" aria-expanded="false" style="--tilt:${TILT[i % TILT.length]}deg">
          <span class="flip-in">
            <span class="polaroid front">${picture(m)}<span class="cap">${txt(m.caption)}</span></span>
            <span class="polaroid back" aria-hidden="true"><b>${txt(m.caption)}</b><small>${txt(m.when)}</small><span>${txt(m.text)}</span></span>
          </span>
        </button>`).join("")}</div>
      ${nextLink("#/becoming", d.nextLabel)}` },

    becoming: { wall: "yellow", html: (d = SITE.becoming) => `
      ${head(d)}
      <div class="lessons">${d.lessons.map((l) => `
        <article class="lesson">
          <h2>${txt(l.who)}<span>${txt(l.lesson)}</span></h2>
          <div class="words">${paras(l.text)}</div>
          ${stack(l.photos)}
        </article>`).join("")}</div>
      <article class="now"><div class="words"><h2>${txt(d.now.title)}</h2>${paras(d.now.text)}</div>${stack(d.now.photos)}</article>
      ${nextLink("#/juniors", d.nextLabel)}` },

    juniors: { wall: "berry", html: (d = SITE.juniors) => `
      ${head(d)}
      ${d.people.map((p) => `
        <article class="person ${esc(p.id)}"><div class="person-in">
          <div class="figure">${FAMILY.one(p.id, 306)}</div>
          <div class="words">
            <h2>${txt(p.name)}</h2><p class="when">${txt(p.role)}</p>
            ${paras(p.about)}
            <h3>${txt(d.labels.wish)}</h3>${paras(p.wish)}
            <h3>${txt(d.labels.thanks)}</h3>${paras(p.thanks)}
          </div>
          ${stack(p.photos)}
        </div></article>`).join("")}
      ${nextLink("#/letter", d.nextLabel)}` },

    letter: { wall: "night", html: (d = SITE.letter) => `
      <section class="post">
        <header class="head"><h1>${txt(d.title)}</h1></header>
        <div class="env-wrap">
          <button class="env" type="button" aria-expanded="false" aria-controls="sheet">
            <span class="env-back"></span><span class="env-paper"></span><span class="env-front"></span><span class="env-flap"></span>
            <span class="env-seal"></span><span class="env-to">${txt(d.to)}</span>
          </button>
          <p class="hint">${txt(d.hint)}</p>
        </div>
        <article class="sheet" id="sheet" tabindex="-1" hidden>
          <h2>${txt(d.greeting)}</h2>
          ${paras(d.text)}
          <p class="sign">${txt(d.signature)}</p>
          ${stack(d.photos)}
          <button class="btn fold" type="button">${txt(d.close)}</button>
        </article>
      </section>` },
  };

  /* ---------- гирлянда: рисуем нить и подвешиваем к ней снимки ---------- */
  const COLORS = ["#ffd27a", "#ff7d5c", "#7fd6a4", "#8cc4ff", "#ff9fb8"];
  function drawRopes() {
    app.querySelectorAll(".rope").forEach((r) => {
      const w = r.clientWidth, sag = Math.min(46, w * 0.09), top = 14;
      if (!w) return;
      const y = (x) => top + sag * 4 * (x / w) * (1 - x / w);
      const n = Math.max(6, Math.round(w / 46));
      const svg = r.querySelector(".rope-line");
      svg.setAttribute("viewBox", `0 0 ${w} ${sag + 60}`);
      svg.style.height = sag + 60 + "px";
      svg.innerHTML = `<path d="M0 ${top} Q${w / 2} ${top + sag * 2} ${w} ${top}" fill="none" stroke="#0d1533" stroke-width="3"/>` +
        Array.from({ length: n }, (_, i) => {
          const x = (w * (i + 0.5)) / n;
          return `<g class="bulb" style="--c:${COLORS[i % COLORS.length]};--d:${(i % 5) * 0.5}s"><circle class="halo" cx="${x}" cy="${y(x) + 14}" r="15"/><rect x="${x - 3}" y="${y(x) - 1}" width="6" height="8" fill="#0d1533"/><ellipse class="glass" cx="${x}" cy="${y(x) + 14}" rx="6" ry="8.500"/></g>`;
        }).join("");
      r.querySelectorAll(".hang").forEach((h) => {
        h.style.marginTop = y(h.offsetLeft + h.offsetWidth / 2) + "px";
      });
    });
  }

  /* ---------- снег на входной странице ---------- */
  let snowStop = null;
  function snow() {
    snowStop?.(); snowStop = null;
    const c = app.querySelector(".snowfall");
    if (!c) return;
    const g = c.getContext("2d");
    let w, h, flakes = [], raf = 0, quiet = null;
    const size = () => {
      const k = Math.min(devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      const t = app.querySelector(".hello"); // над текстом снег почти прозрачный, чтобы не мешал читать
      quiet = { l: t.offsetLeft, r: t.offsetLeft + t.offsetWidth, t: t.offsetTop, b: t.offsetTop + t.offsetHeight };
      c.width = w * k; c.height = h * k; g.setTransform(k, 0, 0, k, 0, 0);
      flakes = Array.from({ length: Math.min(110, Math.round((w * h) / 9000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.4, v: 0.25 + Math.random() * 0.7, p: Math.random() * 6 }));
      paint();
    };
    const paint = () => {
      g.clearRect(0, 0, w, h); g.fillStyle = "#fff";
      for (const f of flakes) { const over = f.x > quiet.l && f.x < quiet.r && f.y > quiet.t && f.y < quiet.b; g.globalAlpha = over ? 0.16 : 0.35 + f.r / 5; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill(); }
    };
    const tick = () => {
      for (const f of flakes) { f.y += f.v; f.p += 0.012; f.x += Math.sin(f.p) * 0.3; if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; } }
      paint(); raf = requestAnimationFrame(tick);
    };
    size(); addEventListener("resize", size);
    if (!calm) tick();
    snowStop = () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }

  /* ---------- музыка ---------- */
  const M = SITE.music, btn = document.querySelector(".sound"), label = btn.querySelector(".sound-label");
  const start = Number(M.startAt) || 0, volume = Math.min(1, Math.max(0, Number(M.volume ?? 1)));
  const audio = new Audio();
  audio.preload = "auto";
  audio.src = `${M.file}#t=${start}`;
  let wanted = false, missing = false, fade = 0;

  const toStart = () => { if (audio.currentTime < start - 0.5) { try { audio.currentTime = start; } catch {} } };
  audio.addEventListener("loadedmetadata", toStart);
  audio.addEventListener("ended", () => { audio.currentTime = start; audio.play().catch(() => {}); });
  audio.addEventListener("error", () => { missing = true; paintSound(); });
  ["play", "pause"].forEach((e) => audio.addEventListener(e, () => paintSound()));

  function paintSound() {
    const on = !audio.paused && !missing;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on);
    label.textContent = missing ? "Добавь песню: " + M.file : "Музыка";
  }
  async function play() {
    if (missing) return false;
    toStart(); audio.volume = 0;
    try { await audio.play(); } catch { return false; }
    wanted = true;
    clearInterval(fade);
    fade = setInterval(() => {
      audio.volume = Math.min(volume, audio.volume + 0.03);
      if (audio.volume >= volume) clearInterval(fade);
    }, 60);
    return true;
  }
  const lightUp = () => root.classList.add("lit");

  btn.addEventListener("click", (e) => {
    e.stopPropagation(); lightUp(); document.removeEventListener("click", firstTouch);
    if (audio.paused) play(); else { wanted = false; audio.pause(); }
  });
  // Браузеры не дают включать звук без касания, поэтому ловим самое первое.
  const firstTouch = () => { lightUp(); play(); };
  document.addEventListener("click", firstTouch, { once: true });
  // Если браузер всё же разрешает автозапуск, песня начнётся сразу.
  play().then((ok) => { if (ok) { lightUp(); document.removeEventListener("click", firstTouch); } });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) audio.pause(); else if (wanted) audio.play().catch(() => {});
  });

  /* ---------- нажатия внутри страниц ---------- */
  app.addEventListener("click", (e) => {
    const flip = e.target.closest(".flip");
    if (flip) {
      const open = flip.classList.toggle("open");
      flip.setAttribute("aria-expanded", open);
      flip.querySelector(".front").setAttribute("aria-hidden", open);
      flip.querySelector(".back").setAttribute("aria-hidden", !open);
    }
    const env = e.target.closest(".env"), fold = e.target.closest(".fold");
    const post = app.querySelector(".post"), sheet = app.querySelector(".sheet");
    if (env && !post.classList.contains("opening")) {
      post.classList.add("opening");
      env.setAttribute("aria-expanded", "true");
      setTimeout(() => {
        if (!post.isConnected) return;
        post.classList.add("open"); sheet.hidden = false;
        sheet.focus({ preventScroll: true });
        scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      }, calm ? 0 : 1300);
    }
    if (fold) {
      post.classList.remove("opening", "open"); sheet.hidden = true;
      const again = app.querySelector(".env");
      again.setAttribute("aria-expanded", "false");
      scrollTo(0, 0); again.focus({ preventScroll: true });
    }
  });

  /* ---------- переходы между страницами ---------- */
  function route(first) {
    const key = location.hash.replace(/^#\/?/, "") || "home";
    const name = Object.hasOwn(pages, key) ? key : "home";
    shot = 0;
    document.body.dataset.wall = pages[name].wall;
    document.body.dataset.page = name;
    app.innerHTML = `<div class="page">${pages[name].html()}</div>`;
    document.title = name === "home" ? "Моей семье" : `${SITE[name].title} · Моей семье`;
    document.querySelector(".top-home").hidden = name === "home";
    document.querySelectorAll(".nav a").forEach((a) => {
      if (a.getAttribute("href") === "#/" + name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    loadPhotos(app); drawRopes(); snow();
    if (first !== true) { scrollTo(0, 0); app.focus({ preventScroll: true }); }
  }
  addEventListener("hashchange", route);
  addEventListener("resize", drawRopes);
  route(true);
})();
