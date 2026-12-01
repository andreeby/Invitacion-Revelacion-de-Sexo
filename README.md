# Invitación Gender Reveal · Yilmary & Leiner

HTML + CSS + JS vanilla. Estático, listo para GitHub Pages.
La revelación se hace en persona el día del evento: la web no revela nada.

## Personalizar
Todo está en `invitationConfig` (`js/main.js`):
- `event.address` y `event.mapQuery` (agrega la ciudad para que Google Maps encuentre el hotel correcto).
- `rsvp.whatsappNumber`: con código de país, sin `+` (ej. `584121234567`).
- `ultrasound.date` / `ultrasound.text`, `gifts`, `thanks`.

## Archivos que debes añadir
- `assets/images/parents/yilmary.png`, `leiner.png`, `pareja.png`
- `assets/images/ultrasound/ecografia.png`
- `assets/audio/cancion.mp3`
- Tus ilustraciones/fotos editadas (PNG con fondo transparente recomendado) en `assets/images/decor/`:
  - `portada.png` (grande, portada)
  - `carta.png` (pequeña, esquina de la carta)
  - `regalos.png` (pequeña, sección de regalos)
  - `voto-nino.png` y `voto-nina.png` (tarjetas de votación)
  - `cierre.png` (cierre, ancho ~200px)

Si falta una imagen, simplemente no se muestra; el sitio no se rompe.

## Sobre animado
`js/envelope.js` (`playEnvelope`) es la animación del sobre que antes servía para la revelación.
Ahora se abre al confirmar asistencia y muestra una tarjeta de agradecimiento.

## Cambiar el envío del RSVP
`submitRSVP()` en `js/rsvp.js` es independiente de la interfaz.
Para Google Sheets: `method: "googleSheets"` y pega la URL del Apps Script en `endpoint`.

## Publicar
Sube la carpeta a un repo → Settings → Pages → rama `main`, carpeta `/ (root)`.
