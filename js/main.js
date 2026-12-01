/* =========================================================
   CONFIGURACIÓN CENTRAL — edita solo este bloque por evento
   ========================================================= */
const invitationConfig = {
  parents: { mother: "Yilmary", father: "Leiner" },

  event: {
    date: "2026-12-12",
    time: "15:00",
    durationHours: 3,
    name: "Revelación de sexo",
    location: "Hotel Las Lomas",
    address: "Hotel Las Lomas 5 estrella, Av. Los Próceres (Vía Jají, Mérida, Venezuela)",
    mapQuery: "Hotel Las Lomas 5 estrella",   // se usa en Waze (y como respaldo del mapa)
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d32319317.2269405!2d-110.23062780000002!3d8.573951899999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e647de19561d403%3A0x1d3f669f1b488823!2sHotel%20Las%20Lomas%205%20estrella!5e0!3m2!1ses!2ses!4v1796144483518!5m2!1ses!2ses",
    mapLink: "https://maps.app.goo.gl/hMYLnam3iEdZSm3RA"
  },

  ultrasound: {
    date: "Una de nuestras consultas, siempre con ganas de verte.",      // puedes poner la fecha real, ej: "Consulta · 14 de octubre"
    text: "Con cada consulta te sentíamos más cerca. Esta imagen guarda uno de esos instantes en los que supimos que nuestra vida iba a cambiar para siempre."
  },

  bring: { "niño": "productos de higiene", "niña": "pañales" },

  gifts: {
    items: [
      "Pañales",
      "Productos de higiene para el bebé",
      "Ropita de tonos neutros",
      "Chuches para los antojitos de la mamá",
      "Y recuerda, si quieres brindar con nosotros, trae tu bebida!"
    ],
    note: "Tu detalle será recibido con muchísimo cariño.",
    link: "",                              // opcional: enlace externo a una lista
    linkLabel: "Abrir lista"
  },

  rsvp: {
    method: "whatsapp",                    // "whatsapp" | "googleSheets"
    whatsappNumber: "584247257156",        // ⚠️ temporal — cambia por el definitivo antes de publicar
    endpoint: ""                           // URL de Google Apps Script / Formspree
  },

  audio: { src: "assets/audio/cancion.mp3", title: "Nuestra canción" },

  thanks: {
    si: { title: "¡Gracias por confirmar!", text: "Te esperamos con muchísimo cariño." },
    no: { title: "Te vamos a extrañar", text: "Gracias por avisarnos, ¡un abrazo grande!" }
  }
};

/* ============ Utilidades ============ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const pad2 = (n) => String(n).padStart(2, "0");
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getByPath = (obj, path) => path.split(".").reduce((a, k) => (a == null ? a : a[k]), obj);

function eventDate() {
  const [y, m, d] = invitationConfig.event.date.split("-").map(Number);
  const [h, min] = invitationConfig.event.time.split(":").map(Number);
  return new Date(y, m - 1, d, h, min, 0);
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function mapsUrl() {
  const e = invitationConfig.event;
  return e.mapLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(e.mapQuery);
}
function wazeUrl() { return "https://waze.com/ul?q=" + encodeURIComponent(invitationConfig.event.mapQuery) + "&navigate=yes"; }
function mapEmbedUrl() {
  const e = invitationConfig.event;
  return e.mapEmbed || "https://www.google.com/maps?q=" + encodeURIComponent(e.mapQuery) + "&output=embed";
}

/* ============ Textos desde la configuración ============ */
function initBindings() {
  $$("[data-cfg]").forEach((el) => {
    const v = getByPath(invitationConfig, el.dataset.cfg);
    if (v != null) el.textContent = v;
  });
  const d = eventDate();
  const formats = {
    dateLong: () => cap(new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d)),
    dateShort: () => `${pad2(d.getDate())} · ${pad2(d.getMonth() + 1)} · ${d.getFullYear()}`,
    time: () => new Intl.DateTimeFormat("es", { hour: "numeric", minute: "2-digit", hour12: true }).format(d)
  };
  $$("[data-fmt]").forEach((el) => { const f = formats[el.dataset.fmt]; if (f) el.textContent = f(); });

  $("#mapFrame").src = mapEmbedUrl();
  $("#mapsLink").href = mapsUrl();
  $("#wazeLink").href = wazeUrl();
}

/* ============ Aparición progresiva ============ */
function initScrollFx() {
  const items = $$(".fx");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  items.forEach((el) => io.observe(el));
}

/* ============ Partículas de papel ============ */
function spawnPaperBits(root, n = 16, colors = ["#EFE8DC", "#DFD3C3", "#FFFFFF", "#B8B8B8"]) {
  if (prefersReducedMotion()) return;
  const layer = document.createElement("div");
  layer.className = "bits";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < n; i++) {
    const b = document.createElement("i");
    b.style.cssText = `left:${Math.random() * 100}%;--dx:${Math.random() * 80 - 40}px;--rot:${Math.random() * 360}deg;--dur:${3.2 + Math.random() * 2.4}s;--delay:${Math.random() * 0.8}s;background:${colors[i % colors.length]};width:${6 + Math.random() * 7}px;height:${8 + Math.random() * 8}px`;
    layer.appendChild(b);
  }
  root.appendChild(layer);
  setTimeout(() => layer.remove(), 7500);
}

/* ============ Portada / sobre ============ */
function initCover() {
  const btn = $("#openBtn");
  const env = $("#envelope");
  // Mientras la portada esté cerrada se oculta el resto. Si el JS falla, la página queda visible.
  document.body.classList.add("is-locked");
  btn.addEventListener("click", () => {
    if (env.classList.contains("is-open")) return;
    env.classList.add("is-open");
    btn.disabled = true;
    try {
      if (window.playInvitationMusic) window.playInvitationMusic();   // tras interacción del usuario
      spawnPaperBits($("#portada"), 14);
    } catch (e) { console.error(e); }
    const unlock = () => {
      document.body.classList.remove("is-locked");
      $("#carta").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    };
    setTimeout(unlock, prefersReducedMotion() ? 0 : 1100);
  });
}

/* ============ Confeti (canvas, sin librerías) ============ */
function launchConfetti(origin) {
  if (prefersReducedMotion()) return;
  const canvas = document.createElement("canvas");
  canvas.className = "confetti";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = (canvas.width = Math.round(window.innerWidth * dpr));
  const H = (canvas.height = Math.round(window.innerHeight * dpr));

  const colors = ["#F4C6CF", "#E8B4BE", "#BFD9EC", "#9CC4E0", "#CFE8DC", "#F3DFA6", "#EFE8DC", "#FFFFFF"];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rad = (d) => (d * Math.PI) / 180;
  const pieces = [];

  function burst(x, y, count, a0, a1, v0, v1) {
    for (let i = 0; i < count; i++) {
      const a = rad(rnd(a0, a1));
      const v = rnd(v0, v1) * dpr;
      pieces.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
        w: rnd(6, 11) * dpr, h: rnd(9, 16) * dpr,
        rot: rnd(0, Math.PI * 2), vr: rnd(-0.28, 0.28),
        wob: rnd(0, Math.PI * 2), vw: rnd(0.1, 0.28),
        round: Math.random() < 0.28, color: colors[(Math.random() * colors.length) | 0],
        life: 0, max: rnd(150, 230)
      });
    }
  }

  const r = origin ? origin.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const ox = (r.left + r.width / 2) * dpr;
  const oy = (r.top + r.height * 0.45) * dpr;

  burst(ox, oy, 110, -150, -30, 7, 17);                       // explosión desde la ecografía
  setTimeout(() => {                                          // cañones laterales
    burst(0, H * 0.78, 45, -80, -35, 12, 22);
    burst(W, H * 0.78, 45, -145, -100, 12, 22);
  }, 260);

  const g = 0.3 * dpr;
  let raf;
  (function frame() {
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of pieces) {
      p.life++;
      if (p.life > p.max || p.y > H + 40) continue;
      alive++;
      p.vx *= 0.985; p.vy = p.vy * 0.985 + g;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.wob += p.vw;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (p.max - p.life) / 40);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.wob));
      ctx.fillStyle = p.color;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (alive || p0()) raf = requestAnimationFrame(frame);
    else canvas.remove();
  })();
  function p0() { return pieces.length < 150; }                // espera a que salgan los cañones laterales
  setTimeout(() => { cancelAnimationFrame(raf); canvas.remove(); }, 6500);
}

/* ============ Fotos de los padres (arrastrables) ============ */
function initPhotos() {
  const wrap = $(".scrap");
  if (!wrap) return;
  const hint = $("#scrapHint");
  const cards = $$(".polaroid", wrap);
  let zTop = 10;

  const pos = (c) => ({ x: parseFloat(c.dataset.x) || 0, y: parseFloat(c.dataset.y) || 0 });
  const place = (c, x, y) => { c.dataset.x = x; c.dataset.y = y; c.style.setProperty("--x", x + "px"); c.style.setProperty("--y", y + "px"); };
  function bringFront(c) {
    cards.forEach((o) => o.classList.remove("is-top"));
    c.classList.add("is-top");
    c.style.zIndex = ++zTop;
    if (hint) hint.classList.add("is-used");
  }

  cards.forEach((card) => {
    let drag = null;

    card.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const start = pos(card);
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: start.x, oy: start.y, moved: false, rect: card.getBoundingClientRect(), box: wrap.getBoundingClientRect() };
      bringFront(card);
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      let dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved && Math.hypot(dx, dy) < 4) return;
      if (!drag.moved) { drag.moved = true; card.classList.add("is-drag"); }
      const padX = 16, padY = 28;                                   // cuánto pueden salirse del área
      dx = Math.min(Math.max(dx, drag.box.left - padX - drag.rect.left), drag.box.right + padX - drag.rect.right);
      dy = Math.min(Math.max(dy, drag.box.top - padY - drag.rect.top), drag.box.bottom + padY - drag.rect.bottom);
      place(card, drag.ox + dx, drag.oy + dy);
    });

    const end = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      card.classList.remove("is-drag");
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);

    // Teclado: Enter/Espacio la trae al frente, flechas la mueven
    card.addEventListener("keydown", (e) => {
      const step = 14, { x, y } = pos(card);
      const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bringFront(card); }
      else if (moves[e.key]) { e.preventDefault(); bringFront(card); place(card, x + moves[e.key][0], y + moves[e.key][1]); }
    });
  });
}

/* ============ Ecografía ============ */
function initEco() {
  const card = $("#ecoCard");
  card.addEventListener("click", () => {
    const open = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", String(!open));
    if (!open) setTimeout(() => launchConfetti(card), prefersReducedMotion() ? 0 : 350);   // confeti al revelar la foto
  });
}

/* ============ Mesa de regalos (modal configurable) ============ */
function initGifts() {
  const dlg = $("#giftsDialog");
  const body = $("#giftsBody");
  const g = invitationConfig.gifts;

  const ul = document.createElement("ul");
  g.items.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
  body.appendChild(ul);
  if (g.note) { const p = document.createElement("p"); p.textContent = g.note; body.appendChild(p); }
  if (g.link) {
    const a = document.createElement("a");
    a.className = "btn"; a.href = g.link; a.target = "_blank"; a.rel = "noopener"; a.textContent = g.linkLabel || "Abrir";
    a.style.margin = "16px 8px 0 0";
    body.appendChild(a);
  }
  $("#giftsBtn").addEventListener("click", () => (dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", "")));
  $("#giftsClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

/* ============ Arranque ============ */
// Cada bloque se ejecuta por separado: si uno falla, el resto sigue funcionando.
document.addEventListener("DOMContentLoaded", () => {
  [initBindings, initScrollFx, initPhotos, initEco, initGifts, initAudio, initCountdown, initCalendar, initRSVP, initCover]
    .forEach((fn) => { try { fn(); } catch (e) { console.error(fn.name, e); } });
});