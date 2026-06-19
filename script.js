/* ── 1. LIVE CLOCK ─────────────────────────── */
function updateClock() {
  const clock = document.getElementById("live-clock");
  if (!clock) return;
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };
  clock.textContent = now.toLocaleDateString("en-GB", options);
}
updateClock();
setInterval(updateClock, 1000);

/* ── 2. THEME TOGGLE (Light / Dark) ─────────── */
const themeContainer = document.getElementById("theme-toggle-container");

// Apply saved theme on load
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

function buildThemeButton() {
  if (!themeContainer) return;
  const btn = document.createElement("button");
  btn.id = "theme-btn";
  btn.className = "btn";
  btn.setAttribute("aria-label", "Toggle theme");
  updateThemeButton(btn);
  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    updateThemeButton(btn);
  });
  themeContainer.appendChild(btn);
}

function updateThemeButton(btn) {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark
    ? "☀️ Switch to Light Mode"
    : "🌙 Switch to Dark Mode";
}

buildThemeButton();

/* ── 3. SURPRISE BUTTON ─────────────────────── */
const surpriseBtn = document.getElementById("example-btn");
const jsMessage = document.getElementById("js-message");

const surprises = [
  "🎉 JavaScript is the language of the web!",
  "💡 You just triggered an event listener!",
  "🚀 DOM manipulation in action!",
  "🎨 HTML + CSS + JS = Amazing websites!",
  "⚡ Functions, events, and logic — that's JS!",
  "🌐 The browser understood your click instantly!",
  "🔥 Keep coding — you're doing great, Binit!",
];

let surpriseIndex = 0;

if (surpriseBtn && jsMessage) {
  surpriseBtn.addEventListener("click", () => {
    jsMessage.style.opacity = "0";
    setTimeout(() => {
      jsMessage.textContent = surprises[surpriseIndex % surprises.length];
      jsMessage.style.transition = "opacity 0.4s ease";
      jsMessage.style.opacity = "1";
      surpriseIndex++;
    }, 200);
  });
}

/* ── 4. ACTIVE NAV LINK ON SCROLL ───────────── */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");

function highlightNav() {
  let current = "";
  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    if (top <= 120) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightNav, { passive: true });

/* ── 5. SCROLL REVEAL ANIMATION ─────────────── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll("section").forEach((sec) => {
  sec.classList.add("reveal");
  observer.observe(sec);
});

/* ── 6. SMOOTH BACK TO TOP BUTTON ───────────── */
const backBtn = document.querySelector("button[onclick]");
if (backBtn) {
  backBtn.removeAttribute("onclick");
  backBtn.textContent = "⬆ Back to Top";
  backBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ── 7. TABLE ROW CLICK HIGHLIGHT ───────────── */
document.querySelectorAll("tbody tr").forEach((row) => {
  row.style.cursor = "pointer";
  row.addEventListener("click", () => {
    document
      .querySelectorAll("tbody tr")
      .forEach((r) => r.classList.remove("selected-row"));
    row.classList.add("selected-row");
  });
});

/* ── 8. COPY CODE TAG ON CLICK ──────────────── */
document.querySelectorAll("code").forEach((tag) => {
  tag.title = "Click to copy";
  tag.style.cursor = "pointer";
  tag.addEventListener("click", () => {
    navigator.clipboard.writeText(tag.textContent).then(() => {
      const original = tag.textContent;
      tag.textContent = "✅ Copied!";
      setTimeout(() => {
        tag.textContent = original;
      }, 1200);
    });
  });
});

/* ── 9. DYNAMIC CSS for JS-driven styles ────── */
(function injectDynamicStyles() {
  const style = document.createElement("style");
  style.textContent = `
    /* Scroll reveal */
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    /* Active nav link */
    nav ul li a.active { color: var(--accent, #5b8dee); border-bottom: 2px solid var(--accent, #5b8dee); }

    /* Selected table row */
    tbody tr.selected-row { background: rgba(91,141,238,0.12) !important; outline: 1px solid #5b8dee; }

    /* Light theme overrides */
    [data-theme="light"] {
      --bg:         #f4f6fb;
      --surface:    #ffffff;
      --surface-2:  #eef1f8;
      --border:     #d0d6e8;
      --text:       #1a1d2e;
      --text-muted: #5a6180;
      --code-bg:    #eef1f8;
    }
    [data-theme="light"] header {
      background: linear-gradient(135deg, #dde4f5 0%, #eef1fb 60%, #f4f6fb 100%);
    }
    [data-theme="light"] header h1 { color: #1a1d2e; }
    [data-theme="light"] strong { color: #1a1d2e; }
  `;
  document.head.appendChild(style);
})();

/* ── 10. CONSOLE WELCOME MESSAGE ────────────── */
console.log(
  "%c👋 Portfolio by Binit Bahadur Malla",
  "color:#5b8dee;font-size:16px;font-weight:bold;",
);
console.log(
  "%cHTML · CSS · JavaScript — University of Sunderland / ISMT College",
  "color:#f39c12;font-size:12px;",
);
