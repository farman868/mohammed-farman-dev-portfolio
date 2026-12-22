/* ==========================================================================
   Mane-Kelsa — Interactive Web Preview (mirrors the native Android app)
   Self-contained, zero external dependencies, scoped under #mk-preview-root
   ========================================================================== */
(function () {
  "use strict";

  const root = document.getElementById("mk-preview-root");
  if (!root) return;

  const I18N = {
    en: {
      appName: "Mane-Kelsa",
      dirTitle: "Mane-Kelsa Directory",
      localMode: "Interactive Preview • Sample Data",
      langBtn: "ಕನ್ನಡ",
      welcome: "Welcome",
      tagline: "Digital Naka • Hyper-Local Work Directory",
      chooseRole: "Choose how you want to explore Mane-Kelsa",
      worker: "Worker",
      workerSub: "Toggle availability, accept nearby jobs & track earnings",
      admin: "Resident / Admin",
      adminSub: "Find available workers, review jobs & view operations",
      tabs: { directory: "Directory", jobs: "Jobs", earnings: "Earnings", profile: "Profile" },
      search: "Search name, area or skill…",
      all: "All",
      availOnly: "Available",
      available: "Available",
      busy: "Not Available",
      availCount: (a, t) => `${a} of ${t} available nearby`,
      call: "Call Now",
      sms: "SMS",
      day: "/day",
      twoHr: "2 hrs",
      skills: {
        cleaning: "Cleaning",
        gardening: "Gardening",
        plumbing: "Plumbing",
        electrical: "Electrical"
      },
      durations: {
        "2_hours": "2 Hours",
        half_day: "Half-Day",
        full_day: "Full-Day"
      },
      status: { Open: "Open", Accepted: "Accepted", Completed: "Completed" },
      accept: "Accept Work",
      complete: "Mark Complete",
      acceptedBy: (n) => `Accepted by ${n}`,
      totalEarned: "Total Earned",
      jobsDone: "Jobs Done",
      history: "Payment History",
      myProfile: "My Worker Profile",
      tapToggle: "Tap to change your daily status",
      opsTitle: "Operations Summary",
      statWorkers: "Workers",
      statAvail: "Available",
      statOpen: "Open Jobs",
      statPayouts: "Payouts",
      switchRole: "Switch Role",
      resetBtn: "Reset Preview",
      toastCall: (n, p) => `Opening dialer: ${n} (${p})`,
      toastSms: (n) => `Drafting SMS to ${n}`,
      toastLike: (n) => `Recommended ${n}! Rating updated.`,
      toastAccept: "Job accepted! Switch to Mark Complete when done.",
      toastComplete: "Job completed & auto-logged to Earnings!",
      toastReset: "Preview data reset."
    },
    kn: {
      appName: "ಮನೆ-ಕೆಲಸ",
      dirTitle: "ಮನೆ-ಕೆಲಸ ಡೈರೆಕ್ಟರಿ",
      localMode: "ಇಂಟರ್ಯಾಕ್ಟಿವ್ ಪ್ರಿವ್ಯೂ • ಡೆಮೊ ಡೇಟಾ",
      langBtn: "EN",
      welcome: "ಸ್ವಾಗತ",
      tagline: "ಡಿಜಿಟಲ್ ನಾಕಾ • ಸ್ಥಳೀಯ ಕೆಲಸ ಡೈರೆಕ್ಟರಿ",
      chooseRole: "ಮನೆ-ಕೆಲಸವನ್ನು ಹೇಗೆ ಬಳಸಬೇಕೆಂದು ಆಯ್ಕೆಮಾಡಿ",
      worker: "ಕಾರ್ಮಿಕರು (Worker)",
      workerSub: "ಲಭ್ಯತೆ ಬದಲಿಸಿ, ಕೆಲಸ ಸ್ವೀಕರಿಸಿ & ಆದಾಯ ನೋಡಿ",
      admin: "ನಿವಾಸಿ / ನಿರ್ವಾಹಕ (Admin)",
      adminSub: "ಕಾರ್ಮಿಕರನ್ನು ಹುಡುಕಿ, ಕೆಲಸ ನೋಡಿ & ನಿರ್ವಹಿಸಿ",
      tabs: { directory: "ಪಟ್ಟಿ", jobs: "ಕೆಲಸಗಳು", earnings: "ಆದಾಯ", profile: "ಪ್ರೊಫೈಲ್" },
      search: "ಹೆಸರು, ಪ್ರದೇಶ ಅಥವಾ ಕೆಲಸ ಹುಡುಕಿ…",
      all: "ಎಲ್ಲಾ",
      availOnly: "ಲಭ್ಯ",
      available: "ಲಭ್ಯವಿದೆ",
      busy: "ಲಭ್ಯವಿಲ್ಲ",
      availCount: (a, t) => `ಹತ್ತಿರದಲ್ಲಿ ${t} ರಲ್ಲಿ ${a} ಲಭ್ಯ`,
      call: "ಕರೆ ಮಾಡಿ",
      sms: "ಸಂದೇಶ",
      day: "/ದಿನ",
      twoHr: "2 ಗಂಟೆ",
      skills: {
        cleaning: "ಸ್ವಚ್ಛತೆ",
        gardening: "ತೋಟಗಾರಿಕೆ",
        plumbing: "ಪ್ಲಂಬಿಂಗ್",
        electrical: "ಎಲೆಕ್ಟ್ರಿಕಲ್"
      },
      durations: {
        "2_hours": "2 ಗಂಟೆ",
        half_day: "ಅರ್ಧ ದಿನ",
        full_day: "ಪೂರ್ಣ ದಿನ"
      },
      status: { Open: "ತೆರೆದಿದೆ", Accepted: "ಸ್ವೀಕರಿಸಿದೆ", Completed: "ಪೂರ್ಣಗೊಂಡಿದೆ" },
      accept: "ಕೆಲಸ ಸ್ವೀಕರಿಸಿ",
      complete: "ಪೂರ್ಣ ಎಂದು ಗುರುತಿಸಿ",
      acceptedBy: (n) => `ಸ್ವೀಕರಿಸಿದವರು: ${n}`,
      totalEarned: "ಒಟ್ಟು ಆದಾಯ",
      jobsDone: "ಪೂರ್ಣ ಕೆಲಸ",
      history: "ಪಾವತಿ ಇತಿಹಾಸ",
      myProfile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
      tapToggle: "ದೈನಂದಿನ ಲಭ್ಯತೆ ಬದಲಾಯಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
      opsTitle: "ಕಾರ್ಯಾಚರಣೆ ಸಾರಾಂಶ",
      statWorkers: "ಕಾರ್ಮಿಕರು",
      statAvail: "ಲಭ್ಯ",
      statOpen: "ತೆರೆದ ಕೆಲಸ",
      statPayouts: "ಪಾವತಿ",
      switchRole: "ಪಾತ್ರ ಬದಲಿಸಿ",
      resetBtn: "ಮರುಹೊಂದಿಸಿ",
      toastCall: (n, p) => `ಡಯಲರ್: ${n} (${p})`,
      toastSms: (n) => `ಸಂದೇಶ: ${n}`,
      toastLike: (n) => `${n} ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ!`,
      toastAccept: "ಕೆಲಸ ಸ್ವೀಕರಿಸಲಾಗಿದೆ!",
      toastComplete: "ಪೂರ್ಣಗೊಂಡಿದೆ & ಆದಾಯಕ್ಕೆ ಸೇರಿಸಲಾಗಿದೆ!",
      toastReset: "ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಲಾಗಿದೆ."
    }
  };

  function seedState() {
    return {
      lang: "en",
      role: null,
      tab: "directory",
      search: "",
      skill: "all",
      availOnly: false,
      jobFilter: "Open",
      toast: "",
      activeWorkerId: "w2",
      workers: [
        { id: "w2", name: "Sita Devi", skill: "cleaning", area: "Keshwapur", dist: 0.5, daily: 450, twoHr: 180, dur: "half_day", rating: 4.9, reviews: 38, phone: "9876543211", available: true },
        { id: "w1", name: "Ramesh Naik", skill: "gardening", area: "Vidyanagar", dist: 0.7, daily: 550, twoHr: 200, dur: "full_day", rating: 4.8, reviews: 24, phone: "9876543210", available: true },
        { id: "w3", name: "Manjunath Patil", skill: "plumbing", area: "Gokul Road", dist: 1.4, daily: 700, twoHr: 300, dur: "2_hours", rating: 4.7, reviews: 19, phone: "9876543212", available: true },
        { id: "w5", name: "Kumar Gowda", skill: "electrical", area: "Unkal Cross", dist: 2.1, daily: 800, twoHr: 350, dur: "full_day", rating: 4.9, reviews: 41, phone: "9876543214", available: false }
      ],
      jobs: [
        { id: "j1", title: "Deep Home Cleaning (2 BHK)", by: "Mahesh Joshi", skill: "cleaning", area: "Vidyanagar", dur: "half_day", rate: 450, status: "Open", worker: "" },
        { id: "j2", title: "Lawn Trimming & Plant Shifting", by: "Suresh Shetty", skill: "gardening", area: "Keshwapur", dur: "2_hours", rate: 250, status: "Open", worker: "" },
        { id: "j3", title: "Kitchen Sink Leak Fix", by: "Anand Kulkarni", skill: "plumbing", area: "Gokul Road", dur: "2_hours", rate: 350, status: "Accepted", worker: "Manjunath Patil" },
        { id: "j4", title: "Fan & LED Tube Installation", by: "Prakash Rao", skill: "electrical", area: "Deshpande Nagar", dur: "half_day", rate: 600, status: "Completed", worker: "Kumar Gowda" }
      ],
      earnings: [
        { id: "e1", title: "Apartment Cleaning", meta: "Half-Day • Radha Hegde • Keshwapur", rate: 450 },
        { id: "e2", title: "Fan & LED Tube Installation", meta: "Half-Day • Prakash Rao • Deshpande Nagar", rate: 600 },
        { id: "e3", title: "Terrace Garden Maintenance", meta: "Full-Day • Deepak Bhat • Vidyanagar", rate: 550 }
      ]
    };
  }

  let state = seedState();
  let toastTimer = null;

  function showToast(msg) {
    state.toast = msg;
    render();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      state.toast = "";
      const el = root.querySelector(".mk-toast");
      if (el) el.remove();
    }, 2400);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function t() {
    return I18N[state.lang];
  }

  function renderHeader(labels) {
    const title = state.role === null
      ? labels.appName
      : (state.tab === "directory" ? labels.dirTitle : labels.tabs[state.tab]);
    return `
      <div class="mk-topbar">
        <div class="mk-topbar-title">
          <strong>${esc(title)}</strong>
          <span>${esc(labels.localMode)}</span>
        </div>
        <div class="mk-topbar-actions">
          <button type="button" class="mk-lang-btn" data-action="toggle-lang">${esc(labels.langBtn)}</button>
          ${state.role ? `<button type="button" class="mk-icon-btn" data-action="switch-role" title="${esc(labels.switchRole)}" aria-label="${esc(labels.switchRole)}">⇄</button>` : ""}
        </div>
      </div>`;
  }

  function renderRoleScreen(labels) {
    return `
      <div class="mk-role-screen">
        <div class="mk-logo-ring" aria-hidden="true">⚙</div>
        <h5>${esc(labels.welcome)}</h5>
        <p class="mk-tagline">${esc(labels.tagline)}</p>
        <p class="mk-sub">${esc(labels.chooseRole)}</p>
        <button type="button" class="mk-role-card" data-action="pick-role" data-role="worker">
          <span class="mk-role-avatar" aria-hidden="true">W</span>
          <span class="mk-role-copy">
            <strong>${esc(labels.worker)}</strong>
            <small>${esc(labels.workerSub)}</small>
          </span>
        </button>
        <button type="button" class="mk-role-card" data-action="pick-role" data-role="admin">
          <span class="mk-role-avatar" aria-hidden="true">A</span>
          <span class="mk-role-copy">
            <strong>${esc(labels.admin)}</strong>
            <small>${esc(labels.adminSub)}</small>
          </span>
        </button>
      </div>`;
  }

  function renderDirectory(labels) {
    const q = state.search.trim().toLowerCase();
    const list = state.workers
      .filter((w) => {
        const matchQ = !q || w.name.toLowerCase().includes(q) || w.area.toLowerCase().includes(q) || w.skill.includes(q);
        const matchS = state.skill === "all" || w.skill === state.skill;
        const matchA = !state.availOnly || w.available;
        return matchQ && matchS && matchA;
      })
      .sort((a, b) => (b.available - a.available) || (a.dist - b.dist));

    const availTotal = state.workers.filter((w) => w.available).length;
    const skillChips = ["all", "cleaning", "gardening", "plumbing", "electrical"]
      .map((s) => `<button type="button" class="mk-chip ${state.skill === s ? "is-active" : ""}" data-action="set-skill" data-skill="${s}">${esc(s === "all" ? labels.all : labels.skills[s])}</button>`)
      .join("");

    const cards = list.length ? list.map((w) => {
      const canToggle = state.role === "admin" || w.id === state.activeWorkerId;
      return `
        <div class="mk-card ${w.available ? "is-avail" : ""}">
          <div class="mk-card-top">
            <button type="button" class="mk-status ${w.available ? "on" : "off"}" ${canToggle ? `data-action="toggle-avail" data-id="${w.id}"` : "disabled"}>
              ${w.available ? "● " + esc(labels.available) : "● " + esc(labels.busy)}
            </button>
            <button type="button" class="mk-like-btn" data-action="like-worker" data-id="${w.id}">👍 ${w.rating.toFixed(1)} (${w.reviews})</button>
          </div>
          <div class="mk-worker-row">
            <div class="mk-avatar">${esc(w.name.charAt(0))}</div>
            <div class="mk-worker-info">
              <strong>${esc(w.name)}</strong>
              <span class="mk-amber">${esc(labels.skills[w.skill])}</span>
              <small>${esc(w.area)} • ${w.dist < 1 ? Math.round(w.dist * 1000) + " m" : w.dist.toFixed(1) + " km"}</small>
            </div>
            <div class="mk-rate">
              <strong>₹${w.daily}${esc(labels.day)}</strong>
              <small>${esc(labels.twoHr)}: ₹${w.twoHr}</small>
            </div>
          </div>
          <div class="mk-card-actions">
            <button type="button" class="mk-btn-primary" data-action="call" data-name="${esc(w.name)}" data-phone="${w.phone}">📞 ${esc(labels.call)}</button>
            <button type="button" class="mk-btn-outline" data-action="sms" data-name="${esc(w.name)}">✉ ${esc(labels.sms)}</button>
          </div>
        </div>`;
    }).join("") : `<div class="mk-empty">No matching workers</div>`;

    return `
      <div class="mk-pane">
        <div class="mk-search-row">
          <input type="search" class="mk-search" id="mk-search-input" value="${esc(state.search)}" placeholder="${esc(labels.search)}" aria-label="${esc(labels.search)}">
          <button type="button" class="mk-chip ${state.availOnly ? "is-active" : ""}" data-action="toggle-avail-only">${esc(labels.availOnly)}</button>
        </div>
        <div class="mk-chips">${skillChips}</div>
        <div class="mk-count">${esc(labels.availCount(availTotal, state.workers.length))}</div>
        <div class="mk-list">${cards}</div>
      </div>`;
  }

  function renderJobs(labels) {
    const statuses = ["Open", "Accepted", "Completed", "All"];
    const chips = statuses.map((st) => {
      const c = st === "All" ? state.jobs.length : state.jobs.filter((j) => j.status === st).length;
      return `<button type="button" class="mk-chip ${state.jobFilter === st ? "is-active" : ""}" data-action="set-job-filter" data-status="${st}">${esc(st === "All" ? labels.all : labels.status[st])} (${c})</button>`;
    }).join("");

    const list = state.jobFilter === "All" ? state.jobs : state.jobs.filter((j) => j.status === state.jobFilter);
    const cards = list.length ? list.map((j) => {
      const btn = j.status === "Open" && state.role === "worker"
        ? `<button type="button" class="mk-btn-primary" data-action="accept-job" data-id="${j.id}">${esc(labels.accept)}</button>`
        : (j.status === "Accepted"
          ? `<button type="button" class="mk-btn-green" data-action="complete-job" data-id="${j.id}">✓ ${esc(labels.complete)}</button>`
          : "");
      return `
        <div class="mk-card">
          <div class="mk-card-top">
            <span class="mk-badge st-${j.status.toLowerCase()}">${esc(labels.status[j.status])}</span>
            <span class="mk-pill">${esc(labels.skills[j.skill])}</span>
          </div>
          <div class="mk-worker-row">
            <div class="mk-worker-info">
              <strong>${esc(j.title)}</strong>
              <small>${esc(j.by)} • ${esc(j.area)} • ${esc(labels.durations[j.dur])}</small>
            </div>
            <div class="mk-rate"><strong>₹${j.rate}</strong></div>
          </div>
          ${j.worker ? `<div class="mk-accepted-note">${esc(labels.acceptedBy(j.worker))}</div>` : ""}
          ${btn ? `<div class="mk-card-actions">${btn}</div>` : ""}
        </div>`;
    }).join("") : `<div class="mk-empty">No jobs here</div>`;

    return `
      <div class="mk-pane">
        <div class="mk-chips">${chips}</div>
        <div class="mk-list">${cards}</div>
      </div>`;
  }

  function renderEarnings(labels) {
    const total = state.earnings.reduce((acc, r) => acc + r.rate, 0);
    const doneCount = state.jobs.filter((j) => j.status === "Completed").length;
    const rows = state.earnings.map((e) => `
      <div class="mk-earn-row">
        <div>
          <strong>${esc(e.title)}</strong>
          <small>${esc(e.meta)}</small>
        </div>
        <span class="mk-earn-amt">+₹${e.rate}</span>
      </div>`).join("");

    return `
      <div class="mk-pane">
        <div class="mk-stats">
          <div class="mk-stat"><small>${esc(labels.totalEarned)}</small><strong class="mk-amber">₹${total}</strong></div>
          <div class="mk-stat"><small>${esc(labels.jobsDone)}</small><strong class="mk-blue">${doneCount}</strong></div>
        </div>
        <div class="mk-subhead">${esc(labels.history)}</div>
        <div class="mk-list">${rows}</div>
      </div>`;
  }

  function renderProfile(labels) {
    const active = state.workers.find((w) => w.id === state.activeWorkerId) || state.workers[0];
    if (state.role === "worker") {
      return `
        <div class="mk-pane">
          <div class="mk-subhead mk-amber">${esc(labels.myProfile)}</div>
          <div class="mk-card">
            <strong class="mk-big-name">${esc(active.name)}</strong>
            <span class="mk-amber">${esc(labels.skills[active.skill])} • ${esc(active.area)} • ₹${active.daily}${esc(labels.day)}</span>
            <small class="mk-muted">${esc(labels.tapToggle)}</small>
            <button type="button" class="mk-giant-toggle ${active.available ? "on" : "off"}" data-action="toggle-avail" data-id="${active.id}">
              ${active.available ? "● " + esc(labels.available) : "● " + esc(labels.busy)}
            </button>
          </div>
          <div class="mk-profile-btns">
            <button type="button" class="mk-btn-outline" data-action="switch-role">⇄ ${esc(labels.switchRole)}</button>
            <button type="button" class="mk-btn-outline" data-action="reset">↻ ${esc(labels.resetBtn)}</button>
          </div>
        </div>`;
    }

    const totalPayout = state.earnings.reduce((acc, r) => acc + r.rate, 0);
    return `
      <div class="mk-pane">
        <div class="mk-subhead mk-amber">${esc(labels.opsTitle)}</div>
        <div class="mk-stats">
          <div class="mk-stat"><small>${esc(labels.statWorkers)}</small><strong class="mk-amber">${state.workers.length}</strong></div>
          <div class="mk-stat"><small>${esc(labels.statAvail)}</small><strong class="mk-green">${state.workers.filter((w) => w.available).length}</strong></div>
          <div class="mk-stat"><small>${esc(labels.statOpen)}</small><strong class="mk-blue">${state.jobs.filter((j) => j.status === "Open").length}</strong></div>
          <div class="mk-stat"><small>${esc(labels.statPayouts)}</small><strong class="mk-green">₹${totalPayout}</strong></div>
        </div>
        <div class="mk-profile-btns">
          <button type="button" class="mk-btn-primary" data-action="switch-role">⇄ ${esc(labels.switchRole)}</button>
          <button type="button" class="mk-btn-outline" data-action="reset">↻ ${esc(labels.resetBtn)}</button>
        </div>
      </div>`;
  }

  function renderNav(labels) {
    if (!state.role) return "";
    const items = [
      { key: "directory", icon: "👥" },
      { key: "jobs", icon: "💼" },
      { key: "earnings", icon: "💰" },
      { key: "profile", icon: "👤" }
    ];
    return `
      <nav class="mk-navbar" aria-label="Preview navigation">
        ${items.map((it) => `
          <button type="button" class="mk-nav-item ${state.tab === it.key ? "is-active" : ""}" data-action="set-tab" data-tab="${it.key}">
            <span class="mk-nav-icon" aria-hidden="true">${it.icon}</span>
            <span>${esc(labels.tabs[it.key])}</span>
          </button>`).join("")}
      </nav>`;
  }

  function render() {
    const labels = t();
    let body = "";
    if (!state.role) {
      body = renderRoleScreen(labels);
    } else if (state.tab === "directory") {
      body = renderDirectory(labels);
    } else if (state.tab === "jobs") {
      body = renderJobs(labels);
    } else if (state.tab === "earnings") {
      body = renderEarnings(labels);
    } else {
      body = renderProfile(labels);
    }

    root.innerHTML = `
      <div class="mk-phone">
        <div class="mk-notch" aria-hidden="true"></div>
        ${renderHeader(labels)}
        <div class="mk-screen">${body}</div>
        ${renderNav(labels)}
        ${state.toast ? `<div class="mk-toast" role="status">${esc(state.toast)}</div>` : ""}
      </div>`;

    const searchInput = root.querySelector("#mk-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        const pos = e.target.selectionStart;
        state.search = e.target.value;
        render();
        const next = root.querySelector("#mk-search-input");
        if (next) {
          next.focus();
          if (typeof pos === "number") next.setSelectionRange(pos, pos);
        }
      });
    }
  }

  root.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    const labels = t();

    if (action === "toggle-lang") {
      state.lang = state.lang === "en" ? "kn" : "en";
      render();
    } else if (action === "pick-role") {
      state.role = btn.getAttribute("data-role");
      state.tab = "directory";
      render();
    } else if (action === "switch-role") {
      state.role = null;
      render();
    } else if (action === "set-tab") {
      state.tab = btn.getAttribute("data-tab");
      render();
    } else if (action === "set-skill") {
      state.skill = btn.getAttribute("data-skill");
      render();
    } else if (action === "toggle-avail-only") {
      state.availOnly = !state.availOnly;
      render();
    } else if (action === "toggle-avail") {
      const id = btn.getAttribute("data-id");
      state.workers = state.workers.map((w) => (w.id === id ? Object.assign({}, w, { available: !w.available }) : w));
      render();
    } else if (action === "like-worker") {
      const id = btn.getAttribute("data-id");
      let name = "";
      state.workers = state.workers.map((w) => {
        if (w.id !== id) return w;
        name = w.name;
        const reviews = w.reviews + 1;
        const rating = Math.min(5, ((w.rating * w.reviews) + 5) / reviews);
        return Object.assign({}, w, { reviews, rating });
      });
      showToast(labels.toastLike(name));
    } else if (action === "call") {
      showToast(labels.toastCall(btn.getAttribute("data-name"), btn.getAttribute("data-phone")));
    } else if (action === "sms") {
      showToast(labels.toastSms(btn.getAttribute("data-name")));
    } else if (action === "set-job-filter") {
      state.jobFilter = btn.getAttribute("data-status");
      render();
    } else if (action === "accept-job") {
      const id = btn.getAttribute("data-id");
      const active = state.workers.find((w) => w.id === state.activeWorkerId) || state.workers[0];
      state.jobs = state.jobs.map((j) => (j.id === id ? Object.assign({}, j, { status: "Accepted", worker: active.name }) : j));
      state.jobFilter = "Accepted";
      showToast(labels.toastAccept);
    } else if (action === "complete-job") {
      const id = btn.getAttribute("data-id");
      const job = state.jobs.find((j) => j.id === id);
      if (job) {
        state.jobs = state.jobs.map((j) => (j.id === id ? Object.assign({}, j, { status: "Completed" }) : j));
        state.earnings.unshift({
          id: "e_" + Date.now(),
          title: job.title,
          meta: `${labels.durations[job.dur]} • ${job.by} • ${job.area}`,
          rate: job.rate
        });
        showToast(labels.toastComplete);
      }
    } else if (action === "reset") {
      const currentRole = state.role;
      const currentLang = state.lang;
      state = seedState();
      state.role = currentRole;
      state.lang = currentLang;
      showToast(labels.toastReset);
    }
  });

  const openBtn = document.getElementById("mk-open-preview-btn");
  const detailsEl = document.getElementById("mk-case-study");
  if (openBtn && detailsEl) {
    openBtn.addEventListener("click", function () {
      detailsEl.open = true;
      root.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  render();
})();
