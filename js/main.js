const ceremony = new Date("2027-01-03T08:00:00+07:00");

function pad(value) {
  return String(value).padStart(2, "0");
}

function renderCountdown() {
  const root = document.querySelector("[data-countdown]");
  if (!root || root.dataset.done === "true") return;

  const remaining = ceremony.getTime() - Date.now();
  if (remaining <= 0) {
    root.dataset.done = "true";
    root.innerHTML = '<p class="countdown-done">Hôm nay là ngày trọng đại của chúng tôi.</p>';
    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  root.querySelector("[data-days]").textContent = String(days);
  root.querySelector("[data-hours]").textContent = pad(hours);
  root.querySelector("[data-minutes]").textContent = pad(minutes);
  root.querySelector("[data-seconds]").textContent = pad(seconds);
}

function mountForm() {
  const mount = document.querySelector("#form-mount");
  const src = mount?.dataset.form?.trim();
  if (!mount || !src) return;

  const frame = document.createElement("iframe");
  frame.src = src;
  frame.title = "Xác nhận tham dự và lời chúc";
  frame.loading = "lazy";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  mount.replaceChildren(frame);
}

function watchHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function bindAccountToggles() {
  document.querySelectorAll(".account-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const account = button.dataset.account;
      const expanded = button.getAttribute("aria-expanded") === "true";

      if (expanded) {
        button.setAttribute("aria-expanded", "false");
        button.textContent = "Hiện số tài khoản";
        return;
      }

      button.setAttribute("aria-expanded", "true");
      button.textContent = account;
    });
  });
}

renderCountdown();
setInterval(renderCountdown, 1000);
mountForm();
watchHeader();
bindAccountToggles();
