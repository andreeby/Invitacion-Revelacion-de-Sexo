/* Animación del sobre (reutilizada de la antigua revelación).
   Se usa al confirmar asistencia: el sobre se abre y aparece la tarjeta de agradecimiento. */
function playEnvelope(stage, onResult) {
  const t = (ms) => (prefersReducedMotion() ? 0 : ms);
  stage.classList.remove("is-opening", "is-out", "is-color", "is-result");
  void stage.offsetWidth;                                   // reinicia la animación si ya se había reproducido
  stage.classList.add("is-opening");                        // se abre el sobre
  setTimeout(() => stage.classList.add("is-out"), t(800));  // la tarjeta sale
  setTimeout(() => stage.classList.add("is-color"), t(1800));
  setTimeout(() => {
    stage.classList.add("is-result");                       // aparece el mensaje
    if (onResult) onResult();
  }, t(3400));
}
