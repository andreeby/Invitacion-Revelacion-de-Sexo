function initAudio() {
  const cfg = invitationConfig.audio;
  const dock = $("#music");
  const btn = $("#musicBtn");
  const bar = $("#musicBar");
  $("#musicTitle").textContent = cfg.title;

  let audio = null;

  function setState(playing) {
    dock.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
  }

  function ensure() {
    if (audio) return audio;
    audio = new Audio(cfg.src);
    audio.loop = true;
    audio.preload = "auto";
    audio.addEventListener("timeupdate", () => {
      if (audio.duration) bar.style.width = (audio.currentTime / audio.duration) * 100 + "%";
    });
    audio.addEventListener("play", () => setState(true));
    audio.addEventListener("pause", () => setState(false));
    audio.addEventListener("error", () => setState(false));
    return audio;
  }

  function play() { ensure().play().catch(() => setState(false)); }

  btn.addEventListener("click", () => {
    const a = ensure();
    a.paused ? play() : a.pause();
  });

  // Se llama solo desde el clic en "Abrir invitación" (interacción del usuario)
  let started = false;
  window.playInvitationMusic = () => { if (!started) { started = true; play(); } };
}

