const WHATSAPP_NUMBER = ""; // Agrega el número del restaurante con código de país, solo dígitos (ej. 50212345678).

const form = document.querySelector("#booking-form");
const dateInput = form?.elements.namedItem("date");
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateInput.min = localToday;
}

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  mainNav?.classList.toggle("is-open", !isOpen);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Abrir menú");
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "Hola, quiero solicitar una reservación en Cafetería ABBA.",
    `Nombre: ${data.get("name")}`,
    `Personas: ${data.get("guests")}`,
    `Fecha: ${data.get("date")}`,
    `Hora: ${data.get("time")}`,
    data.get("notes") ? `Detalles: ${data.get("notes")}` : "",
  ].filter(Boolean).join("\n");

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    window.alert("Aún falta configurar el número de WhatsApp de Cafetería ABBA. Puedes comunicarte usando el enlace de Google Maps.");
    window.open("https://maps.app.goo.gl/vfR9v4gqZ5btrC4L6", "_blank", "noopener,noreferrer");
    return;
  }

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();
