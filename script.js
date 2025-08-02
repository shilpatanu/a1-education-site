// theme toggle
const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const stored = localStorage.getItem("theme");
if (stored) root.className = stored;
else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.className = "dark";

toggle.addEventListener("click", () => {
  root.className = root.className === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.className);
  toggle.textContent = root.className === "dark" ? "☀️" : "🌙";
});

// current year
document.getElementById("year")?.textContent = new Date().getFullYear();

// enrollment form (mock/save to Firebase if configured)
const form = document.getElementById("enroll-form");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById("status");
    statusEl.textContent = "Submitting...";
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      course: form.course.value.trim(),
      message: form.message.value.trim(),
      submittedAt: new Date().toISOString()
    };
    // Placeholder: Replace with real submission (e.g., Firebase)
    console.log("Enrollment data:", data);
    setTimeout(() => {
      statusEl.textContent = "Enrollment submitted. We'll contact you soon!";
      form.reset();
    }, 800);
  });
}


