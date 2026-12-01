/* El método de envío está aislado aquí: cambia invitationConfig.rsvp.method
   (o reescribe submitRSVP) sin tocar la interfaz. */
function buildRSVPMessage(data) {
  const bring = invitationConfig.bring[data.vote];
  if (data.attend === "no") {
    return `¡Hola! Soy ${data.name}. Lamentablemente no podré asistir.` +
      (data.vote ? ` Mi voto es ${data.vote.toUpperCase()}.` : "");
  }
  return `¡Hola! Soy ${data.name}. Confirmo que sí asistiré y mi voto es ${data.vote.toUpperCase()}.` +
    (bring ? ` Llevaré ${bring}.` : "");
}

async function submitRSVP(data) {
  const cfg = invitationConfig.rsvp;

  if (cfg.method === "googleSheets") {
    // Google Apps Script / Formspree / otro endpoint
    await fetch(cfg.endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, fecha: new Date().toISOString() })
    });
    return;
  }

  // WhatsApp (por defecto)
  const text = encodeURIComponent(buildRSVPMessage(data));
  const base = cfg.whatsappNumber ? `https://wa.me/${cfg.whatsappNumber}` : "https://wa.me/";
  window.open(`${base}?text=${text}`, "_blank", "noopener");
}

function initRSVP() {
  const form = $("#rsvpForm");
  const status = $("#rsvpStatus");
  const note = $("#bringNote");
  const btn = $("#rsvpBtn");

  $$('input[name="vote"]', form).forEach((r) => {
    r.addEventListener("change", () => {
      const item = invitationConfig.bring[r.value];
      note.textContent = `Si crees que será ${r.value}, ¡lleva ${item}!`;
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.classList.remove("is-error");
    const data = {
      name: form.elements.name.value.trim(),
      attend: (form.querySelector('input[name="attend"]:checked') || {}).value,
      vote: (form.querySelector('input[name="vote"]:checked') || {}).value
    };
    if (!data.name) { return fail("Escribe tu nombre, por favor.", form.elements.name); }
    if (!data.attend) { return fail("Cuéntanos si nos acompañarás."); }
    if (data.attend === "si" && !data.vote) { return fail("Elige tu voto: Team Niño o Team Niña."); }

    btn.disabled = true;
    try {
      await submitRSVP(data);
      status.textContent = "";
      showThanks(data);
    } catch (err) {
      fail("No pudimos enviar tu respuesta. Inténtalo de nuevo.");
    } finally {
      btn.disabled = false;
    }
  });

  function showThanks(data) {
    const msg = invitationConfig.thanks[data.attend] || invitationConfig.thanks.si;
    const box = $("#thanks");
    const stage = $("#thanksStage");
    $("#thanksTitle").textContent = data.attend === "si" ? `¡Gracias, ${data.name}!` : msg.title;
    $("#thanksMsg").textContent = msg.text;
    box.hidden = false;
    box.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
    playEnvelope(stage, () => spawnPaperBits(box, 16));
  }

  function fail(msg, focusEl) {
    status.textContent = msg;
    status.classList.add("is-error");
    if (focusEl) focusEl.focus();
  }
}

