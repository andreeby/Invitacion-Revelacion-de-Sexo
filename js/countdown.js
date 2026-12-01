function initCountdown() {
  const target = eventDate().getTime();
  const wrap = $(".countdown-wrap");
  const panel = $(".cd-panel");
  const box = $("#countdown");
  const msg = $("#cdMsg");
  const C = 2 * Math.PI * 44;                       // circunferencia del anillo (r = 44)

  // max = valor con el que el anillo se ve lleno (los días muestran el último mes)
  const units = {
    d: { el: $("#cdDays"),  max: 30 },
    h: { el: $("#cdHours"), max: 24 },
    m: { el: $("#cdMins"),  max: 60 },
    s: { el: $("#cdSecs"),  max: 60 }
  };
  $$(".cd-unit").forEach((u) => { units[u.dataset.unit].fg = $(".cd-ring__fg", u); });

  function bump(el) {
    el.classList.remove("tick");
    void el.offsetWidth;                            // reinicia la animación
    el.classList.add("tick");
  }

  function set(key, value) {
    const u = units[key];
    const txt = pad2(value);
    if (u.el.textContent !== txt) { u.el.textContent = txt; bump(u.el); }
    const frac = Math.min(value / u.max, 1);
    const offset = C * (1 - frac);
    // Cuando el anillo "se reinicia" (ej. de 0 a 59 seg) salta sin animar hacia atrás
    if (u.frac != null && frac > u.frac + 0.0001) {
      u.fg.style.transition = "none";
      u.fg.style.strokeDashoffset = offset;
      void u.fg.getBoundingClientRect();
      u.fg.style.transition = "";
    } else {
      u.fg.style.strokeDashoffset = offset;
    }
    u.frac = frac;
  }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      box.hidden = true;
      msg.hidden = false;
      wrap.classList.remove("is-urgent");
      wrap.classList.add("is-done");
      clearInterval(timer);
      if (typeof launchConfetti === "function") launchConfetti(msg);
      return;
    }
    const s = Math.floor(diff / 1000);
    set("d", Math.floor(s / 86400));
    set("h", Math.floor((s % 86400) / 3600));
    set("m", Math.floor((s % 3600) / 60));
    set("s", s % 60);
    wrap.classList.toggle("is-urgent", diff < 86400000);   // el último día brilla
  }

  const timer = setInterval(tick, 1000);
  tick();
  setTimeout(() => panel.classList.add("is-live"), 1900);  // tras la entrada suave, los anillos fluyen cada segundo
}