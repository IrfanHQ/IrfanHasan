/**
 * =========================================================================
 *  PORTFOLIO CONFIGURATION — Edit your details here!
 * =========================================================================
 *  To add your APK download without showing source code:
 *  1. Create a Release in this public repo (IrfanHQ/IrfanHasan)
 *  2. Attach your .apk file to the Release
 *  3. Paste the download URL into `downloadUrl` below
 */
const PORTFOLIO_DATA = {
  name: "Irfan Hasan",
  statusText: "CSE Student · Learning by building",
  socials: [
    {
      label: "GitHub",
      handle: "@IrfanHQ",
      url: "https://github.com/IrfanHQ",
    },
    {
      label: "Email",
      handle: "support.easyapps@gmail.com",
      url: "mailto:support.easyapps@gmail.com",
    },
  ],
  projects: [
    {
      title: "Easy Speedometer",
      category: "Android App",
      status: "v1.0 Released",
      description:
        "A precision GPS speedometer app featuring analog, digital, combined, and live route map views, HUD mirror mode, trip history, CSV export, and multi-modal speed alerts.",
      tags: ["Kotlin", "Jetpack Compose", "Material 3", "GPS", "Room"],
      downloadUrl:
        "https://github.com/IrfanHQ/Easy-Speedometer/releases/download/v1.0/EasySpeedometer-v1.0.apk",
      releaseUrl:
        "https://github.com/IrfanHQ/Easy-Speedometer/releases/tag/v1.0",
      note: "",
    },
    {
      title: "Next Build",
      category: "Coming Soon",
      status: "In Progress",
      description:
        "Always thinking about the next small, useful thing to build while sharpening my CSE fundamentals and C programming skills.",
      tags: ["C", "CSE", "Learning"],
      downloadUrl: "",
      note: "Currently exploring ideas",
    },
  ],
};

/* =========================================================================
 *  Helpers
 * ========================================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = String(value);
  return div.innerHTML;
}

/* =========================================================================
 *  Hydrate Profile & Socials
 * ========================================================================= */
function hydrateProfile() {
  const yearEl = $("#current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const statusEl = $("#hero-status");
  if (statusEl && PORTFOLIO_DATA.statusText) {
    statusEl.textContent = PORTFOLIO_DATA.statusText;
  }

  const socialList = $("#social-links-list");
  if (socialList) {
    socialList.innerHTML = PORTFOLIO_DATA.socials
      .map((item) => {
        const externalAttrs = item.url.startsWith("mailto:")
          ? ""
          : ' target="_blank" rel="noopener noreferrer"';
        return `
          <a class="social-card-link" href="${item.url}"${externalAttrs}>
            <div class="social-card-left">
              <div>
                <div class="social-card-title">${escapeHtml(item.label)}</div>
                <div class="social-card-handle">${escapeHtml(item.handle)}</div>
              </div>
            </div>
            <span class="social-arrow" aria-hidden="true">↗</span>
          </a>
        `;
      })
      .join("");
  }
}

/* =========================================================================
 *  Projects Rendering
 * ========================================================================= */
function renderProjects() {
  const grid = $("#projects-grid");
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.projects
    .map((project) => {
      const tags = project.tags
        .map((t) => `<span>${escapeHtml(t)}</span>`)
        .join("");

      const footer = project.downloadUrl
        ? `
          <a class="project-link" href="${project.downloadUrl}" target="_blank" rel="noopener noreferrer">Download APK ↓</a>
          ${project.releaseUrl ? `<a class="project-link" href="${project.releaseUrl}" target="_blank" rel="noopener noreferrer">Release Notes ↗</a>` : ""}
        `
        : `<span class="project-note">${escapeHtml(project.note || "Coming soon")}</span>`;

      return `
        <article class="project-card glass-card">
          <div class="project-top">
            <span class="project-badge">${escapeHtml(project.category)}</span>
            <span class="project-status">${escapeHtml(project.status)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>
          <div class="tag-list">${tags}</div>
          <div class="project-links">
            ${footer}
          </div>
        </article>
      `;
    })
    .join("");

  bindCardSpotlight();
}

function bindCardSpotlight() {
  $$(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x}%`);
      card.style.setProperty("--my", `${y}%`);
    });
  });
}

/* =========================================================================
 *  Navigation, Scroll Spy & Reveal
 * ========================================================================= */
function bindNavigation() {
  const header = $("#site-header");
  const toggle = $("#menu-toggle");
  const mobileMenu = $("#mobile-menu");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    $$("a", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  const sections = $$("main section[id]");
  const navLinks = $$(".nav-link");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -45% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

function bindReveal() {
  const elements = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  elements.forEach((el) => observer.observe(el));
}

/* =========================================================================
 *  Init
 * ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  hydrateProfile();
  renderProjects();
  bindNavigation();
  bindReveal();
});
