/* global I18N, SKILLS, PROJECTS, TIMELINE, CERTS, STAR_ICONS */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root = document) => root.querySelector(sel);

/* ---------- language ---------- */
let lang = "en";

function detectLang() {
  try {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "no" || fromUrl === "en") return fromUrl;
    const saved = localStorage.getItem("lang");
    if (saved === "no" || saved === "en") return saved;
  } catch (e) {
    /* storage can be blocked, fall through */
  }
  return /^(nb|nn|no)\b/i.test(navigator.language || "") ? "no" : "en";
}

function pick(value) {
  return typeof value === "string" ? value : value[lang];
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang === "no" ? "nb" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = I18N[lang][node.dataset.i18n];
    if (value) node.textContent = value;
  });
  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });
  $("#cv-link").href = `cv/Leah_Johansen_CV_${lang.toUpperCase()}.pdf`;
  document.title =
    lang === "no"
      ? "Leah Yoimiya Johansen | Fullstack-utvikler"
      : "Leah Yoimiya Johansen | Fullstack Developer";
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    /* ignore */
  }
  renderSkills();
  renderProjects();
  renderTimeline();
  renderCerts();
  observeReveals();
}

/* ---------- renderers ---------- */
function renderSkills() {
  const grid = $("#skills-grid");
  grid.replaceChildren();
  SKILLS.forEach((group) => {
    const card = el("div", "card reveal");
    card.append(el("h3", "", pick(group.title)));
    const list = el("ul", "chips");
    group.items.forEach((item) => list.append(el("li", "", item)));
    card.append(list);
    grid.append(card);
  });
}

function linkButton(type, url) {
  const a = el("a", `link ${type}`, I18N[lang][type]);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

function projectCard(project, big) {
  const card = el("article", `card project reveal${big ? " big" : ""}`);

  const media = el("div", "media");
  if (project.img) {
    const img = el("img");
    img.src = project.img;
    img.alt = `${project.title} screenshot`;
    img.loading = "lazy";
    media.append(img);
  } else {
    media.classList.add("code");
    const code = el("pre");
    code.setAttribute("aria-hidden", "true");
    code.textContent = project.code.join("\n");
    media.append(code);
  }
  if (big) media.append(el("span", "badge", I18N[lang].featured));

  const body = el("div", "body");
  body.append(el("h3", "", project.title));
  body.append(el("p", "desc", pick(project.desc)));

  const tags = el("ul", "chips small");
  project.tags.forEach((t) => tags.append(el("li", "", t)));
  body.append(tags);

  const links = el("div", "links");
  project.links.forEach((l) => links.append(linkButton(l.type, l.url)));
  if (!project.links.length) {
    links.append(el("span", "muted", project.note === "private" ? I18N[lang].private : I18N[lang].soon));
  }
  body.append(links);

  card.append(media, body);
  return card;
}

function renderProjects() {
  const featured = $("#featured");
  const grid = $("#projects-grid");
  featured.replaceChildren();
  grid.replaceChildren();
  PROJECTS.forEach((p) => (p.featured ? featured : grid).append(projectCard(p, !!p.featured)));
}

function renderTimeline() {
  const list = $("#timeline");
  list.replaceChildren();
  TIMELINE.forEach((item) => {
    const li = el("li", "t-item reveal");
    li.append(el("span", "t-date", pick(item.date)));
    li.append(el("h3", "", pick(item.role)));
    li.append(el("p", "t-place", item.place));
    li.append(el("p", "", pick(item.text)));
    list.append(li);
  });
}

function renderCerts() {
  const list = $("#certs");
  list.replaceChildren();
  CERTS.forEach((c) => {
    const li = el("li", "reveal");
    const title = pick(c.title);
    if (c.url) {
      const a = el("a", "", title);
      a.href = c.url;
      a.target = "_blank";
      a.rel = "noopener";
      li.append(a);
    } else {
      li.append(el("strong", "", title));
    }
    li.append(el("span", "", `${c.org} · ${c.date}`));
    list.append(li);
  });
}

/* ---------- scroll reveal + progress ---------- */
let revealObserver;
function observeReveals() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  document.querySelectorAll(".reveal:not(.in)").forEach((node) => {
    if (reduceMotion) node.classList.add("in");
    else revealObserver.observe(node);
  });
}

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("#top-bar").classList.toggle("scrolled", scrollY > 30);
}

/* ---------- starfield (canvas) ---------- */
function startSky() {
  const canvas = $("#sky");
  const ctx = canvas.getContext("2d");
  let w, h, stars, shooting = null;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 5500);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.3 + 0.2,
      a: Math.random() * 0.6 + 0.2,
      s: Math.random() * 0.02 + 0.004,
      p: Math.random() * Math.PI * 2,
      depth: Math.random() * 0.5 + 0.1,
    }));
  }

  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const tw = reduceMotion ? 1 : 0.55 + 0.45 * Math.sin(t * s.s + s.p);
      const y = (s.y - scrollY * s.depth * 0.25 + h * 4) % h; // gentle parallax
      ctx.globalAlpha = s.a * tw;
      ctx.fillStyle = "#e9ecff";
      ctx.beginPath();
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduceMotion) {
      if (!shooting && Math.random() < 0.004) {
        shooting = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, life: 0 };
      }
      if (shooting) {
        shooting.life += 1;
        shooting.x -= 11;
        shooting.y += 5;
        const grad = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x + 90, shooting.y - 41);
        grad.addColorStop(0, "rgba(255,244,214,0.95)");
        grad.addColorStop(1, "rgba(255,244,214,0)");
        ctx.globalAlpha = 1 - shooting.life / 55;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shooting.x, shooting.y);
        ctx.lineTo(shooting.x + 90, shooting.y - 41);
        ctx.stroke();
        if (shooting.life > 55) shooting = null;
      }
      requestAnimationFrame(frame);
    }
  }

  resize();
  addEventListener("resize", resize);
  requestAnimationFrame(frame);
  if (reduceMotion) addEventListener("scroll", () => requestAnimationFrame(frame), { passive: true });
}

/* ---------- twinkling tech logos around the moon ---------- */
function startIcons() {
  if (reduceMotion) return;
  const field = $("#icon-field");
  setInterval(() => {
    if (document.hidden || scrollY > innerHeight) return;
    const icon = STAR_ICONS[Math.floor(Math.random() * STAR_ICONS.length)];
    const img = el("img", "star");
    img.src = icon.img;
    img.alt = "";
    const rect = field.getBoundingClientRect();
    // keep them off the centre column where the text sits on small screens
    img.style.left = `${Math.random() * (rect.width - 48)}px`;
    img.style.top = `${Math.random() * (rect.height * 0.6)}px`;
    field.append(img);
    setTimeout(() => img.remove(), 3200);
  }, 900);
}

/* ---------- init ---------- */
document.querySelectorAll(".lang button").forEach((btn) =>
  btn.addEventListener("click", () => applyLang(btn.dataset.lang))
);

const menuBtn = $("#menu-btn");
const nav = $("#nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

$("#year").textContent = new Date().getFullYear();
addEventListener("scroll", onScroll, { passive: true });
applyLang(detectLang());
onScroll();
startSky();
startIcons();
