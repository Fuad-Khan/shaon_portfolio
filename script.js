/* =========================
   THEME TOGGLE (PERSISTENT)
========================= */
const toggle = document.getElementById("themeToggle");
const icon = toggle.querySelector(".icon");

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  icon.textContent = "☀️";
}

toggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  icon.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

/* =========================
   FOOTER YEAR
========================= */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* =========================
   CONTACT FORM → MAILTO
========================= */
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `Portfolio Contact from ${data.get("name")}`;
    const body = `${data.get("message")}\n\nFrom: ${data.get("email")}`;
    window.location.href =
      `mailto:shaon35-994@diu.edu.bd?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* =========================
   CTRL + K → NAV FOCUS
========================= */
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key.toLowerCase() === "k") {
    e.preventDefault();
    document.querySelector(".nav a")?.focus();
  }
});
