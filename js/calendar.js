function icsStamp(d) {
  return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
}
function icsEscape(t) {
  return String(t).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function buildICS() {
  const c = invitationConfig;
  const start = eventDate();
  const end = new Date(start.getTime() + c.event.durationHours * 3600000);
  const now = new Date();
  const nowUtc = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}T${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}00Z`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Invitacion Gender Reveal//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:reveal-${icsStamp(start)}@invitacion`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${icsEscape(c.event.name + " · " + c.parents.mother + " & " + c.parents.father)}`,
    `LOCATION:${icsEscape(c.event.location + ", " + c.event.address)}`,
    `DESCRIPTION:${icsEscape("Te esperamos para descubrir si nuestro bebé será niño o niña.")}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Revelación de sexo hoy",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
}

function googleCalendarUrl() {
  const c = invitationConfig;
  const start = eventDate();
  const end = new Date(start.getTime() + c.event.durationHours * 3600000);
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${c.event.name} · ${c.parents.mother} & ${c.parents.father}`,
    dates: `${icsStamp(start)}/${icsStamp(end)}`,
    details: "Te esperamos para descubrir si nuestro bebé será niño o niña.",
    location: `${c.event.location}, ${c.event.address}`
  });
  return "https://calendar.google.com/calendar/render?" + p.toString();
}

function initCalendar() {
  $("#gcalLink").href = googleCalendarUrl();
  $("#calBtn").addEventListener("click", () => {
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "revelacion-de-sexo.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
}

