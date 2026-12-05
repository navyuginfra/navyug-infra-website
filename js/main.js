const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menu && navigation) {
  const narrow = window.matchMedia("(max-width: 850px)");

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    navigation.hidden = narrow.matches && !open;
  }

  menu.hidden = false;
  setMenu(false);
  narrow.addEventListener("change", () => setMenu(false));

  menu.addEventListener("click", () => {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
}

const enquiry = document.querySelector("#enquiry");

if (enquiry) {
  // A mobile keyboard can shrink the visible area after the field has received focus.
  window.visualViewport?.addEventListener("resize", () => {
    const field = document.activeElement;
    if (!enquiry.contains(field) || !field.matches("input, textarea, select")) return;

    const viewport = window.visualViewport;
    const bottom = viewport.offsetTop + viewport.height - 12;
    const hiddenHeight = field.getBoundingClientRect().bottom - bottom;
    if (hiddenHeight > 0) window.scrollBy(0, hiddenHeight);
  });
  enquiry.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(enquiry);
    const subject = fields.get("service") || "Project enquiry";
    const message = [
      "Navyug Infra enquiry",
      `Name: ${fields.get("name")}`,
      ...(fields.get("email") ? [`Email: ${fields.get("email")}`] : []),
      `Phone: ${fields.get("phone") || "â€”"}`,
      `Service: ${subject}`,
      "",
      String(fields.get("message")).trim(),
    ].join("\n");

    if (event.submitter?.value === "whatsapp") {
      window.location.href = `https://wa.me/919757123607?text=${encodeURIComponent(message)}`;
      return;
    }

    window.location.href = `mailto:navyuginfra22@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replaceAll("\n", "\r\n"))}`;
  });
  for (const submit of enquiry.querySelectorAll('button[type="submit"]')) {
    submit.disabled = false;
  }
}
