/* ==========================================================================
   Mohammed Farman — Portfolio Interactivity (Vanilla JS, zero dependencies)
   - Mobile navigation toggle
   - Light / Dark theme preference (local UI state only, no tracking)
   - Project domain filter + internship-work visibility toggle
   - Copy-email button with accessible status announcement
   - Print / Save-as-PDF action
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Mobile Navigation ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------- Color Theme Toggle (light default for HR readability) ---------- */
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (themeToggle) themeToggle.setAttribute("aria-pressed", "true");
    } else {
      root.removeAttribute("data-theme");
      if (themeToggle) themeToggle.setAttribute("aria-pressed", "false");
    }
  }

  try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    }
  } catch (_) {
    /* Ignore storage restrictions */
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isDark = root.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch (_) {
        /* Ignore storage restrictions */
      }
    });
  }

  /* ---------- Project Filtering & Internship Work Toggle ---------- */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
  const devSection = document.getElementById("dev-projects-section");
  const securitySection = document.getElementById("security-projects-section");
  const internshipToggle = document.getElementById("toggle-internship-work");
  const projectCards = Array.from(document.querySelectorAll(".project-card"));
  const filterStatus = document.getElementById("filter-status");

  let activeFilter = "all";

  function updateProjectVisibility() {
    const showInternships = internshipToggle ? internshipToggle.checked : true;
    let visibleDev = 0;
    let visibleSec = 0;

    projectCards.forEach(function (card) {
      const categories = (card.getAttribute("data-category") || "").split(/\s+/);
      const kind = card.getAttribute("data-kind") || "featured";
      const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
      const matchesKind = kind !== "internship" || showInternships;
      const shouldShow = matchesFilter && matchesKind;

      card.classList.toggle("is-hidden", !shouldShow);

      if (shouldShow) {
        if (devSection && devSection.contains(card)) visibleDev += 1;
        else if (securitySection && securitySection.contains(card)) visibleSec += 1;
      }
    });

    if (devSection) {
      devSection.hidden = visibleDev === 0;
    }

    if (securitySection) {
      securitySection.hidden = visibleSec === 0;
    }

    if (filterStatus) {
      const total = visibleDev + visibleSec;
      filterStatus.textContent = "Showing " + total + " project item" + (total === 1 ? "" : "s") + ".";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (other) {
        const isSelected = other === btn;
        other.classList.toggle("is-active", isSelected);
        other.setAttribute("aria-pressed", String(isSelected));
      });
      updateProjectVisibility();
    });
  });

  if (internshipToggle) {
    internshipToggle.addEventListener("change", updateProjectVisibility);
  }

  updateProjectVisibility();

  /* ---------- Copy Email Helper ---------- */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyStatus = document.getElementById("copy-status");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      const email = copyEmailBtn.getAttribute("data-email") || "";
      if (!email) return;

      function showMessage(text) {
        if (copyStatus) {
          copyStatus.textContent = text;
          window.setTimeout(function () {
            copyStatus.textContent = "";
          }, 2600);
        }
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(
          function () { showMessage("Email copied to clipboard."); },
          function () { showMessage("Copy failed — select and copy the address above."); }
        );
      } else {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        try {
          document.execCommand("copy");
          showMessage("Email copied to clipboard.");
        } catch (_) {
          showMessage("Copy failed — select and copy the address above.");
        }
        document.body.removeChild(temp);
      }
    });
  }

  /* ---------- Print / Save as PDF Button ---------- */
  const printBtn = document.getElementById("print-resume-btn");
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }
})();
