export function mountDemo(root, initialLang) {
  "use strict";
  const icons = {
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    back: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    external: '<path d="M7 17 17 7M7 7h10v10"/>',
    camera:
      '<path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.3"/>',
    grad: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v7"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 4h2m4 0h2m-8 4h2"/>',
    aperture:
      '<circle cx="12" cy="12" r="9"/><path d="m14.5 3.4-4 6.8m9.9 1.2-7.9-.1m4.6 7.6-4-6.9m-3.6 8.6 4-6.8m-9.9-1.2 7.9.1M6.9 5.1l4 6.9"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    video:
      '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    circlecheck: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  };
  const icon = (n) =>
    `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n] || ""}</svg>`;
  root
    .querySelectorAll("[data-icon]")
    .forEach((e) => (e.innerHTML = icon(e.dataset.icon)));
  const copy = {
    ms: {
      heroTitle: "Urus tempahan studio dengan mudah.",
      steps: ["Daftar minat", "Maklumat", "Demo"],
      step: "Langkah",
      h1: "Nak tengok sesifoto dengan lebih dekat?",
      s1: "Urus tempahan studio dengan lebih mudah.",
      category: "Bisnes anda dalam bidang apa?",
      choose: "Boleh pilih lebih daripada satu.",
      opts: [
        "Studio Raya",
        "Studio Konvokesyen",
        "Studio Harian",
        "Fotografi & Videografi",
        "Lain-lain",
      ],
      next: "Teruskan",
      back: "Kembali",
      h2: "Siapa yang boleh kami hubungi?",
      s2: "Kami akan hubungi anda di WhatsApp untuk sahkan masa demo.",
      name: "Nama anda",
      nameph: "Contoh: Aina",
      studio: "Nama studio atau bisnes",
      studioph: "Contoh: Studio Aina",
      phone: "Nombor WhatsApp",
      phoneph: "01X XXX XXXX",
      email: "E-mel",
      emailph: "nama@studio.my",
      optional: "Pilihan",
      consent: "Saya setuju untuk dihubungi tentang demo sesifoto.",
      register: "Daftar minat",
      required: "Sila isi ruangan ini.",
      invalidPhone: "Masukkan nombor WhatsApp yang sah.",
      invalidEmail: "Masukkan alamat e-mel yang sah.",
      consentErr: "Sila beri persetujuan untuk dihubungi.",
      saved: "Pendaftaran minat selesai",
      h3: "Jom tengok sendiri.",
      s3: "Pilih sesi demo yang sesuai dengan anda.",
      online: "Demo online",
      free: "Percuma",
      meet: "Google Meet",
      join: "Sertai Google Meet",
      timezone: "Waktu Malaysia",
      full: "Penuh",
      empty: "Tiada sesi pada tarikh ini. Cuba tarikh lain.",
      book: "Sahkan sesi demo",
      skip: "Mungkin kemudian",
      done: "Terima kasih!",
      booked: "Jumpa nanti!",
      success: "Kami akan hubungi anda tidak lama lagi.",
      successBooked: "Sesi demo anda telah disahkan.",
      ticket: "Sesi demo anda",
      copyLink: "Salin",
      copied: "Disalin",
      copyFail: "Pilih dan salin pautan.",
      meetingPending: "Pautan akan diberikan sebelum sesi.",
      meetLink: "Pautan mesyuarat",
      home: "Selesai",
      toDemo: "Teruskan ke demo",
      selectDemo: "Pilih sesi demo",
      calendar: "Tambah ke kalendar",
      resume: "Pilih sesi demo",
      date: "Pilih tarikh",
      prev: "Minggu lepas",
      nextweek: "Minggu depan",
      demo: "Demo sesifoto",
      loading: "Memuatkan sesi…",
      retry: "Cuba semula",
      sending: "Menghantar…",
      booking: "Mengesahkan…",
      network: "Sambungan terganggu. Cuba semula.",
      limited: "Terlalu banyak permohonan. Cuba lagi dalam 10 minit.",
      unavailable: "Sesi demo belum dapat dimuatkan.",
      conflict: "Slot ini baru sahaja penuh. Pilih masa lain.",
    },
    en: {
      heroTitle: "Manage studio bookings with ease.",
      steps: ["Register interest", "Details", "Demo"],
      step: "Step",
      h1: "Want a closer look at sesifoto?",
      s1: "An easier way to manage studio bookings.",
      category: "What kind of business do you run?",
      choose: "Choose all that apply.",
      opts: [
        "Raya Studio",
        "Graduation Studio",
        "Year-round Studio",
        "Photography & Video",
        "Other",
      ],
      next: "Continue",
      back: "Back",
      h2: "Who should we contact?",
      s2: "We’ll contact you on WhatsApp to confirm your demo time.",
      name: "Name",
      nameph: "Your name",
      studio: "Business / studio name",
      studioph: "Your studio name",
      phone: "WhatsApp number",
      phoneph: "01X XXX XXXX",
      email: "Email",
      emailph: "name@studio.my",
      optional: "Optional",
      consent: "I agree to be contacted about sesifoto.",
      register: "Register interest",
      required: "Please fill in this field.",
      invalidPhone: "Enter a valid WhatsApp number.",
      invalidEmail: "Enter a valid email address.",
      consentErr: "Please agree to be contacted.",
      saved: "Interest registered",
      h3: "See it for yourself.",
      s3: "Pick a demo session that works for you.",
      online: "Online demo",
      free: "Free",
      meet: "Google Meet",
      join: "Join Google Meet",
      timezone: "Malaysia time",
      full: "Full",
      empty: "No sessions on this date. Try another day.",
      book: "Confirm demo session",
      skip: "Maybe later",
      done: "Thank you!",
      booked: "See you there!",
      success: "We’ll be in touch soon.",
      successBooked: "Your demo session is confirmed.",
      ticket: "Your demo session",
      copyLink: "Copy",
      copied: "Copied",
      copyFail: "Select and copy the link.",
      meetingPending: "The link will be shared before your session.",
      meetLink: "Meeting link",
      home: "Done",
      toDemo: "Continue to demo",
      selectDemo: "Select demo session",
      calendar: "Add to calendar",
      resume: "Pick a demo session",
      date: "Choose date",
      prev: "Previous week",
      nextweek: "Next week",
      demo: "sesifoto demo",
      loading: "Loading sessions…",
      retry: "Try again",
      sending: "Sending…",
      booking: "Confirming…",
      network: "Connection interrupted. Please try again.",
      limited: "Too many requests. Please try again in 10 minutes.",
      unavailable: "Demo sessions could not be loaded.",
      conflict: "This session just filled up. Choose another time.",
    },
  };
  let lang = initialLang,
    step = -1,
    reverse = false,
    interests = new Set(),
    details = { name: "", studio: "", phone: "", email: "", consent: false },
    registered = false,
    booked = false,
    week = 0,
    selectedDate = "",
    selectedSlot = "",
    errors = {};
  const $ = (id) => root.getElementById(id),
    t = (k) => copy[lang][k],
    esc = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );

  const CONFIG = {
    logoUrl: "/img/sesifoto-logo-dark.webp",
    leadUrl: "/api/public/leads",
    sessionUrl: "/api/public/demo-sessions",
    bookingUrl: "/api/public/demo-bookings",
  };

  const requestOnly = import.meta.env.VITE_DEMO_LIVE !== "true";
  let lead = null,
    booking = null,
    sessions = [],
    loading = false,
    loadFailed = false,
    busy = false,
    leadKey = "",
    bookKey = "",
    bookKeySession = "",
    lastLeadPayload = "";
  const endpoint =
    import.meta.env.VITE_DEMO_SCRIPT_URL ||
    "https://script.google.com/macros/s/AKfycbxg_wbgFagx0qybWmSqV6xLVxmd9Y6aqg7pk4Fyv1fL8j8A7Y3TYlCZ9HRu7xSSnFMJ/exec";
  const openedAt = performance.now();
  let editing = null;
  let otherBusiness = "";
  const ready =
    !requestOnly ||
    /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(
      endpoint || "",
    );
  let review,
    sent = false,
    lastBody,
    requestId;
  async function sendRequest() {
    if (!endpoint || busy || sent || step !== 3 || !requestOnly) return;
    if ($("website").value || performance.now() - openedAt < 3000) {
      showError("network");
      return;
    }
    const body = JSON.stringify(review);
    if (lastBody !== body) requestId = uid();
    lastBody = body;
    busy = true;
    showError("");
    render(false);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    let failure = "network";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: JSON.stringify({
          ...review,
          requestId,
          website: $("website").value,
          elapsed: Math.floor(performance.now() - openedAt),
        }),
        credentials: "omit",
        signal: controller.signal,
      });
      const result = await response.json();
      if (result.code === "limited") failure = "limited";
      sent =
        response.ok && result.ok === true && result.requestId === requestId;
    } catch {
      // An interrupted request can still be saved. Retry with the same ID.
    } finally {
      clearTimeout(timeout);
      busy = false;
      render(true);
      if (!sent) showError(failure);
    }
  }
  const uid = () =>
    crypto.randomUUID?.() ||
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (n) =>
      n.toString(16).padStart(2, "0"),
    ).join("");
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuala_Lumpur",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (k) => +parts.find((p) => p.type === k).value;
  const base = new Date(Date.UTC(part("year"), part("month") - 1, part("day")));
  const dateAt = (n) => new Date(base.getTime() + n * 86400000),
    iso = (d) => d.toISOString().slice(0, 10),
    fmt = (d, o) =>
      new Intl.DateTimeFormat(lang === "ms" ? "ms-MY" : "en-MY", {
        ...o,
        timeZone: "UTC",
      }).format(typeof d === "string" ? new Date(d + "T00:00:00Z") : d);
  const days = () =>
    Array.from({ length: 7 }, (_, i) => dateAt(1 + week * 7 + i));
  const localDate = (v) =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kuala_Lumpur",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(v));
  const localTime = (v) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kuala_Lumpur",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date(v));
  const daySessions = (d) =>
    sessions
      .filter(
        (x) =>
          localDate(x.startsAt) === iso(d) && new Date(x.startsAt) > new Date(),
      )
      .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
  const has = (d) => daySessions(d).some((x) => x.remainingCapacity > 0);
  const timeLabel = (v) => {
    let [h, m] = v.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${lang === "ms" ? (h < 12 ? "pagi" : h >= 19 ? "malam" : "petang") : h < 12 ? "AM" : "PM"}`;
  };
  const firstAvailable = () => {
    for (let i = 1; i < 43; i++) if (has(dateAt(i))) return iso(dateAt(i));
    return iso(dateAt(1));
  };
  selectedDate = firstAvailable();
  async function request(url, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const r = await fetch(url, {
        ...options,
        signal: controller.signal,
        credentials: "same-origin",
        headers: {
          Accept: "application/json",
          ...(options.body ? { "Content-Type": "application/json" } : {}),
          ...options.headers,
        },
      });
      if (!r.ok) {
        const e = new Error("HTTP " + r.status);
        e.status = r.status;
        throw e;
      }
      return await r.json();
    } finally {
      clearTimeout(timer);
    }
  }
  function showError(key, retry = false) {
    const el = $("requestError");
    el.hidden = !key;
    el.innerHTML = key
      ? esc(t(key)) +
        (retry
          ? ` <button type="button" id="retrySessions">${t("retry")}</button>`
          : "")
      : "";
    if (retry) $("retrySessions").onclick = () => loadSessions();
  }
  function setBusy(v, key) {
    busy = v;
    const b = root.querySelector('[data-act="register"],[data-act="book"]');
    if (b) {
      b.disabled = v || (!selectedSlot && step === 2);
      b.setAttribute("aria-busy", String(v));
      b.innerHTML = `<span>${t(v ? key : step === 1 ? (requestOnly ? "toDemo" : "register") : requestOnly ? "selectDemo" : "book")}</span>${v ? '<span class="spinner" aria-hidden="true"></span>' : icon("arrow")}`;
      $("live").textContent = v ? t(key) : "";
    }
    root
      .querySelectorAll(
        '.languages button,.backbtn,[data-act="skip"],.day,.time,.iconbtn',
      )
      .forEach((b) => {
        if (v) {
          b.dataset.wasDisabled = String(b.disabled);
          b.disabled = true;
        } else if (b.dataset.wasDisabled !== undefined) {
          b.disabled = b.dataset.wasDisabled === "true";
          delete b.dataset.wasDisabled;
        }
      });
  }
  async function loadSessions() {
    loading = true;
    loadFailed = false;
    showError("");
    if (step === 2) render(false);
    try {
      const data = await request(
        CONFIG.sessionUrl +
          "?" +
          new URLSearchParams({
            from: iso(dateAt(1)),
            to: iso(dateAt(42)),
          }),
      );
      if (!Array.isArray(data.sessions)) throw Error("Invalid sessions");
      sessions = data.sessions.filter(
        (x) =>
          typeof x.id === "string" &&
          Number.isFinite(Date.parse(x.startsAt)) &&
          Number.isFinite(Date.parse(x.endsAt)) &&
          Date.parse(x.endsAt) > Date.parse(x.startsAt) &&
          Number.isFinite(x.remainingCapacity),
      );
      selectedDate = firstAvailable();
      week = Math.max(
        0,
        Math.floor(
          (Math.round(
            (new Date(selectedDate + "T00:00:00Z") - base) / 86400000,
          ) -
            1) /
            7,
        ),
      );
      selectedSlot = "";
    } catch {
      sessions = [];
      loadFailed = true;
    } finally {
      loading = false;
      if (step === 2) {
        render(false);
        if (loadFailed) showError("unavailable", true);
      }
    }
  }
  function saveDetails() {
    if (step === 0 && $("otherBusiness"))
      otherBusiness = $("otherBusiness").value;
    if (step !== 1) return;
    for (const k of ["name", "studio", "phone", "email"])
      if ($(k)) details[k] = $(k).value;
    if ($("consent")) details.consent = $("consent").checked;
  }
  function setLang(v) {
    if (busy || lang === v) return;
    saveDetails();
    lang = v;
    root.host.lang = v;
    render(false);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      [$("view"), $("heroTitle")].forEach((node) =>
        node.animate(
          [
            {
              opacity: 0.15,
              filter: "blur(3px)",
              transform: "translateY(5px)",
            },
            { opacity: 1, filter: "blur(0)", transform: "translateY(0)" },
          ],
          { duration: 360, easing: "ease-out" },
        ),
      );
    }
    if (loadFailed && step === 2) showError("unavailable", true);
  }
  $("bm").onclick = () => setLang("ms");
  $("en").onclick = () => setLang("en");
  let slotPage = 0;
  let draftSlot = "";
  function go(n) {
    if (n === 2 && requestOnly) {
      draftSlot = booking
        ? localDate(booking.startsAt) + "T" + localTime(booking.startsAt)
        : "";
      slotPage = draftSlot
        ? Math.floor(
            (Date.parse(draftSlot.slice(0, 10)) - base.getTime() - 86400000) /
              604800000,
          )
        : 0;
    }
    saveDetails();
    reverse = n < step;
    step = n;
    errors = {};
    showError("");
    render(true);
  }
  function btn(text, action, disabled = false, back = false) {
    return `<div class="actions">${back ? `<button type="button" class="backbtn" data-act="back" aria-label="${t("back")}">${icon("back")}</button>` : ""}<button class="primary" type="${action === "register" ? "submit" : "button"}" data-act="${action}" ${disabled ? "disabled" : ""}><span>${text}</span>${icon("arrow")}</button></div>`;
  }
  function progress() {
    if (step === 3) editing = null;
    if (step < 0 || step === 3) {
      $("progress").innerHTML = "";
      return;
    }
    $("progress").innerHTML =
      `<div class="steps" role="progressbar" aria-label="${t("step")}" aria-valuetext="${t("steps")[step]}" aria-valuemin="1" aria-valuemax="3" aria-valuenow="${step + 1}">${[0, 1, 2].map((i) => `<span class="${i <= step ? "on" : ""}"></span>`).join("")}</div>`;
  }
  function field(k, type, ac) {
    return `<div class="field"><label for="${k}">${t(k)}${k === "email" ? ` <small>(${t("optional")})</small>` : ""}</label><input id="${k}" name="${k}" type="${type}" autocomplete="${ac}" ${k === "phone" ? 'inputmode="tel"' : ""} ${k !== "email" ? "required" : ""} placeholder="${t(k + "ph")}" value="${esc(details[k])}" aria-describedby="${k}Err" aria-invalid="${Boolean(errors[k])}"><span class="err" id="${k}Err">${errors[k] ? t(errors[k]) : ""}</span></div>`;
  }
  function render(animate = true) {
    $("heroTitle").innerHTML = t("heroTitle");
    $("bm").setAttribute("aria-pressed", String(lang === "ms"));
    $("en").setAttribute("aria-pressed", String(lang === "en"));
    progress();
    const el = $("view");
    el.className = "view" + (reverse ? " reverse" : "");
    el.classList.toggle("first-view", step === 0);
    el.style.animation = "none";
    el.getAnimations().forEach((animation) => animation.cancel());
    if (
      animate &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.animate(
        [
          { opacity: 0, transform: `translateX(${reverse ? -18 : 18}px)` },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 320, easing: "cubic-bezier(.2,.7,.2,1)" },
      );
    }
    if (!ready) {
      el.classList.add("welcome");
      el.innerHTML = `<img class="welcome-art" src="/img/demo-camera.webp" width="900" height="450" alt=""><h2 tabindex="-1">${t("h1")}</h2><p class="sub">${lang === "ms" ? "Permohonan demo belum dibuka." : "Demo requests are currently closed."}</p><a class="primary" href="/">${t("home")}${icon("arrow")}</a>`;
    } else if (step === -1) {
      el.classList.add("welcome");
      el.innerHTML = `<img class="welcome-art" src="/img/demo-camera.webp" width="900" height="450" alt=""><h2 tabindex="-1">${t("h1")}</h2><p class="sub">${lang === "ms" ? "Jom pilih masa untuk demo percuma. Kami akan tunjukkan cara sesifoto bantu urus tempahan studio anda." : "Choose a time for a free demo. We’ll show you how sesifoto helps you manage studio bookings."}</p>${btn(lang === "ms" ? "Pilih masa demo" : "Choose a demo time", "start")}`;
    }
    if (step === 0) {
      el.innerHTML = `<h2 tabindex="-1">${t("category")}</h2><p class="sub">${t("choose")}</p><div class="options" role="group" aria-label="${t("category")}">${t(
        "opts",
      )
        .map(
          (label, i) =>
            `<button type="button" class="option ${i === 4 ? "other " : ""}${interests.has(i) ? "selected" : ""}" data-interest="${i}" aria-pressed="${interests.has(i)}"><span class="symbol">${icon(["camera", "grad", "calendar", "aperture", "more"][i])}</span><span class="check">${interests.has(i) ? icon("check") : ""}</span><strong>${label}</strong></button>`,
        )
        .join(
          "",
        )}</div><div class="other-field" ${interests.has(4) ? "" : "hidden"}><label for="otherBusiness">${lang === "ms" ? "Bisnes anda buat apa?" : "What does your business do?"}</label><input id="otherBusiness" maxlength="100" value="${esc(otherBusiness)}" placeholder="${lang === "ms" ? "Contoh: Sewa peralatan fotografi" : "e.g. Photography equipment rental"}" ${interests.has(4) ? "required" : ""}></div>${btn(t("next"), "next", !interests.size || (interests.has(4) && !otherBusiness.trim()), true)}`;
    }
    if (step === 1) {
      el.innerHTML = `<h2 tabindex="-1">${t("h2")}</h2><p class="sub">${t("s2")}</p><form id="leadForm" novalidate><div class="fields">${field("name", "text", "name")}${field("studio", "text", "organization")}${field("phone", "tel", "tel")}${field("email", "email", "email")}<div><label class="consent"><input id="consent" type="checkbox" required ${details.consent ? "checked" : ""} aria-describedby="consentErr"><span>${t("consent")}</span></label><span class="err" id="consentErr">${errors.consent ? t(errors.consent) : ""}</span></div></div>${btn(editing === 1 ? (lang === "ms" ? "Simpan perubahan" : "Save changes") : t(requestOnly ? "toDemo" : "register"), "register", false, true)}</form>`;
      $("leadForm").onsubmit = (e) => {
        e.preventDefault();
        submitLead();
      };
      $("leadForm").addEventListener("input", (e) => {
        const k = e.target.id;
        if (errors[k]) {
          delete errors[k];
          $(k + "Err").textContent = "";
          e.target.setAttribute("aria-invalid", "false");
        }
      });
    }
    if (step === 2 && requestOnly) {
      const ms = lang === "ms";
      const dates = Array.from({ length: 28 }, (_, i) => dateAt(i + 1)).filter(
        (d) => [0, 2, 4, 6].includes(d.getUTCDay()),
      );
      const hours = ["20:00", "22:00"];
      el.innerHTML = `<h2 tabindex="-1">${ms ? "Bila anda lapang?" : "When are you free?"}</h2>
        <p class="sub">${ms ? "Pilih satu slot. Kami akan sahkan masa melalui WhatsApp." : "Choose a slot. We’ll confirm the time via WhatsApp."}</p>
        <form id="preference">
          <div class="slot-nav"><strong id="range" aria-live="polite"></strong>
          <button type="button" class="iconbtn" id="earlier" aria-label="${t("prev")}">${icon("left")}</button>
          <button type="button" class="iconbtn" id="later" aria-label="${t("nextweek")}">${icon("right")}</button></div>
          <div id="evenings" role="radiogroup" aria-labelledby="range"></div>
          <p class="slot-meta">${icon("clock")} Google Meet · ${t("timezone")}</p>
          ${btn(ms ? "Semak maklumat" : "Review details", "register", true, true)}
        </form>`;
      const form = $("preference");
      const submit = form.querySelector("[type=submit]");
      function paintWeek(direction = 0) {
        const group = dates.slice(slotPage * 4, slotPage * 4 + 4);
        const short = (d) => fmt(d, { day: "numeric", month: "short" });
        $("range").textContent =
          short(group[0]) +
          " – " +
          short(group[3]) +
          ", " +
          group[3].getUTCFullYear();
        $("earlier").disabled = slotPage === 0;
        $("later").disabled = slotPage === 3;
        $("evenings").innerHTML = group
          .map(
            (d) => `<div class="evening">
          <div><strong>${fmt(d, { weekday: "long" })}</strong><small>${short(d)}</small></div>
          ${hours
            .map((hour) => {
              const value = iso(d) + "T" + hour;
              return `<label><input type="radio" name="slot" required value="${value}" aria-label="${fmt(d, { weekday: "long", day: "numeric", month: "long" })}, ${timeLabel(hour)}" ${draftSlot === value ? "checked" : ""}><span>${timeLabel(hour)}</span></label>`;
            })
            .join("")}</div>`,
          )
          .join("");
        submit.disabled = !form.elements.slot.value;
        if (
          direction &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          $("evenings").animate(
            [
              { opacity: 0.3, transform: `translateX(${direction * 12}px)` },
              { opacity: 1, transform: "none" },
            ],
            { duration: 230, easing: "ease-out" },
          );
      }
      $("earlier").onclick = () => {
        slotPage--;
        paintWeek(-1);
      };
      $("later").onclick = () => {
        slotPage++;
        paintWeek(1);
      };
      form.onchange = () => {
        draftSlot = form.elements.slot.value;
        submit.disabled = !draftSlot;
      };
      paintWeek();
      form.onsubmit = (e) => {
        e.preventDefault();
        const value = form.elements.slot.value;
        if (
          !dates.some((d) =>
            hours.some((hour) => iso(d) + "T" + hour === value),
          )
        )
          return;
        const start = new Date(value + ":00+08:00");
        booking = { startsAt: start, endsAt: new Date(+start + 1800000) };
        booked = true;
        go(3);
      };
    } else if (step === 2) {
      el.innerHTML = `${!requestOnly ? `<div class="notice">${icon("circlecheck")}${t("saved")}</div>` : ""}<h2 tabindex="-1">${t("h3")}</h2><p class="sub" style="margin-bottom:0">${requestOnly ? (lang === "ms" ? "Pilih waktu pilihan anda. Kami akan sahkan kemudian." : "Choose a preferred time. We’ll confirm it separately.") : t("s3")}</p><div class="sessioninfo"><div class="sessionicon">${icon("video")}</div><div class="sessiontext"><strong>${t("online")}</strong><span>${t("meet")}</span></div><span class="free">${t("free")}</span></div><div class="calendar" id="calendar"></div><div id="slotarea" class="slotarea"></div><div id="bookActions"></div>`;
      if (loading) {
        $("calendar").innerHTML =
          `<div class="loading skeleton" role="status"><div class="skeleton-top">${t("loading")}</div><div class="skeleton-week" aria-hidden="true">${"<i></i>".repeat(7)}</div><div class="skeleton-times" aria-hidden="true">${"<i></i>".repeat(4)}</div></div>`;
      } else if (!loadFailed) {
        renderCalendar();
        renderSlots();
      }
      renderBookActions();
    }
    if (step === 3 && requestOnly) {
      const ms = lang === "ms";
      const date = booked ? localDate(booking.startsAt) : "";
      const time = booked
        ? localTime(booking.startsAt) + " - " + localTime(booking.endsAt)
        : "";
      review = {
        name: details.name.trim(),
        studio: details.studio.trim(),
        phone: details.phone.trim(),
        email: details.email.trim(),
        interests: [...interests]
          .map((i) => (i === 4 ? otherBusiness.trim() : t("opts")[i]))
          .join(", "),
        date,
        time,
        consent: details.consent ? "Yes" : "No",
      };
      const edit = (index, label) =>
        `<button class="edit" data-act="edit" data-index="${index}" aria-label="${ms ? "Ubah" : "Edit"}: ${label}" ${busy ? "disabled" : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"/></svg></button>`;
      const schedule = booked
        ? `<strong>${fmt(date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</strong><p>${timeLabel(localTime(booking.startsAt))}</p><small>${t("timezone")} · Google Meet</small>`
        : `<strong>${ms ? "Belum pilih masa" : "No time selected"}</strong>`;
      if (sent) {
        el.classList.add("finished");
        const message = booked
          ? ms
            ? "Kami akan hubungi anda melalui WhatsApp untuk mengesahkan waktu demo."
            : "We’ll contact you on WhatsApp to confirm your demo time."
          : ms
            ? "Kami akan hubungi anda melalui WhatsApp untuk menetapkan waktu demo."
            : "We’ll contact you on WhatsApp to arrange your demo.";
        el.innerHTML = `<div class="successicon">${icon("check")}</div>
          <h2 tabindex="-1">${ms ? "Terima kasih!" : "Thank you!"}</h2>
          <p class="sub">${message}</p>
          ${booked ? `<div class="receipt"><div>${icon("calendar")}<div>${schedule}</div></div></div>` : ""}
          <a class="primary" href="/">${t("home")}${icon("arrow")}</a>
          `;
      } else {
        const contact = ms ? "Untuk dihubungi" : "Contact details";
        const session = ms ? "Masa pilihan" : "Preferred time";
        el.innerHTML = `<h2 tabindex="-1">${ms ? "Semak maklumat" : "Review your details"}</h2>
          <p class="sub">${ms ? "Pastikan nombor WhatsApp anda betul supaya kami boleh hubungi anda." : "Check your WhatsApp number so we can reach you."}</p>
          <section class="review"><header><h3>${ms ? "Jenis bisnes" : "Business type"}</h3>${edit(0, t("category"))}</header><p>${esc(review.interests)}</p></section>
          <section class="review"><header><h3>${contact}</h3>${edit(1, contact)}</header>
          <dl>${["name", "studio", "phone", "email"].map((k) => `<dt>${t(k)}</dt><dd>${esc(review[k] || (ms ? "Tidak diisi" : "Not provided"))}</dd>`).join("")}</dl></section>
          <section class="review"><header><h3>${session}</h3>${edit(2, session)}</header>${schedule}</section>
          ${btn(busy ? t("sending") : ms ? "Hantar" : "Send", "send", busy)}
          <button class="quiet" data-act="resume" ${busy ? "disabled" : ""}>${t("back")}</button>`;
      }
    }
    if (step === 3 && !requestOnly) {
      const link = booked ? meetingLink() : "";
      el.innerHTML = `<div class="successicon">${icon("check")}</div><h2 tabindex="-1">${booked ? t("booked") : t("done")}</h2>${booked && requestOnly ? "" : `<p class="sub">${booked ? t("successBooked") : t("success")}</p>`}${booked ? `<article class="ticket" aria-label="${t("ticket")}"><div class="ticket-top"><div class="ticketlabel"><span>${t("ticket")}</span>${icon("calendar")}</div><h3>${fmt(selectedDate, { day: "numeric", month: "long", year: "numeric" })}</h3><div class="timebig">${timeLabel(localTime(booking.startsAt))} – ${timeLabel(localTime(booking.endsAt))}</div><div class="ticket-zone">${icon("clock")}${t("timezone")} · GMT+8</div></div><div class="ticket-divider" aria-hidden="true"></div><div class="ticket-meet"><div class="meet-heading"><div class="sessionicon">${icon("video")}</div><div><strong>${t("meet")}</strong><small>${t("meetLink")}</small></div></div>${link ? `<div class="linkbox"><a class="meeting-url" id="meetingUrl" href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(link)}</a><button type="button" class="copybtn" data-act="copy" aria-label="${t("copyLink")}">${icon("copy")}<span>${t("copyLink")}</span></button></div>` : `<p class="hint">${t("meetingPending")}</p>`}</div></article>` : ""}<div class="successactions">${booked && link ? `<a class="primary" href="${esc(link)}" target="_blank" rel="noopener noreferrer"><span>${t("join")}</span>${icon("external")}</a>` : ""}${booked && !requestOnly ? `<button class="secondary" data-act="ics">${icon("download")}${t("calendar")}</button>` : booked ? "" : btn(t("resume"), "resume")}<a class="home" href="/">${t("home")}</a></div>`;
    }

    if (animate) {
      requestAnimationFrame(() => {
        el.querySelector("h2")?.focus({ preventScroll: true });
        if (window.innerWidth <= 900)
          window.scrollTo({ top: 0, behavior: "instant" });
      });
    }
    reverse = false;
  }
  async function submitLead() {
    if (busy) return;
    saveDetails();
    errors = {};
    for (const k of ["name", "studio", "phone"])
      if (!details[k].trim()) errors[k] = "required";
    const p = details.phone.replace(/[\s()-]/g, "");
    if (!errors.phone && !/^(?:\+?60|0)1\d{8,9}$/.test(p))
      errors.phone = "invalidPhone";
    if (
      details.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())
    )
      errors.email = "invalidEmail";
    if (!details.consent) errors.consent = "consentErr";
    if (Object.keys(errors).length) {
      render(false);
      $(Object.keys(errors)[0])?.focus();
      return;
    }
    if (editing === 1) return go(3);
    if (requestOnly) return go(2);
    showError("");
    setBusy(true, "sending");
    try {
      const categoryIds = [
        "raya",
        "graduation",
        "studio",
        "photo-video",
        "other",
      ];
      const payload = {
        name: details.name.trim(),
        businessName: details.studio.trim(),
        phone: p,
        email: details.email.trim() || null,
        interests: [...interests].map((i) => categoryIds[i]),
        consent: details.consent,
        locale: lang,
        source: Object.fromEntries(
          [...new URLSearchParams(location.search)].filter(([k]) =>
            ["utm_source", "utm_medium", "utm_campaign"].includes(k),
          ),
        ),
      };
      const fingerprint = JSON.stringify(payload);
      if (fingerprint !== lastLeadPayload) {
        leadKey = uid();
        lastLeadPayload = fingerprint;
      }
      lead = await request(CONFIG.leadUrl, {
        method: "POST",
        headers: { "Idempotency-Key": leadKey },
        body: JSON.stringify(payload),
      });
      if (!lead?.id || !lead?.token) throw Error("Invalid response");
      registered = true;
      setBusy(false);
      loading = true;
      go(2);
      await loadSessions();
    } catch {
      setBusy(false);
      showError("network");
    }
  }
  function renderCalendar() {
    const ds = days(),
      first = ds[0],
      last = ds[6];
    const label =
      first.getUTCMonth() === last.getUTCMonth()
        ? fmt(first, { month: "long", year: "numeric" })
        : `${fmt(first, { month: "short" })} – ${fmt(last, { month: "short", year: "numeric" })}`;
    $("calendar").innerHTML =
      `<div class="calhead"><strong>${label}</strong><div class="navs"><button class="iconbtn" data-act="prevweek" aria-label="${t("prev")}" ${week === 0 ? "disabled" : ""}>${icon("left")}</button><div class="datewrap"><button class="iconbtn" data-act="date" aria-label="${t("date")}">${icon("calendar")}</button><input type="date" id="dateInput" aria-label="${t("date")}" tabindex="-1" min="${iso(dateAt(1))}" max="${iso(dateAt(42))}" value="${selectedDate}"></div><button class="iconbtn" data-act="nextweek" aria-label="${t("nextweek")}" ${week === 5 ? "disabled" : ""}>${icon("right")}</button></div></div><div class="week" role="group" aria-label="${t("date")}">${ds.map((d) => `<button class="day ${iso(d) === selectedDate ? "selected " : ""}${!has(d) ? "unavailable" : ""}" data-date="${iso(d)}" ${has(d) ? "" : "disabled"} aria-pressed="${iso(d) === selectedDate}" aria-label="${fmt(d, { weekday: "long", day: "numeric", month: "long" })}${has(d) ? "" : ", " + t("empty")}"><span class="dow">${fmt(d, { weekday: "short" })}</span><strong>${d.getUTCDate()}</strong><i aria-hidden="true"></i></button>`).join("")}</div>`;
    $("dateInput").onchange = (e) => {
      if (!e.target.value) return;
      const delta = Math.round(
        (new Date(e.target.value + "T00:00:00Z") - base) / 86400000,
      );
      if (delta < 1 || delta > 42) return;
      week = Math.floor((delta - 1) / 7);
      chooseDate(e.target.value);
    };
  }
  function renderSlots() {
    const d = new Date(selectedDate + "T00:00:00Z"),
      list = daySessions(d);
    $("slotarea").innerHTML =
      `<div class="slothead"><strong>${fmt(d, { weekday: "long", day: "numeric", month: "short" })}</strong><span>${t("timezone")}</span></div>${list.length ? `<div class="times">${list.map((v) => `<button class="time ${selectedSlot === v.id ? "selected" : ""}" data-time="${esc(v.id)}" aria-pressed="${selectedSlot === v.id}" ${v.remainingCapacity <= 0 ? "disabled" : ""}><span>${timeLabel(localTime(v.startsAt))} – ${timeLabel(localTime(v.endsAt))}</span>${v.remainingCapacity <= 0 ? `<small>${t("full")}</small>` : selectedSlot === v.id ? icon("check") : ""}</button>`).join("")}</div>` : `<div class="empty">${t("empty")}</div>`}${selectedSlot ? `<div class="summary">${icon("calendar")}<span>${fmt(d, { day: "numeric", month: "long" })} · ${timeLabel(localTime(sessions.find((x) => x.id === selectedSlot).startsAt))}</span></div>` : ""}`;
  }
  function renderBookActions() {
    $("bookActions").innerHTML =
      btn(
        requestOnly ? t("next") : t("book"),
        "book",
        !selectedSlot || loading || loadFailed,
        requestOnly,
      ) + `<button class="quiet" data-act="skip">${t("skip")}</button>`;
  }
  async function confirmBooking() {
    if (busy || !registered || !selectedSlot) return;
    const session = sessions.find(
      (x) => x.id === selectedSlot && x.remainingCapacity > 0,
    );
    if (!session) return;
    showError("");
    setBusy(true, "booking");
    try {
      if (bookKeySession !== session.id) {
        bookKey = uid();
        bookKeySession = session.id;
      }
      booking = await request(CONFIG.bookingUrl, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + lead.token,
          "Idempotency-Key": bookKey,
        },
        body: JSON.stringify({ leadId: lead.id, sessionId: session.id }),
      });
      if (
        !booking?.id ||
        !Number.isFinite(Date.parse(booking.startsAt)) ||
        !Number.isFinite(Date.parse(booking.endsAt))
      )
        throw Error("Invalid response");
      booked = true;
      selectedDate = localDate(booking.startsAt);
      setBusy(false);
      go(3);
    } catch (e) {
      setBusy(false);
      if (e.status === 409) {
        await loadSessions();
        showError("conflict");
      } else showError("network");
    }
  }
  function chooseDate(v) {
    selectedDate = v;
    selectedSlot = "";
    renderCalendar();
    renderSlots();
    renderBookActions();
    $("live").textContent = fmt(v, {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    root.querySelector(`[data-date="${v}"]`)?.focus({ preventScroll: true });
  }
  function moveWeek(dir) {
    week = Math.max(0, Math.min(5, week + dir));
    const ds = days();
    chooseDate(iso(ds.find(has) || ds[0]));
  }
  function meetingLink() {
    if (requestOnly) return "";
    try {
      const u = new URL(booking?.meetingUrl);
      return u.protocol === "https:" &&
        u.hostname === "meet.google.com" &&
        u.pathname !== "/"
        ? u.href
        : "";
    } catch {
      return "";
    }
  }
  async function copyMeeting() {
    const url = meetingLink(),
      b = root.querySelector('[data-act="copy"]');
    if (!url || !b) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      const input = document.createElement("textarea");
      input.value = url;
      input.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.append(input);
      input.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      input.remove();
    }
    if (!ok) {
      const range = document.createRange();
      range.selectNodeContents($("meetingUrl"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      $("live").textContent = t("copyFail");
      b.querySelector("span").textContent = t("copyFail");
      return;
    }
    b.classList.add("copied");
    b.innerHTML = icon("check") + `<span>${t("copied")}</span>`;
    $("live").textContent = t("copied");
    setTimeout(() => {
      if (b.isConnected) {
        b.classList.remove("copied");
        b.innerHTML = icon("copy") + `<span>${t("copyLink")}</span>`;
      }
    }, 2000);
  }
  function downloadICS() {
    if (requestOnly || !booking) return;
    const start = new Date(booking.startsAt),
      end = new Date(booking.endsAt),
      icsDate = (d) =>
        d
          .toISOString()
          .replace(/[-:]/g, "")
          .replace(/\.\d{3}/, "");
    const safe = (v) => String(v).replace(/[\r\n]/g, " ");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//sesifoto//Demo//EN",
      "BEGIN:VEVENT",
      "UID:" + safe(booking.id) + "@sesifoto.my",
      "DTSTAMP:" + icsDate(new Date()),
      "DTSTART:" + icsDate(start),
      "DTEND:" + icsDate(end),
      "SUMMARY:Demo sesifoto",
      ...(typeof booking.meetingUrl === "string" &&
      /^https:\/\//.test(booking.meetingUrl)
        ? ["URL:" + safe(booking.meetingUrl)]
        : []),
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join("\r\n") + "\r\n"], {
        type: "text/calendar;charset=utf-8",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "sesifoto-demo.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  $("view").addEventListener("input", (e) => {
    if (e.target.id === "otherBusiness") {
      otherBusiness = e.target.value;
      root.querySelector("[data-act=next]").disabled =
        !interests.size || (interests.has(4) && !otherBusiness.trim());
    }
  });
  $("view").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled || busy) return;
    if (b.dataset.interest !== undefined) {
      const i = +b.dataset.interest;
      interests.has(i) ? interests.delete(i) : interests.add(i);
      b.classList.toggle("selected", interests.has(i));
      b.setAttribute("aria-pressed", String(interests.has(i)));
      b.querySelector(".check").innerHTML = interests.has(i)
        ? icon("check")
        : "";
      const field = $("otherBusiness");
      const wrap = field.closest(".other-field");
      wrap.hidden = !interests.has(4);
      field.required = interests.has(4);
      if (interests.has(4) && i === 4) {
        field.focus();
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
          wrap.animate(
            [
              { opacity: 0, transform: "translateY(-6px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 220 },
          );
      }
      root.querySelector("[data-act=next]").disabled =
        !interests.size || (interests.has(4) && !field.value.trim());
      return;
    }
    if (b.dataset.date) {
      chooseDate(b.dataset.date);
      return;
    }
    if (b.dataset.time) {
      selectedSlot = b.dataset.time;
      renderSlots();
      renderBookActions();
      Array.from(root.querySelectorAll("[data-time]"))
        .find((b) => b.dataset.time === selectedSlot)
        ?.focus({ preventScroll: true });
      return;
    }
    switch (b.dataset.act) {
      case "send":
        sendRequest();
        break;
      case "start":
        go(0);
        break;
      case "next":
        if (interests.size) go(editing === 0 ? 3 : 1);
        break;
      case "back":
        go(editing !== null ? 3 : step - 1);
        break;
      case "prevweek":
        moveWeek(-1);
        break;
      case "nextweek":
        moveWeek(1);
        break;
      case "date":
        try {
          $("dateInput").showPicker();
        } catch {
          $("dateInput").focus();
          $("dateInput").click();
        }
        break;
      case "book":
        confirmBooking();
        break;
      case "skip":
        booking = null;
        booked = false;
        go(3);
        break;
      case "edit":
        editing = Number(b.dataset.index);
        go(editing);
        break;
      case "resume":
        go(2);
        if (loadFailed) loadSessions();
        break;
      case "copy":
        copyMeeting();
        break;
      case "ics":
        downloadICS();
        break;
    }
  });
  if (CONFIG.logoUrl) {
    root.querySelectorAll(".logo").forEach((img) => {
      img.onload = () => {
        img.classList.add("ready");
        img.closest(".brand-anchor").hidden = false;
      };
      img.onerror = () => {
        img.classList.remove("ready");
        img.closest(".brand-anchor").hidden = true;
      };
      img.src = CONFIG.logoUrl;
    });
  }
  render(false);
}
