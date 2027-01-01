/* ==========================================================================
   THE ALPINE TWELVE — Interactive Application Logic
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ALPINE_DATA;
  const CORRECT_PASS = "ski123";
  // Saturday 16 Jan 2027, 05:30 GMT — First Pint at The Red Lion, Gatwick
  const RED_LION_TARGET = new Date("2027-01-16T05:30:00Z").getTime();

  const WRONG_PASS_QUIPS = [
    "Non. The French lift operator just lit a cigarette and ignored you. Try again.",
    "C'est interdit. Even a Parisian waiter looked friendlier than that password.",
    "Sacre bleu — wrong code. Hint: it's the most obvious ski password on earth.",
    "Accès refusé. The chalet sauna remains locked until you enter the passphrase."
  ];

  const NESBITT_MESSAGES = [
    "Authenticating with French lift authorities…",
    "Negotiating baguette & Reblochon tariffs…",
    "Confirming pint allocation at The Red Lion…",
    "Calibrating chalet sauna to British standards…"
  ];

  let wrongAttempts = 0;
  let currentPhotoIdx = 0;
  let activeCrawlPlan = "carnage";
  let activeBarFilter = "all";
  let activeMapFilter = "all";
  let activeRunDiff = "all";
  let activeRunVibe = "all";

  let checklistState = loadJSON("alpine12_checklist", {});
  let dayPlanIds = loadJSON("alpine12_dayplan", [10, 1]); // Starter: Bergers + La Sarenne
  let gameReadyState = loadJSON("alpine12_games_ready", { wolly: false, trumps: false, battleshits: false });

  let leafletMap = null;
  let mapMarkers = {};
  let mapLayerGroup = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ------------------------------------------------------------------------
     1. PASSWORD GATE (CARTOON MOUNTAIN) + JAMES NESBITT RAPID SPIN
     ------------------------------------------------------------------------ */
  function initGate() {
    const overlay = document.getElementById("gateOverlay");
    const siteShell = document.getElementById("siteShell");
    const gateCard = document.getElementById("gateCard");
    const nesbittStage = document.getElementById("nesbittStage");
    const form = document.getElementById("gateForm");
    const input = document.getElementById("gatePassword");
    const errorEl = document.getElementById("gateError");
    const replayBtn = document.getElementById("replayGateBtn");

    let unlocked = false;
    try {
      unlocked = sessionStorage.getItem("alpine12_unlocked") === "1";
    } catch {
      unlocked = false;
    }

    if (unlocked) {
      overlay.classList.add("hidden");
      siteShell.classList.remove("locked");
    } else {
      siteShell.classList.add("locked");
      setTimeout(() => input && input.focus(), 120);
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (input.value || "").trim().toLowerCase();
      if (val === CORRECT_PASS) {
        errorEl.textContent = "";
        runNesbittSequence();
      } else {
        errorEl.textContent = WRONG_PASS_QUIPS[wrongAttempts % WRONG_PASS_QUIPS.length];
        wrongAttempts++;
        input.classList.remove("shake");
        void input.offsetWidth;
        input.classList.add("shake");
        input.select();
      }
    });

    replayBtn.addEventListener("click", () => {
      try { sessionStorage.removeItem("alpine12_unlocked"); } catch {}
      resetGateUI();
      siteShell.classList.add("locked");
      overlay.classList.remove("hidden", "fade-out");
      setTimeout(() => input && input.focus(), 100);
    });

    function resetGateUI() {
      gateCard.classList.remove("hidden");
      nesbittStage.classList.add("hidden");
      input.value = "";
      errorEl.textContent = "";
      const frame = document.getElementById("nesbittFrame");
      const ring = document.getElementById("nesbittRing");
      const stamp = document.getElementById("nesbittStamp");
      frame.classList.remove("spinning", "landed");
      ring.classList.remove("settled");
      stamp.classList.remove("visible");
    }

    function runNesbittSequence() {
      const frame = document.getElementById("nesbittFrame");
      const ring = document.getElementById("nesbittRing");
      const status = document.getElementById("nesbittStatus");
      const stamp = document.getElementById("nesbittStamp");

      gateCard.classList.add("hidden");
      nesbittStage.classList.remove("hidden");

      frame.classList.remove("spinning", "landed");
      ring.classList.remove("settled");
      stamp.classList.remove("visible");
      void frame.offsetWidth;
      frame.classList.add("spinning");

      status.textContent = NESBITT_MESSAGES[0];
      setTimeout(() => { status.textContent = NESBITT_MESSAGES[1]; }, 720);
      setTimeout(() => { status.textContent = NESBITT_MESSAGES[2]; }, 1440);
      setTimeout(() => { status.textContent = NESBITT_MESSAGES[3]; }, 2150);

      setTimeout(() => {
        frame.classList.remove("spinning");
        frame.classList.add("landed");
        ring.classList.add("settled");
        status.textContent = "Welcome, The Alpine Twelve.";
        stamp.classList.add("visible");
      }, 2850);

      setTimeout(() => {
        try { sessionStorage.setItem("alpine12_unlocked", "1"); } catch {}
        siteShell.classList.remove("locked");
        overlay.classList.add("fade-out");
        setTimeout(() => {
          overlay.classList.add("hidden");
        }, 560);
      }, 3950);
    }
  }

  /* ------------------------------------------------------------------------
     2. LANGUAGE SELECTOR (TOP & BOTTOM) + HORATIO NELSON POPUP
     ------------------------------------------------------------------------ */
  function initLanguageSwitcher() {
    const modal = document.getElementById("nelsonModal");
    const returnBtn = document.getElementById("returnEnglishBtn");

    function setActiveLang(lang) {
      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });
    }

    function closeToEnglish() {
      modal.classList.add("hidden");
      setActiveLang("en");
      showToast("Returned to English.");
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang === "fr") {
          setActiveLang("fr");
          modal.classList.remove("hidden");
        } else {
          setActiveLang("en");
          modal.classList.add("hidden");
        }
      });
    });

    returnBtn.addEventListener("click", closeToEnglish);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeToEnglish();
    });
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("hidden") && e.key === "Escape") closeToEnglish();
    });
  }

  /* ------------------------------------------------------------------------
     3. LIVE COUNTDOWN TO FIRST PINT AT THE RED LION, GATWICK
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const dEl = document.getElementById("cdDays");
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMins");
    const sEl = document.getElementById("cdSecs");
    const miniEl = document.getElementById("miniCountdown");

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, "0");
    }

    function tick() {
      const diff = RED_LION_TARGET - Date.now();
      if (diff <= 0) {
        if (dEl) dEl.textContent = "00";
        if (hEl) hEl.textContent = "00";
        if (mEl) mEl.textContent = "00";
        if (sEl) sEl.textContent = "00";
        if (miniEl) miniEl.textContent = "PINTS TIME!";
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (dEl) dEl.textContent = pad(days);
      if (hEl) hEl.textContent = pad(hours);
      if (mEl) mEl.textContent = pad(mins);
      if (sEl) sEl.textContent = pad(secs);
      if (miniEl) miniEl.textContent = `${days}d ${pad(hours)}h ${pad(mins)}m`;
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     4. NAVIGATION TABS
     ------------------------------------------------------------------------ */
  function switchTab(tabId, opts = {}) {
    const tabs = document.querySelectorAll(".nav-tab");
    const panels = document.querySelectorAll(".tab-panel");

    tabs.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    panels.forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tabId}`);
    });

    if (!opts.keepScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (tabId === "map") {
      ensureMapInitialized();
      setTimeout(() => {
        if (leafletMap) leafletMap.invalidateSize();
        if (opts.focusMapId) focusMapMarker(opts.focusMapId);
      }, 140);
    }

    setTimeout(refreshScrollHints, 60);
    setTimeout(refreshScrollHints, 220);
  }

  const scrollHintUpdaters = [];

  function refreshScrollHints() {
    scrollHintUpdaters.forEach((fn) => fn());
  }

  function initScrollHints() {
    document.querySelectorAll(".plan-switcher, .filter-bar").forEach((strip) => {
      if (strip.parentElement && strip.parentElement.classList.contains("scroll-strip-wrap")) return;

      const wrap = document.createElement("div");
      wrap.className = "scroll-strip-wrap";
      strip.parentNode.insertBefore(wrap, strip);
      wrap.appendChild(strip);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scroll-strip-hint";
      btn.setAttribute("aria-label", "Scroll options right");
      btn.innerHTML = "<span>›</span>";
      wrap.appendChild(btn);

      function update() {
        const canScroll = strip.scrollWidth > strip.clientWidth + 4;
        const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 8;
        btn.classList.toggle("at-end", !canScroll || atEnd);
      }

      strip.addEventListener("scroll", update, { passive: true });
      btn.addEventListener("click", () => {
        strip.scrollBy({ left: 170, behavior: "smooth" });
      });

      strip.querySelectorAll("button").forEach((pill) => {
        pill.addEventListener("click", () => {
          try {
            pill.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
          } catch {}
          setTimeout(update, 260);
        });
      });

      scrollHintUpdaters.push(update);
      update();
    });

    window.addEventListener("resize", refreshScrollHints);
    setTimeout(refreshScrollHints, 180);
    setTimeout(refreshScrollHints, 650);
  }

  function initNavigation() {
    const navEl = document.getElementById("mainNav");
    const hintBtn = document.getElementById("navScrollHint");

    function updateNavHint() {
      if (!navEl || !hintBtn) return;
      const canScroll = navEl.scrollWidth > navEl.clientWidth + 4;
      const atEnd = navEl.scrollLeft + navEl.clientWidth >= navEl.scrollWidth - 8;
      hintBtn.classList.toggle("at-end", !canScroll || atEnd);
    }

    if (navEl && hintBtn) {
      navEl.addEventListener("scroll", updateNavHint, { passive: true });
      window.addEventListener("resize", updateNavHint);
      hintBtn.addEventListener("click", () => {
        navEl.scrollBy({ left: 150, behavior: "smooth" });
      });
      scrollHintUpdaters.push(updateNavHint);
      setTimeout(updateNavHint, 120);
      setTimeout(updateNavHint, 600);
    }

    initScrollHints();

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.tab);
        try {
          btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
        } catch {}
      });
    });

    document.getElementById("brandHome").addEventListener("click", () => switchTab("itinerary"));

    document.addEventListener("click", (e) => {
      const restBtn = e.target.closest("[data-jump-restaurant]");
      if (restBtn) {
        e.preventDefault();
        switchTab("food", { keepScroll: true });
        setTimeout(() => {
          const target = document.getElementById("restaurantOptions");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
        return;
      }
      const mapBtn = e.target.closest("[data-jump-map]");
      if (mapBtn) {
        switchTab("map", { focusMapId: mapBtn.getAttribute("data-jump-map") });
        return;
      }
      const tabLink = e.target.closest("[data-jump-tab]");
      if (tabLink) {
        e.preventDefault();
        switchTab(tabLink.getAttribute("data-jump-tab"));
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. CHALET PHOTO GALLERY & FULLSCREEN LIGHTBOX
     ------------------------------------------------------------------------ */
  function initGallery() {
    const mainImg = document.getElementById("galleryMainImg");
    const titleEl = document.getElementById("galleryCaptionTitle");
    const counterEl = document.getElementById("galleryCounter");
    const thumbsWrap = document.getElementById("galleryThumbs");
    const prevBtn = document.getElementById("galleryPrev");
    const nextBtn = document.getElementById("galleryNext");

    const photos = DATA.chaletPhotos;

    thumbsWrap.innerHTML = photos.map((p, idx) => `
      <button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-idx="${idx}" aria-label="View photo ${idx + 1}: ${p.title}">
        <img src="${p.url}" alt="${p.title}" loading="lazy" />
      </button>
    `).join("");

    function renderPhoto(idx) {
      currentPhotoIdx = (idx + photos.length) % photos.length;
      const item = photos[currentPhotoIdx];
      mainImg.src = item.url;
      mainImg.alt = item.title;
      titleEl.innerHTML = `<strong>${item.title}</strong><br><span style="font-weight:400;font-size:13px;opacity:0.9;">${item.caption}</span>`;
      counterEl.textContent = `${currentPhotoIdx + 1} / ${photos.length} · Erna Low Gallery`;

      thumbsWrap.querySelectorAll(".gallery-thumb").forEach((t, i) => {
        t.classList.toggle("active", i === currentPhotoIdx);
      });
    }

    prevBtn.addEventListener("click", () => renderPhoto(currentPhotoIdx - 1));
    nextBtn.addEventListener("click", () => renderPhoto(currentPhotoIdx + 1));

    thumbsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".gallery-thumb");
      if (btn) renderPhoto(Number(btn.dataset.idx));
    });

    mainImg.addEventListener("click", () => {
      const item = photos[currentPhotoIdx];
      openLightbox(item.url, `${item.title} — ${item.caption}`);
    });

    // Touch swipe left/right on mobile chalet gallery
    let swipeStartX = 0;
    mainImg.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) swipeStartX = e.touches[0].clientX;
    }, { passive: true });
    mainImg.addEventListener("touchend", (e) => {
      if (!swipeStartX || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - swipeStartX;
      swipeStartX = 0;
      if (Math.abs(dx) > 40) {
        renderPhoto(dx < 0 ? currentPhotoIdx + 1 : currentPhotoIdx - 1);
      }
    }, { passive: true });

    renderPhoto(0);

    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightboxClose");

    lbClose.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("hidden") && e.key === "Escape") closeLightbox();
    });

    // Interactive Zoom & Pan for Lightbox
    lightboxZoom = createZoomPan(
      document.getElementById("lightboxStage"),
      document.getElementById("lightboxImg"),
      document.getElementById("lbZoomPct")
    );
    document.getElementById("lbZoomIn").addEventListener("click", () => lightboxZoom.step(0.5));
    document.getElementById("lbZoomOut").addEventListener("click", () => lightboxZoom.step(-0.5));
    document.getElementById("lbZoomReset").addEventListener("click", () => lightboxZoom.reset());

    // Interactive Zoom & Pan for Official 2026/27 Piste Map card
    const pisteViewport = document.getElementById("pisteZoomViewport");
    const pisteImg = document.getElementById("pisteMapPreviewImg");
    const pistePct = document.getElementById("pisteZoomPct");
    if (pisteViewport && pisteImg) {
      const pisteZoom = createZoomPan(pisteViewport, pisteImg, pistePct);
      document.getElementById("pisteZoomIn").addEventListener("click", () => pisteZoom.step(0.5));
      document.getElementById("pisteZoomOut").addEventListener("click", () => pisteZoom.step(-0.5));
      document.getElementById("pisteZoomReset").addEventListener("click", () => pisteZoom.reset());
      document.getElementById("pisteFullscreenBtn").addEventListener("click", () => {
        openLightbox(pisteImg.src, "Official Espace Alpe d'Huez 2026/27 Piste Map (250km Grand Domaine) — Pinch, scroll or drag to explore");
      });
    }
  }

  let lightboxZoom = null;

  function createZoomPan(viewport, img, pctEl) {
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let pinchMidStartX = 0;
    let pinchMidStartY = 0;
    let pinchTxStart = 0;
    let pinchTyStart = 0;
    let lastTapTime = 0;
    const activePointers = new Map();

    function apply() {
      if (scale <= 1) {
        scale = 1;
        tx = 0;
        ty = 0;
      } else {
        const maxX = (viewport.clientWidth * (scale - 1)) / 2 + 140;
        const maxY = (viewport.clientHeight * (scale - 1)) / 2 + 140;
        tx = Math.max(-maxX, Math.min(maxX, tx));
        ty = Math.max(-maxY, Math.min(maxY, ty));
      }
      img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      if (pctEl) pctEl.textContent = `${Math.round(scale * 100)}%`;
    }

    function setScale(next) {
      scale = Math.max(1, Math.min(4, next));
      apply();
    }

    function pairMetrics(p1, p2) {
      return {
        dist: Math.hypot(p1.x - p2.x, p1.y - p2.y),
        midX: (p1.x + p2.x) / 2,
        midY: (p1.y + p2.y) / 2
      };
    }

    viewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.3 : -0.3;
      setScale(scale + delta);
    }, { passive: false });

    viewport.addEventListener("dblclick", (e) => {
      if (e.target.closest("button")) return;
      setScale(scale > 1.2 ? 1 : 2.2);
    });

    // Prevent iOS Safari native page pinch-zoom inside map viewports
    viewport.addEventListener("gesturestart", (e) => e.preventDefault(), { passive: false });
    viewport.addEventListener("gesturechange", (e) => e.preventDefault(), { passive: false });

    // Touch pinch-to-zoom fallback for browsers where PointerEvent multi-touch varies
    viewport.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        dragging = false;
        const m = pairMetrics(
          { x: e.touches[0].clientX, y: e.touches[0].clientY },
          { x: e.touches[1].clientX, y: e.touches[1].clientY }
        );
        pinchStartDist = Math.max(10, m.dist);
        pinchStartScale = scale;
        pinchMidStartX = m.midX;
        pinchMidStartY = m.midY;
        pinchTxStart = tx;
        pinchTyStart = ty;
        viewport.classList.add("dragging");
      }
    }, { passive: true });

    viewport.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const m = pairMetrics(
          { x: e.touches[0].clientX, y: e.touches[0].clientY },
          { x: e.touches[1].clientX, y: e.touches[1].clientY }
        );
        scale = Math.max(1, Math.min(4, pinchStartScale * (m.dist / pinchStartDist)));
        tx = pinchTxStart + (m.midX - pinchMidStartX);
        ty = pinchTyStart + (m.midY - pinchMidStartY);
        apply();
      }
    }, { passive: false });

    viewport.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) {
        pinchStartDist = 0;
        viewport.classList.remove("dragging");
      }
      // Mobile double-tap to zoom in/out
      if (e.touches.length === 0 && e.changedTouches.length === 1 && !e.target.closest("button")) {
        const now = Date.now();
        if (now - lastTapTime < 290) {
          setScale(scale > 1.2 ? 1 : 2.2);
          lastTapTime = 0;
        } else {
          lastTapTime = now;
        }
      }
    }, { passive: true });

    // Multi-touch PointerEvents for smooth 2-finger pinch & 1-finger/mouse drag-pan
    viewport.addEventListener("pointerdown", (e) => {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        dragging = false;
        const pts = Array.from(activePointers.values());
        const m = pairMetrics(pts[0], pts[1]);
        pinchStartDist = Math.max(10, m.dist);
        pinchStartScale = scale;
        pinchMidStartX = m.midX;
        pinchMidStartY = m.midY;
        pinchTxStart = tx;
        pinchTyStart = ty;
        viewport.classList.add("dragging");
        return;
      }

      if (e.target.closest("button")) return;
      if (scale <= 1 || pinchStartDist > 0) return;
      dragging = true;
      startX = e.clientX - tx;
      startY = e.clientY - ty;
      viewport.classList.add("dragging");
      try { viewport.setPointerCapture(e.pointerId); } catch {}
    });

    viewport.addEventListener("pointermove", (e) => {
      if (activePointers.has(e.pointerId)) {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (activePointers.size === 2 && pinchStartDist > 0) {
        const pts = Array.from(activePointers.values());
        const m = pairMetrics(pts[0], pts[1]);
        scale = Math.max(1, Math.min(4, pinchStartScale * (m.dist / pinchStartDist)));
        tx = pinchTxStart + (m.midX - pinchMidStartX);
        ty = pinchTyStart + (m.midY - pinchMidStartY);
        apply();
        return;
      }

      if (!dragging || pinchStartDist > 0) return;
      tx = e.clientX - startX;
      ty = e.clientY - startY;
      apply();
    });

    function endPointer(e) {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) {
        pinchStartDist = 0;
      }
      if (dragging) {
        dragging = false;
        try { viewport.releasePointerCapture(e.pointerId); } catch {}
      }
      if (activePointers.size === 0) {
        viewport.classList.remove("dragging");
      }
    }

    viewport.addEventListener("pointerup", endPointer);
    viewport.addEventListener("pointercancel", endPointer);

    return {
      step(delta) { setScale(scale + delta); },
      reset() { scale = 1; tx = 0; ty = 0; apply(); }
    };
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCaption").textContent = caption || "";
    if (lightboxZoom) lightboxZoom.reset();
    lb.classList.remove("hidden");
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
  }

  /* ------------------------------------------------------------------------
     6. FOOD OPTIONS TAB — SUPERMARKETS & GROUP CHECKLIST
     ------------------------------------------------------------------------ */
  function initFoodTab() {
    const grid = document.getElementById("foodStoresGrid");
    grid.innerHTML = DATA.foodStores.map((store) => `
      <article class="info-card ${store.featured ? "featured-store" : ""}">
        <div>
          <div class="tag-row">
            <span class="pill ${store.featured ? "pill-cyan" : "pill-navy"}">${store.badge}</span>
            <span class="pill pill-coral">${store.distance}</span>
          </div>
          <h3>${store.name}</h3>
          <div class="card-meta">📍 ${store.address}</div>
          <div class="card-meta">🕒 ${store.hours}</div>
          <p class="card-desc">${store.desc}</p>
          <div class="card-banter">💬 ${store.banter}</div>
        </div>
        <div>
          <button type="button" class="btn-outline" data-jump-map="${store.mapId}">Show on Resort Map →</button>
        </div>
      </article>
    `).join("");

    renderChecklist();

    document.getElementById("resetChecklistBtn").addEventListener("click", () => {
      checklistState = {};
      saveJSON("alpine12_checklist", checklistState);
      renderChecklist();
      showToast("Shopping checklist reset!");
    });
  }

  function renderChecklist() {
    const wrap = document.getElementById("shoppingChecklist");
    const countEl = document.getElementById("checklistCount");

    const doneCount = DATA.shoppingChecklist.filter((i) => checklistState[i.id]).length;
    countEl.textContent = `${doneCount} / ${DATA.shoppingChecklist.length} Sorted`;

    wrap.innerHTML = DATA.shoppingChecklist.map((item) => {
      const checked = Boolean(checklistState[item.id]);
      return `
        <label class="check-item ${checked ? "checked" : ""}">
          <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
          <div>
            <span class="check-text">${item.text}</span>
            <span class="check-sub">${item.sub}</span>
          </div>
        </label>
      `;
    }).join("");

    wrap.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        checklistState[cb.dataset.checkId] = cb.checked;
        saveJSON("alpine12_checklist", checklistState);
        renderChecklist();
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. DRINK OPTIONS TAB — BAR CRAWL PLANS + BAR DIRECTORY
     ------------------------------------------------------------------------ */
  function initDrinkTab() {
    document.querySelectorAll(".plan-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCrawlPlan = btn.dataset.plan;
        document.querySelectorAll(".plan-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderCrawlPlan();
      });
    });

    document.querySelectorAll("[data-bar-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeBarFilter = btn.dataset.barFilter;
        document.querySelectorAll("[data-bar-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderBarsDirectory();
      });
    });

    renderCrawlPlan();
    renderBarsDirectory();
  }

  function renderCrawlPlan() {
    const plan = DATA.crawlPlans[activeCrawlPlan];
    const container = document.getElementById("crawlPlanContainer");

    container.innerHTML = `
      <div class="crawl-header">
        <div>
          <span class="pill pill-coral" style="margin-bottom:8px;">${plan.tag}</span>
          <h3>${plan.name}</h3>
          <p>${plan.summary}</p>
        </div>
        <div style="text-align:right;">
          <span class="fact-chip-label">Est. Damage</span>
          <strong style="font-size:18px;color:var(--el-navy);">${plan.budget}</strong>
        </div>
      </div>
      <div class="crawl-timeline">
        ${plan.stops.map((stop) => `
          <div class="crawl-stop">
            <div class="crawl-time">${stop.time}</div>
            <div>
              <h4>${stop.venue}</h4>
              <p>${stop.detail}</p>
            </div>
            <div>
              <button type="button" class="btn-outline" data-jump-map="${stop.mapId}">Pin on Map</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderBarsDirectory() {
    const grid = document.getElementById("barsDirectoryGrid");
    const items = activeBarFilter === "all"
      ? DATA.barsDirectory
      : DATA.barsDirectory.filter((b) => b.vibe === activeBarFilter);

    grid.innerHTML = items.map((bar) => `
      <article class="info-card">
        <div>
          <div class="tag-row">
            <span class="pill pill-cyan">${bar.vibeLabel}</span>
            <span class="pill pill-navy">${bar.price}</span>
          </div>
          <h3>${bar.name}</h3>
          <div class="card-meta">📍 ${bar.location}</div>
          <div class="card-meta">🕒 ${bar.hours}</div>
          <p class="card-desc">${bar.desc}</p>
          <div class="card-banter">🍺 ${bar.banter}</div>
        </div>
        <div>
          <button type="button" class="btn-outline" data-jump-map="${bar.mapId}">Locate on Map →</button>
        </div>
      </article>
    `).join("");
  }

  /* ------------------------------------------------------------------------
     8. GAMES TAB
     ------------------------------------------------------------------------ */
  function initGamesTab() {
    function syncButtons() {
      document.querySelectorAll("[data-game-ready]").forEach((btn) => {
        const key = btn.dataset.gameReady;
        const isReady = Boolean(gameReadyState[key]);
        btn.textContent = isReady ? "✓ You're Locked In" : "Count Me In";
        btn.classList.toggle("added", isReady);
      });
    }

    document.querySelectorAll("[data-game-ready]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.gameReady;
        gameReadyState[key] = !gameReadyState[key];
        saveJSON("alpine12_games_ready", gameReadyState);
        syncButtons();
        showToast(gameReadyState[key] ? "Locked in! We'll build this game next." : "Removed from game lobby.");
      });
    });

    syncButtons();
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE RESORT MAP (LEAFLET + RICH DESCRIPTIONS + SPA)
     ------------------------------------------------------------------------ */
  const CAT_STYLES = {
    chalet: { color: "#e7494a", icon: "🏠", label: "Our Chalet" },
    lift: { color: "#1e73be", icon: "🚡", label: "Ski Lifts" },
    food: { color: "#00594c", icon: "🛒", label: "Food Stores" },
    bar: { color: "#d97706", icon: "🍺", label: "Bars & Après" },
    facility: { color: "#4f46e5", icon: "🧖", label: "Facilities & Spas" }
  };

  function ensureMapInitialized() {
    if (leafletMap) return;
    if (typeof window.L === "undefined") {
      document.getElementById("resortMap").innerHTML =
        `<div style="padding:40px;text-align:center;color:var(--el-navy);">Interactive map tiles require an internet connection — view the official piste map below!</div>`;
      return;
    }

    leafletMap = L.map("resortMap", {
      center: [45.0912, 6.0748],
      zoom: 15,
      scrollWheelZoom: true
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18
    }).addTo(leafletMap);

    L.tileLayer("https://tiles.opensnowmap.org/pistes/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenSnowMap",
      maxZoom: 18,
      opacity: 0.9
    }).addTo(leafletMap);

    mapLayerGroup = L.layerGroup().addTo(leafletMap);
    renderMapPins();
  }

  function renderMapPins() {
    const listEl = document.getElementById("mapPoiList");
    const locations = activeMapFilter === "all"
      ? DATA.mapLocations
      : DATA.mapLocations.filter((l) => l.category === activeMapFilter);

    listEl.innerHTML = locations.map((loc) => {
      const st = CAT_STYLES[loc.category];
      return `
        <button type="button" class="map-poi-item" data-poi-id="${loc.id}">
          <div class="map-poi-name">
            <span>${st.icon} ${loc.name}</span>
          </div>
          <div class="map-poi-sub" style="font-weight:600;color:var(--el-coral);">${st.label} · ${loc.distance}</div>
          <div class="map-poi-sub" style="margin-top:3px;">${loc.short}</div>
        </button>
      `;
    }).join("");

    listEl.querySelectorAll(".map-poi-item").forEach((btn) => {
      btn.addEventListener("click", () => focusMapMarker(btn.dataset.poiId));
    });

    if (!leafletMap || !mapLayerGroup) return;

    mapLayerGroup.clearLayers();
    mapMarkers = {};

    locations.forEach((loc) => {
      const st = CAT_STYLES[loc.category];
      const divIcon = L.divIcon({
        className: "",
        html: `<div class="custom-pin" style="background:${st.color};">${st.icon}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: divIcon }).addTo(mapLayerGroup);
      marker.bindPopup(`
        <div style="font-family:Poppins,sans-serif;max-width:255px;">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:${st.color};margin-bottom:3px;">${st.label} · ${loc.distance}</div>
          <strong style="font-size:14px;color:#131e3a;display:block;margin-bottom:5px;">${loc.name}</strong>
          <div style="font-size:12.5px;color:#4a5568;line-height:1.45;">${loc.desc}</div>
        </div>
      `);

      mapMarkers[loc.id] = marker;
    });
  }

  function focusMapMarker(id) {
    const loc = DATA.mapLocations.find((l) => l.id === id);
    if (!loc) return;

    if (activeMapFilter !== "all" && loc.category !== activeMapFilter) {
      activeMapFilter = "all";
      document.querySelectorAll("[data-map-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.mapFilter === "all");
      });
      renderMapPins();
    }

    document.querySelectorAll(".map-poi-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.poiId === id);
    });

    const marker = mapMarkers[id];
    if (leafletMap && marker) {
      leafletMap.flyTo([loc.lat, loc.lng], 16, { duration: 0.7 });
      setTimeout(() => marker.openPopup(), 350);
    }
  }

  function initMapControls() {
    document.querySelectorAll("[data-map-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMapFilter = btn.dataset.mapFilter;
        document.querySelectorAll("[data-map-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderMapPins();
      });
    });

    document.getElementById("centerChaletBtn").addEventListener("click", () => {
      ensureMapInitialized();
      focusMapMarker("chalet-hq");
    });

    renderMapPins();
  }

  /* ------------------------------------------------------------------------
     10. SKIING IDEAS TAB — 16 COLOUR-CODED RUNS & BUILD YOUR DAY PLANNER
     ------------------------------------------------------------------------ */
  function initSkiingTab() {
    const safetyModal = document.getElementById("blackSafetyModal");
    const acceptBlackBtn = document.getElementById("acceptBlackRiskBtn");
    const toGreenBtn = document.getElementById("blackToGreenBtn");

    function openSafetyModal() {
      if (!safetyModal) return;
      safetyModal.classList.remove("hidden");
      const frame = document.getElementById("safetyVideoFrame");
      if (frame && frame.dataset.src && frame.src !== frame.dataset.src) {
        frame.src = frame.dataset.src;
      }
      const vid = document.getElementById("safetyVideoEl");
      if (vid) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      }
    }

    function closeSafetyModal() {
      if (!safetyModal) return;
      safetyModal.classList.add("hidden");
      const frame = document.getElementById("safetyVideoFrame");
      if (frame && frame.dataset.src) {
        frame.src = "";
      }
      const vid = document.getElementById("safetyVideoEl");
      if (vid) {
        vid.pause();
      }
    }

    function applyRunDiff(diff) {
      activeRunDiff = diff;
      document.querySelectorAll("[data-run-diff]").forEach((b) => {
        b.classList.toggle("active", b.dataset.runDiff === diff);
      });
      renderRuns();
    }

    document.querySelectorAll("[data-run-diff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.runDiff === "black" && safetyModal) {
          openSafetyModal();
          return;
        }
        applyRunDiff(btn.dataset.runDiff);
      });
    });

    if (safetyModal) {
      acceptBlackBtn.addEventListener("click", () => {
        closeSafetyModal();
        applyRunDiff("black");
        showToast("⚠️ Black runs unlocked. Don't say you weren't warned.");
      });
      toGreenBtn.addEventListener("click", () => {
        closeSafetyModal();
        applyRunDiff("green");
        showToast("Wise choice. Sensible green runs loaded.");
      });
      safetyModal.addEventListener("click", (e) => {
        if (e.target === safetyModal) closeSafetyModal();
      });
      document.addEventListener("keydown", (e) => {
        if (!safetyModal.classList.contains("hidden") && e.key === "Escape") {
          closeSafetyModal();
        }
      });
    }

    document.querySelectorAll("[data-run-vibe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRunVibe = btn.dataset.runVibe;
        document.querySelectorAll("[data-run-vibe]").forEach((b) => b.classList.toggle("active", b === btn));
        renderRuns();
      });
    });

    document.getElementById("clearDayPlanBtn").addEventListener("click", () => {
      dayPlanIds = [];
      saveJSON("alpine12_dayplan", dayPlanIds);
      renderRuns();
      showToast("Ski day plan cleared.");
    });

    document.getElementById("copyDayPlanBtn").addEventListener("click", () => {
      const selected = DATA.skiRuns.filter((r) => dayPlanIds.includes(r.rank));
      if (!selected.length) {
        showToast("Add at least one run to your day plan first!");
        return;
      }
      const totalKm = selected.reduce((sum, r) => sum + r.lengthKm, 0).toFixed(1);
      const totalVert = selected.reduce((sum, r) => sum + r.verticalM, 0).toLocaleString();
      const text = [
        "⛷️ THE ALPINE TWELVE — SKI DAY PLAN (Alpe d'Huez)",
        ...selected.map((r, i) => `${i + 1}. ${r.name} (${r.diffLabel} · ${r.lengthKm}km)`),
        `Total: ${totalKm} km | ${totalVert}m vertical drop — straight to La Folie Douce at 14:00!`
      ].join("\n");

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(() => showToast("Day plan copied for the WhatsApp group!"))
          .catch(() => showToast("Plan ready — select runs above to share!"));
      } else {
        showToast("Day plan built! Ready for the group chat.");
      }
    });

    renderRuns();
  }

  function updatePlannerSummary() {
    const selected = DATA.skiRuns.filter((r) => dayPlanIds.includes(r.rank));
    const totalKm = selected.reduce((sum, r) => sum + r.lengthKm, 0);
    const totalVert = selected.reduce((sum, r) => sum + r.verticalM, 0);
    const pintsEarned = Math.max(1, Math.round((totalKm / 5 + totalVert / 900) * 10) / 10);

    let quadRating = "Warm-Up Jog";
    if (totalKm >= 35 || totalVert >= 4000) quadRating = "Full Thigh Destruction";
    else if (totalKm >= 18 || totalVert >= 2000) quadRating = "Heroic Shift";
    else if (totalKm >= 8) quadRating = "Solid Morning Graft";
    else if (selected.length === 0) quadRating = "Straight to the Bar";

    document.getElementById("planCount").textContent = selected.length;
    document.getElementById("planKm").textContent = `${totalKm.toFixed(1)} km`;
    document.getElementById("planVert").textContent = `${totalVert.toLocaleString()} m`;
    document.getElementById("planQuad").textContent = quadRating;
    document.getElementById("planPints").textContent = selected.length ? `${pintsEarned} Pints` : "2 Pints (Sympathy)";
  }

  function renderRuns() {
    const grid = document.getElementById("skiRunsGrid");
    const filtered = DATA.skiRuns.filter((r) => {
      const okDiff = activeRunDiff === "all" || r.difficulty === activeRunDiff;
      const okVibe = activeRunVibe === "all" || r.vibe === activeRunVibe;
      return okDiff && okVibe;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="info-card" style="grid-column:1/-1;text-align:center;">
          <h3>No runs match that combo</h3>
          <p class="card-desc">Reset a filter above to see all 16 colour-coded Alpe d'Huez routes.</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map((run) => {
        const isAdded = dayPlanIds.includes(run.rank);
        return `
          <article class="run-card ${isAdded ? "selected" : ""}">
            <div>
              <div class="run-head">
                <div>
                  <span class="run-rank">ROUTE #${String(run.rank).padStart(2, "0")} · ${run.vibeLabel}</span>
                  <h3>${run.name}</h3>
                </div>
                <span class="diff-badge diff-${run.difficulty}">${run.diffLabel}</span>
              </div>
              <div class="run-metrics">
                <span>📏 ${run.lengthKm} km</span>
                <span>⬇️ ${run.verticalM.toLocaleString()}m vertical</span>
                <span>⏱️ ~${run.estMins} mins</span>
              </div>
              <p class="run-desc">${run.desc}</p>
              <div class="card-banter">⛷️ ${run.banter}</div>
            </div>
            <div class="run-footer">
              <span class="run-lift">🚡 Access: <strong>${run.lift}</strong></span>
              <button type="button" class="add-day-btn ${isAdded ? "added" : ""}" data-toggle-run="${run.rank}">
                ${isAdded ? "✓ In My Day" : "+ Add to Day"}
              </button>
            </div>
          </article>
        `;
      }).join("");
    }

    grid.querySelectorAll("[data-toggle-run]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.toggleRun);
        if (dayPlanIds.includes(id)) {
          dayPlanIds = dayPlanIds.filter((x) => x !== id);
        } else {
          dayPlanIds.push(id);
        }
        saveJSON("alpine12_dayplan", dayPlanIds);
        renderRuns();
      });
    });

    updatePlannerSummary();
  }

  /* ------------------------------------------------------------------------
     11. BATTLESHITS — CAMMERS' CHALET SIEGE (6x6 EASILY WINNABLE BATTLESHIPS)
     ------------------------------------------------------------------------ */
  function initBattleshits() {
    const SIZE = 6;
    const ROWS = ["A", "B", "C", "D", "E", "F"];
    const FLEET_DEF = [
      { id: "fondue", name: "Fondue Dreadnought", size: 4 },
      { id: "texmex", name: "Smithy's Tex-Mex Torpedo", size: 3 },
      { id: "redlion", name: "Red Lion Cruiser", size: 2 },
      { id: "genepi", name: "Génépi Floater", size: 1 }
    ];

    const HIT_QUIPS = [
      "💩 DIRECT HIT! Open a bloody window immediately!",
      "💩 SPLASHBACK! Half the corridor just passed out!",
      "💩 FOUL CONTACT! The chalet smoke alarm is thinking about going off!",
      "💩 VILE HIT! Even the French chalet cleaner refused to enter!"
    ];

    const MISS_QUIPS = [
      "💦 Splash! Clean porcelain — remarkably untouched by Cammers.",
      "💦 Nothing but pine-scented bog water.",
      "💦 Safe square! You can briefly breathe through your nose again.",
      "💦 Clean flush — keep hunting, the whiff is getting stronger."
    ];

    const CAMMERS_DISTRACTED = [
      "Cammers got distracted scrolling his phone on the bog and forgot to fire!",
      "Cammers ran out of loo roll and paused his turn to shout down the hallway!",
      "Cammers took a 4-minute breather to admire his own handiwork — your turn again!"
    ];

    const arena = document.getElementById("battleshitsArena");
    const openBtn = document.getElementById("openBattleshitsBtn");
    const closeBtn = document.getElementById("closeBattleshitsBtn");
    const enemyGridEl = document.getElementById("bsEnemyGrid");
    const playerGridEl = document.getElementById("bsPlayerGrid");
    const fleetListEl = document.getElementById("bsFleetList");
    const logEl = document.getElementById("bsLogText");
    const statsEl = document.getElementById("bsStatsText");
    const playerStatusEl = document.getElementById("bsPlayerStatus");
    const stenchFillEl = document.getElementById("bsStenchFill");
    const stenchTextEl = document.getElementById("bsStenchText");
    const radarBtn = document.getElementById("bsRadarBtn");
    const shuffleBtn = document.getElementById("bsShuffleBtn");
    const newGameBtn = document.getElementById("bsNewGameBtn");
    const forfeitBtn = document.getElementById("bsForfeitBtn");

    const modal = document.getElementById("cammersModal");
    const modalTop = document.getElementById("cammersTopStrip");
    const modalTitle = document.getElementById("cammersTitle");
    const modalDesc = document.getElementById("cammersDesc");
    const modalStats = document.getElementById("cammersStats");
    const modalAgainBtn = document.getElementById("cammersPlayAgainBtn");
    const modalCloseBtn = document.getElementById("cammersCloseBtn");

    if (!arena || !openBtn) return;

    let enemyBoard = null;
    let playerBoard = null;
    let shots = 0;
    let hits = 0;
    let playerHitsTaken = 0;
    let radarLeft = 2;
    let radarCells = new Set();
    let gameOver = false;

    function createBoard() {
      const grid = Array.from({ length: SIZE }, () =>
        Array.from({ length: SIZE }, () => ({ shipId: null, state: "empty" }))
      );
      const ships = [];

      FLEET_DEF.forEach((def) => {
        let placed = false;
        let guard = 0;
        while (!placed && guard++ < 250) {
          const horiz = Math.random() < 0.5;
          const r = Math.floor(Math.random() * (horiz ? SIZE : SIZE - def.size + 1));
          const c = Math.floor(Math.random() * (horiz ? SIZE - def.size + 1 : SIZE));
          let ok = true;
          const coords = [];
          for (let i = 0; i < def.size; i++) {
            const rr = horiz ? r : r + i;
            const cc = horiz ? c + i : c;
            if (grid[rr][cc].shipId !== null) {
              ok = false;
              break;
            }
            coords.push([rr, cc]);
          }
          if (ok) {
            coords.forEach(([rr, cc]) => { grid[rr][cc].shipId = def.id; });
            ships.push({ ...def, coords, hits: 0, sunk: false });
            placed = true;
          }
        }
      });

      return { grid, ships };
    }

    function startNewGame() {
      enemyBoard = createBoard();
      playerBoard = createBoard();
      shots = 0;
      hits = 0;
      playerHitsTaken = 0;
      radarLeft = 2;
      radarCells = new Set();
      gameOver = false;
      logEl.textContent = "🎯 Click any square on Cammers' Bog to drop your first bleach bomb!";
      renderAll();
    }

    function updateStenchMeter() {
      const pct = Math.round((hits / 10) * 100);
      stenchFillEl.style.width = `${pct}%`;
      let txt = "Fresh Alpine Air";
      if (pct >= 100) txt = "☣️ FULL CHALET EVACUATION";
      else if (pct >= 70) txt = "🤢 UN Chemical Incident";
      else if (pct >= 40) txt = "😵 Eyes Watering";
      else if (pct >= 10) txt = "🤨 Suspicious Whiff";
      stenchTextEl.textContent = txt;
    }

    function renderGrid(el, board, isEnemy) {
      let html = `<div class="bs-coord"></div>`;
      for (let c = 1; c <= SIZE; c++) {
        html += `<div class="bs-coord">${c}</div>`;
      }
      for (let r = 0; r < SIZE; r++) {
        html += `<div class="bs-coord">${ROWS[r]}</div>`;
        for (let c = 0; c < SIZE; c++) {
          const cell = board.grid[r][c];
          const key = `${r},${c}`;
          const shipObj = cell.shipId ? board.ships.find((s) => s.id === cell.shipId) : null;
          let cls = "bs-cell " + (isEnemy ? "enemy" : "player");
          let icon = "";

          if (cell.state === "hit") {
            cls += shipObj && shipObj.sunk ? " hit sunk" : " hit";
            icon = shipObj && shipObj.sunk ? "💀" : "💩";
          } else if (cell.state === "miss") {
            cls += " miss";
            icon = "💦";
          } else if (!isEnemy && cell.shipId) {
            cls += " player-ship";
            icon = "🧻";
          } else if (isEnemy && radarCells.has(key)) {
            cls += " radar-glow";
            icon = "💨";
          }

          const disabled = !isEnemy || gameOver || cell.state !== "empty" ? "disabled" : "";
          html += `<button type="button" class="${cls}" data-bs-r="${r}" data-bs-c="${c}" ${disabled} aria-label="${ROWS[r]}${c + 1}">${icon}</button>`;
        }
      }
      el.innerHTML = html;

      if (isEnemy) {
        el.querySelectorAll("button.bs-cell.enemy").forEach((btn) => {
          btn.addEventListener("click", () => {
            fireAtEnemy(Number(btn.dataset.bsR), Number(btn.dataset.bsC));
          });
        });
      }
    }

    function renderAll() {
      renderGrid(enemyGridEl, enemyBoard, true);
      renderGrid(playerGridEl, playerBoard, false);

      fleetListEl.innerHTML = enemyBoard.ships.map((s) => `
        <div class="bs-fleet-pill ${s.sunk ? "flushed" : ""}">
          <span>${s.sunk ? "💀" : "💩"} ${s.name}</span>
          <strong>${s.sunk ? "FLUSHED" : `${s.size} sq`}</strong>
        </div>
      `).join("");

      statsEl.textContent = `Shots: ${shots} · Hits: ${hits}/10`;
      playerStatusEl.textContent = `Your chalet loos: ${10 - playerHitsTaken}/10 intact`;
      radarBtn.textContent = `💨 Sniff Radar (${radarLeft} left)`;
      radarBtn.disabled = gameOver || radarLeft <= 0;
      shuffleBtn.disabled = shots > 0 || gameOver;
      updateStenchMeter();
    }

    function cammersReturnFire(prefixMsg) {
      // Easy-win balance: 38% chance Cammers gets distracted scrolling his phone on the loo!
      if (Math.random() < 0.38) {
        const joke = CAMMERS_DISTRACTED[Math.floor(Math.random() * CAMMERS_DISTRACTED.length)];
        logEl.textContent = `${prefixMsg} · 📱 ${joke}`;
        return;
      }
      const candidates = [];
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          if (playerBoard.grid[r][c].state === "empty") candidates.push([r, c]);
        }
      }
      if (!candidates.length) return;
      const [rr, cc] = candidates[Math.floor(Math.random() * candidates.length)];
      const cell = playerBoard.grid[rr][cc];
      const coord = `${ROWS[rr]}${cc + 1}`;
      if (cell.shipId) {
        cell.state = "hit";
        playerHitsTaken++;
        const ship = playerBoard.ships.find((s) => s.id === cell.shipId);
        ship.hits++;
        if (ship.hits >= ship.size) ship.sunk = true;
        logEl.textContent = `${prefixMsg} · ☣️ Cammers bombed your loo at ${coord}!`;
        if (playerHitsTaken >= 10) {
          finishGame(false);
        }
      } else {
        cell.state = "miss";
        logEl.textContent = `${prefixMsg} · Cammers lobbed one at ${coord} and missed!`;
      }
    }

    function fireAtEnemy(r, c) {
      if (gameOver) return;
      const cell = enemyBoard.grid[r][c];
      if (cell.state !== "empty") return;

      shots++;
      radarCells.delete(`${r},${c}`);
      const coord = `${ROWS[r]}${c + 1}`;

      if (cell.shipId) {
        cell.state = "hit";
        hits++;
        const ship = enemyBoard.ships.find((s) => s.id === cell.shipId);
        ship.hits++;
        if (ship.hits >= ship.size) {
          ship.sunk = true;
          logEl.textContent = `🚽 DOUBLE-FLUSHED at ${coord}! You sank Cammers' ${ship.name}! Fire again!`;
        } else {
          logEl.textContent = `${HIT_QUIPS[hits % HIT_QUIPS.length]} (${coord} — bonus shot, fire again!)`;
        }
        renderAll();
        if (hits >= 10) {
          finishGame(true);
        }
      } else {
        cell.state = "miss";
        const missText = `${MISS_QUIPS[shots % MISS_QUIPS.length]} (${coord})`;
        cammersReturnFire(missText);
        renderAll();
      }
    }

    function runSniffRadar() {
      if (gameOver || radarLeft <= 0) return;
      const unhit = [];
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          if (enemyBoard.grid[r][c].shipId && enemyBoard.grid[r][c].state === "empty") {
            unhit.push([r, c]);
          }
        }
      }
      if (!unhit.length) return;
      const [tr, tc] = unhit[Math.floor(Math.random() * unhit.length)];
      const rStart = Math.min(SIZE - 2, Math.max(0, tr - (Math.random() < 0.5 ? 0 : 1)));
      const cStart = Math.min(SIZE - 2, Math.max(0, tc - (Math.random() < 0.5 ? 0 : 1)));

      radarCells = new Set();
      for (let r = rStart; r <= rStart + 1; r++) {
        for (let c = cStart; c <= cStart + 1; c++) {
          if (enemyBoard.grid[r][c].state === "empty") {
            radarCells.add(`${r},${c}`);
          }
        }
      }
      radarLeft--;
      logEl.textContent = `💨 SNIFF RADAR LOCKED! Vile aroma radiating from ${ROWS[rStart]}–${ROWS[rStart + 1]}, cols ${cStart + 1}–${cStart + 2}!`;
      renderAll();
    }

    function finishGame(playerWon) {
      gameOver = true;
      renderAll();
      const acc = shots > 0 ? Math.round((hits / shots) * 100) : 0;

      if (playerWon) {
        modalTop.textContent = "☣️ CAMMERS DEFEATED · CHALET WC #2 EVACUATED";
        modalTitle.textContent = "Cammers Lost — Caught Red-Handed!";
        modalDesc.textContent = "You flushed all 4 of Cammers' vile logs before he could condemn the entire chalet. Somebody light seventeen matches.";
      } else {
        modalTop.textContent = "☣️ CHALET BIOHAZARD · YOU WALKED INTO WC #2";
        modalTitle.textContent = "Cammers Claims Another Bathroom!";
        modalDesc.textContent = "Cammers outlasted your chalet plumbing. The upstairs landing has been sealed off until April.";
      }

      modalStats.innerHTML = `
        <span class="pill pill-navy">Shots: ${shots}</span>
        <span class="pill pill-cyan">Accuracy: ${acc}%</span>
        <span class="pill pill-coral">Biohazard: Level 5</span>
      `;

      setTimeout(() => modal.classList.remove("hidden"), 260);
    }

    openBtn.addEventListener("click", () => {
      const wollyArena = document.getElementById("wollyArena");
      if (wollyArena) wollyArena.classList.add("hidden");
      arena.classList.remove("hidden");
      if (!enemyBoard) startNewGame();
      arena.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    closeBtn.addEventListener("click", () => {
      arena.classList.add("hidden");
    });

    radarBtn.addEventListener("click", runSniffRadar);
    shuffleBtn.addEventListener("click", () => {
      if (shots === 0) {
        playerBoard = createBoard();
        renderAll();
        showToast("Shuffled your chalet bathrooms!");
      }
    });
    newGameBtn.addEventListener("click", startNewGame);
    forfeitBtn.addEventListener("click", () => finishGame(false));

    modalAgainBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
      startNewGame();
    });
    modalCloseBtn.addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  /* ------------------------------------------------------------------------
     12. WHERE'S WOLLY? — HIDDEN RESORT MAP HUNT + SPIN-IN CELEBRATION
     ------------------------------------------------------------------------ */
  function initWheresWolly() {
    const SPOTS = [
      { xPct: 68, yPct: 43, zone: "La Folie Douce Terrace (Marmottes)", hint: "Check mid-right around the Marmottes slopes & La Folie Douce!" },
      { xPct: 48, yPct: 33, zone: "Pic Blanc Glacier Ridge (3,330m)", hint: "Look high up near the central summit ridge below Pic Blanc!" },
      { xPct: 24, yPct: 61, zone: "Vaujany & Oz Valley Bowl", hint: "Scan the left-hand side of the piste map towards Oz & Vaujany!" },
      { xPct: 77, yPct: 66, zone: "Auris-en-Oisans Sun Bowl", hint: "Head over to the lower right-hand slopes around Auris!" },
      { xPct: 57, yPct: 67, zone: "Les Bergers & Altiport Pistes", hint: "Look down near the middle-right village slopes by Les Bergers!" },
      { xPct: 35, yPct: 48, zone: "Signal & Villard-Reculas Trees", hint: "Check left of centre halfway up the Signal runs!" },
      { xPct: 62, yPct: 54, zone: "Clocher de Macle Mid-Mountain", hint: "Scan slightly right of centre in the middle of the mountain!" }
    ];

    const MISS_QUIPS = [
      "Nope — that's just a French ESF instructor lighting a Gauloise.",
      "Close, but that's a snowboarder sat smack in the middle of a blind crest.",
      "Not Wolly! Just a Parisian taking 20 minutes to load onto a 6-man chair.",
      "Nothing there — zoom in closer and keep scanning the pistes!",
      "Miss! That's just someone dropping a glove from the DMC gondola."
    ];

    const arena = document.getElementById("wollyArena");
    const openBtn = document.getElementById("openWollyBtn");
    const closeBtn = document.getElementById("closeWollyBtn");
    const viewport = document.getElementById("wollyViewport");
    const canvas = document.getElementById("wollyCanvas");
    const targetBtn = document.getElementById("wollyTargetBtn");
    const timerEl = document.getElementById("wollyTimer");
    const missesEl = document.getElementById("wollyMisses");
    const zoomPctEl = document.getElementById("wollyZoomPct");
    const statusEl = document.getElementById("wollyStatusText");
    const zoomInBtn = document.getElementById("wollyZoomIn");
    const zoomOutBtn = document.getElementById("wollyZoomOut");
    const zoomResetBtn = document.getElementById("wollyZoomReset");
    const hintBtn = document.getElementById("wollyHintBtn");
    const shuffleBtn = document.getElementById("wollyShuffleBtn");

    const modal = document.getElementById("wollyFoundModal");
    const spinImg = document.getElementById("wollySpinImg");
    const foundZoneEl = document.getElementById("wollyFoundZone");
    const foundStatsEl = document.getElementById("wollyFoundStats");
    const playAgainBtn = document.getElementById("wollyPlayAgainBtn");
    const closeModalBtn = document.getElementById("wollyModalCloseBtn");

    if (!arena || !openBtn || !viewport || !canvas || !targetBtn) return;

    const wollyZoom = createZoomPan(viewport, canvas, zoomPctEl);
    let currentSpotIdx = -1;
    let currentSpot = SPOTS[0];
    let misses = 0;
    let hintLevel = 0;
    let found = false;
    let startTime = 0;
    let timerHandle = null;

    function stopTimer() {
      if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
      }
    }

    function startRound() {
      stopTimer();
      let nextIdx = Math.floor(Math.random() * SPOTS.length);
      if (nextIdx === currentSpotIdx) {
        nextIdx = (nextIdx + 1) % SPOTS.length;
      }
      currentSpotIdx = nextIdx;
      currentSpot = SPOTS[currentSpotIdx];

      misses = 0;
      hintLevel = 0;
      found = false;
      startTime = Date.now();

      targetBtn.style.left = `${currentSpot.xPct}%`;
      targetBtn.style.top = `${currentSpot.yPct}%`;
      targetBtn.classList.remove("hint-glow");
      missesEl.textContent = "❌ Misses: 0";
      timerEl.textContent = "⏱️ 0.0s";
      statusEl.textContent = "🔍 Wolly is hiding somewhere on the Alpe d'Huez resort map — zoom in and tap him when you spot him!";
      wollyZoom.reset();

      timerHandle = setInterval(() => {
        if (!found) {
          const secs = ((Date.now() - startTime) / 1000).toFixed(1);
          timerEl.textContent = `⏱️ ${secs}s`;
        }
      }, 100);
    }

    // Track pointer down/up so dragging the map does NOT count as a wrong tap
    let downX = 0;
    let downY = 0;
    viewport.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });

    viewport.addEventListener("pointerup", (e) => {
      if (found) return;
      if (e.target.closest("#wollyTargetBtn")) return;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 8) return; // Was a drag/pan, not a tap

      misses++;
      missesEl.textContent = `❌ Misses: ${misses}`;
      statusEl.textContent = MISS_QUIPS[(misses - 1) % MISS_QUIPS.length];

      // Visual red miss ping where the user tapped
      const rect = viewport.getBoundingClientRect();
      const ping = document.createElement("span");
      ping.className = "wolly-miss-ping";
      ping.style.left = `${e.clientX - rect.left}px`;
      ping.style.top = `${e.clientY - rect.top}px`;
      viewport.appendChild(ping);
      setTimeout(() => ping.remove(), 600);
    });

    targetBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (found) return;
      found = true;
      stopTimer();
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      timerEl.textContent = `⏱️ ${elapsed}s`;
      statusEl.textContent = `🎉 You’ve found Wolly at ${currentSpot.zone} in ${elapsed}s!`;

      foundZoneEl.textContent = `Spotted hiding at ${currentSpot.zone}!`;
      foundStatsEl.innerHTML = `
        <span class="pill pill-navy">⏱️ Time: ${elapsed}s</span>
        <span class="pill pill-coral">❌ Misses: ${misses}</span>
        <span class="pill pill-cyan">💡 Hints: ${hintLevel}</span>
      `;

      modal.classList.remove("hidden");
      spinImg.classList.remove("spin-in");
      void spinImg.offsetWidth;
      spinImg.classList.add("spin-in");
    });

    zoomInBtn.addEventListener("click", () => wollyZoom.step(0.6));
    zoomOutBtn.addEventListener("click", () => wollyZoom.step(-0.6));
    zoomResetBtn.addEventListener("click", () => wollyZoom.reset());

    hintBtn.addEventListener("click", () => {
      if (found) return;
      hintLevel++;
      if (hintLevel === 1) {
        statusEl.textContent = `💡 Hint: ${currentSpot.hint}`;
      } else {
        targetBtn.classList.add("hint-glow");
        statusEl.textContent = `💡 Super Hint: ${currentSpot.hint} (Wolly is now glowing faintly!)`;
      }
    });

    shuffleBtn.addEventListener("click", () => {
      startRound();
      showToast("Wolly sprinted to a brand-new hiding spot!");
    });

    openBtn.addEventListener("click", () => {
      const bsArena = document.getElementById("battleshitsArena");
      const ttArena = document.getElementById("trumpsArena");
      if (bsArena) bsArena.classList.add("hidden");
      if (ttArena) ttArena.classList.add("hidden");
      arena.classList.remove("hidden");
      startRound();
      arena.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    closeBtn.addEventListener("click", () => {
      stopTimer();
      arena.classList.add("hidden");
    });

    playAgainBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
      startRound();
    });

    closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("hidden") && e.key === "Escape") modal.classList.add("hidden");
    });
  }

  /* ------------------------------------------------------------------------
     13. TOP TRUMPS: DUEL BATTLE (WEIGHTED SCORING, NO-REPEAT CYCLE & LEADERBOARD)
     ------------------------------------------------------------------------ */
  function initTopTrumps() {
    const arena = document.getElementById("trumpsArena");
    const openBtn = document.getElementById("openTrumpsBtn");
    const closeBtn = document.getElementById("closeTrumpsBtn");
    const playBtn = document.getElementById("ttPlayBtn");
    const resetBtn = document.getElementById("ttResetBtn");
    const showBoardBtn = document.getElementById("ttShowBoardBtn");
    const toggleDeckBtn = document.getElementById("ttToggleDeckBtn");
    const backToDuelBtn = document.getElementById("ttBackToDuelBtn");
    const playAgainBtn = document.getElementById("ttPlayAgainBtn");

    const roundBadge = document.getElementById("ttRoundBadge");
    const duelView = document.getElementById("ttDuelView");
    const winnerBanner = document.getElementById("ttWinnerBanner");
    const duelCardsEl = document.getElementById("ttDuelCards");
    const breakdownEl = document.getElementById("ttBreakdown");
    const lbView = document.getElementById("ttLeaderboardView");
    const lbBody = document.getElementById("ttLeaderboardBody");
    const historyWrap = document.getElementById("ttHistoryWrap");
    const historyList = document.getElementById("ttHistoryList");
    const deckView = document.getElementById("ttDeckView");
    const deckGrid = document.getElementById("ttDeckGrid");

    if (!arena || !openBtn || !DATA.topTrumpsPlayers) return;

    const MAX_DUELS = 12;
    const allPlayers = DATA.topTrumpsPlayers.map((p) => ({
      ...p,
      finalScore: Number((p.skiing * 4 + p.apres * 3 + p.whinge * 2 + p.bottle * 1).toFixed(1))
    }));

    function fmtNum(n) {
      return Number.isInteger(n) ? String(n) : n.toFixed(1);
    }

    function comparePlayers(a, b) {
      if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore;
      if (b.skiing !== a.skiing) return b.skiing - a.skiing;
      if (b.apres !== a.apres) return b.apres - a.apres;
      if (b.whinge !== a.whinge) return b.whinge - a.whinge;
      if (b.bottle !== a.bottle) return b.bottle - a.bottle;
      return 0;
    }

    function evaluateDuel(a, b) {
      if (a.finalScore !== b.finalScore) {
        const winner = a.finalScore > b.finalScore ? a : b;
        const loser = winner === a ? b : a;
        return {
          outcome: winner === a ? "a" : "b",
          winner,
          loser,
          reason: `${fmtNum(winner.finalScore)} vs ${fmtNum(loser.finalScore)}`
        };
      }
      const tieOrder = [
        { key: "skiing", label: "Skiing" },
        { key: "apres", label: "Après" },
        { key: "whinge", label: "Whinge" },
        { key: "bottle", label: "Bottle" }
      ];
      for (const cat of tieOrder) {
        if (a[cat.key] !== b[cat.key]) {
          const winner = a[cat.key] > b[cat.key] ? a : b;
          const loser = winner === a ? b : a;
          return {
            outcome: winner === a ? "a" : "b",
            winner,
            loser,
            tiebreaker: true,
            reason: `Tiebreaker · ${cat.label} (${fmtNum(winner[cat.key])} vs ${fmtNum(loser[cat.key])})`
          };
        }
      }
      return {
        outcome: "draw",
        winner: null,
        loser: null,
        reason: "Deadlock Draw"
      };
    }

    function renderCardGraphic(player) {
      if (player.cardImg) {
        return `<img src="${player.cardImg}" alt="${player.name} Top Trumps Card" class="tt-card-img" data-tt-zoom="${player.id}" />`;
      }
      const rows = [
        { lbl: "SKIING", val: player.skiing },
        { lbl: "APRÈS", val: player.apres },
        { lbl: "WHINGE", val: player.whinge },
        { lbl: "BOTTLE", val: player.bottle }
      ];
      return `
        <div class="tt-fallback-card">
          <div class="tt-fb-top">
            <div class="tt-fb-kicker">TOP TRUMPS</div>
            <div class="tt-fb-name">${player.name}</div>
            <div class="tt-fb-sub">${player.subtitle}</div>
          </div>
          <div class="tt-fb-portrait">
            <div class="tt-fb-avatar">⛷️</div>
            <span class="tt-fb-pending">${player.provisional ? "Provisional*" : "Art Pending"}</span>
          </div>
          <div class="tt-fb-stats">
            ${rows.map((r) => `
              <div class="tt-fb-row">
                <span>${r.lbl}</span>
                <div class="tt-fb-bar-bg"><div class="tt-fb-bar-fill" style="width:${r.val * 10}%;"></div></div>
                <span style="text-align:right;color:#fde047;">${fmtNum(r.val)}</span>
              </div>
            `).join("")}
          </div>
          <div class="tt-fb-foot">${player.specialMove}</div>
        </div>
      `;
    }

    let availablePool = [...allPlayers];
    let lastDuel = [];
    let playedHistory = [];
    let roundNum = 0;

    function showSubView(viewName) {
      duelView.classList.toggle("hidden", viewName !== "duel");
      lbView.classList.toggle("hidden", viewName !== "leaderboard");
      deckView.classList.toggle("hidden", viewName !== "deck");
    }

    function updateStatusUI() {
      roundBadge.textContent = `Duel ${roundNum} / ${MAX_DUELS}`;
      if (roundNum >= MAX_DUELS) {
        playBtn.textContent = "🏆 Final Leaderboard";
      } else if (roundNum === MAX_DUELS - 1) {
        playBtn.textContent = `⚔️ Final Duel (${MAX_DUELS} / ${MAX_DUELS})`;
      } else {
        playBtn.textContent = `⚔️ Next Duel (${roundNum + 1} / ${MAX_DUELS})`;
      }
    }

    function drawTwoNoRepeat() {
      // Refill pool after every 6 duels so all 12 fighters cycle twice cleanly
      if (availablePool.length < 2) {
        availablePool = [...allPlayers];
      }
      // Exclude lastDuel when drawing so nobody ever appears back-to-back
      let candidates = availablePool.filter((p) => !lastDuel.includes(p.id));
      if (candidates.length < 2) {
        candidates = [...availablePool];
      }
      const copy = [...candidates];
      const i1 = Math.floor(Math.random() * copy.length);
      const p1 = copy.splice(i1, 1)[0];
      const i2 = Math.floor(Math.random() * copy.length);
      const p2 = copy.splice(i2, 1)[0];

      availablePool = availablePool.filter((p) => p.id !== p1.id && p.id !== p2.id);
      lastDuel = [p1.id, p2.id];
      return [p1, p2];
    }

    function renderDuel(p1, p2, result) {
      showSubView("duel");

      if (result.outcome === "draw") {
        winnerBanner.innerHTML = `🤝 DRAW · ${p1.name} vs ${p2.name}`;
      } else {
        const icon = result.tiebreaker ? "⚡" : "🏆";
        winnerBanner.innerHTML = `${icon} ${result.winner.name.toUpperCase()} WINS · ${result.reason}`;
      }

      const cls1 = result.outcome === "a" ? "winner" : result.outcome === "b" ? "loser" : "";
      const cls2 = result.outcome === "b" ? "winner" : result.outcome === "a" ? "loser" : "";

      duelCardsEl.innerHTML = `
        <div class="tt-fighter-col ${cls1}">
          <div class="tt-card-frame">
            ${result.outcome === "a" ? '<span class="tt-crown-tag">🏆 Winner</span>' : ""}
            ${renderCardGraphic(p1)}
          </div>
          <div class="tt-score-chip">
            <span>${p1.name}</span>
            <strong>${fmtNum(p1.finalScore)}${p1.provisional ? "*" : ""}</strong>
          </div>
        </div>

        <div class="tt-vs-orb" aria-hidden="true">VS</div>

        <div class="tt-fighter-col ${cls2}">
          <div class="tt-card-frame">
            ${result.outcome === "b" ? '<span class="tt-crown-tag">🏆 Winner</span>' : ""}
            ${renderCardGraphic(p2)}
          </div>
          <div class="tt-score-chip">
            <span>${p2.name}</span>
            <strong>${fmtNum(p2.finalScore)}${p2.provisional ? "*" : ""}</strong>
          </div>
        </div>
      `;

      const cats = [
        { label: "Skiing (×4)", k: "skiing", w: 4 },
        { label: "Après (×3)", k: "apres", w: 3 },
        { label: "Whinge (×2)", k: "whinge", w: 2 },
        { label: "Bottle (×1)", k: "bottle", w: 1 }
      ];

      breakdownEl.innerHTML = `
        <div class="tt-bd-row head">
          <div>${p1.name}</div>
          <div>Stat</div>
          <div>${p2.name}</div>
        </div>
        ${cats.map((c) => {
          const v1 = p1[c.k];
          const v2 = p2[c.k];
          const w1 = fmtNum(Number((v1 * c.w).toFixed(1)));
          const w2 = fmtNum(Number((v2 * c.w).toFixed(1)));
          return `
            <div class="tt-bd-row">
              <div class="${v1 > v2 ? "tt-bd-win" : ""}">${fmtNum(v1)} (${w1})</div>
              <div class="tt-bd-cat">${c.label}</div>
              <div class="${v2 > v1 ? "tt-bd-win" : ""}">${fmtNum(v2)} (${w2})</div>
            </div>
          `;
        }).join("")}
        <div class="tt-bd-row">
          <div class="${result.outcome === "a" ? "tt-bd-win" : ""}">${fmtNum(p1.finalScore)}${p1.provisional ? "*" : ""}</div>
          <div class="tt-bd-cat">TOTAL</div>
          <div class="${result.outcome === "b" ? "tt-bd-win" : ""}">${fmtNum(p2.finalScore)}${p2.provisional ? "*" : ""}</div>
        </div>
      `;

      duelCardsEl.querySelectorAll("[data-tt-zoom]").forEach((img) => {
        img.addEventListener("click", () => {
          const pl = allPlayers.find((x) => x.id === img.dataset.ttZoom);
          if (pl && pl.cardImg) {
            openLightbox(pl.cardImg, `${pl.name} — ${fmtNum(pl.finalScore)}/100`);
          }
        });
      });
    }

    function renderLeaderboard() {
      const ranked = [...allPlayers].sort(comparePlayers);
      const medals = ["🥇", "🥈", "🥉"];

      lbBody.innerHTML = ranked.map((p, idx) => `
        <tr>
          <td><strong>${medals[idx] || idx + 1}</strong></td>
          <td><strong>${p.name}</strong></td>
          <td>${fmtNum(p.skiing)}</td>
          <td>${fmtNum(p.apres)}</td>
          <td>${fmtNum(p.whinge)}</td>
          <td>${fmtNum(p.bottle)}</td>
          <td class="tt-lb-total">${fmtNum(p.finalScore)}${p.provisional ? "*" : ""}</td>
        </tr>
      `).join("");

      if (playedHistory.length) {
        historyWrap.classList.remove("hidden");
        historyList.innerHTML = playedHistory.map((h) => `
          <div class="tt-history-item">
            <strong>#${h.round}:</strong> ${h.p1.name} (${fmtNum(h.p1.finalScore)}) vs ${h.p2.name} (${fmtNum(h.p2.finalScore)}) ·
            <strong>${h.result.outcome === "draw" ? "Draw" : h.result.winner.name}</strong>${h.result.tiebreaker ? " ⚡" : ""}
          </div>
        `).join("");
      } else {
        historyWrap.classList.add("hidden");
      }

      showSubView("leaderboard");
    }

    function renderDeck() {
      const ranked = [...allPlayers].sort(comparePlayers);
      deckGrid.innerHTML = ranked.map((p, i) => `
        <div class="tt-deck-item">
          <div class="tt-card-frame" style="max-width:240px;">
            ${renderCardGraphic(p)}
          </div>
          <div class="tt-score-chip" style="font-size:11.5px;padding:4px 10px;">
            <span>#${i + 1} ${p.name}</span>
            <strong style="font-size:13.5px;">${fmtNum(p.finalScore)}${p.provisional ? "*" : ""}</strong>
          </div>
        </div>
      `).join("");

      deckGrid.querySelectorAll("[data-tt-zoom]").forEach((img) => {
        img.addEventListener("click", () => {
          const pl = allPlayers.find((x) => x.id === img.dataset.ttZoom);
          if (pl && pl.cardImg) {
            openLightbox(pl.cardImg, `${pl.name} — ${fmtNum(pl.finalScore)}/100`);
          }
        });
      });

      showSubView("deck");
    }

    function playNextDuel() {
      if (roundNum >= MAX_DUELS) {
        renderLeaderboard();
        return;
      }
      const [p1, p2] = drawTwoNoRepeat();
      roundNum++;
      const result = evaluateDuel(p1, p2);
      playedHistory.push({ round: roundNum, p1, p2, result });
      updateStatusUI();

      // At 12 duels, show the Final Leaderboard immediately!
      if (roundNum >= MAX_DUELS) {
        renderLeaderboard();
        showToast("🏆 12 Duels Complete — Final Leaderboard!");
      } else {
        renderDuel(p1, p2, result);
      }
    }

    function resetGame(showNotice) {
      availablePool = [...allPlayers];
      lastDuel = [];
      playedHistory = [];
      roundNum = 0;
      playNextDuel();
      if (showNotice) showToast("Fresh 12-duel shuffle started!");
    }

    playBtn.addEventListener("click", playNextDuel);
    resetBtn.addEventListener("click", () => resetGame(true));
    showBoardBtn.addEventListener("click", renderLeaderboard);
    toggleDeckBtn.addEventListener("click", () => {
      if (deckView.classList.contains("hidden")) {
        renderDeck();
      } else {
        showSubView("duel");
      }
    });
    backToDuelBtn.addEventListener("click", () => showSubView("duel"));
    playAgainBtn.addEventListener("click", () => resetGame(true));

    openBtn.addEventListener("click", () => {
      const bsArena = document.getElementById("battleshitsArena");
      const wollyArena = document.getElementById("wollyArena");
      const clawArena = document.getElementById("clawArena");
      if (bsArena) bsArena.classList.add("hidden");
      if (wollyArena) wollyArena.classList.add("hidden");
      if (clawArena) clawArena.classList.add("hidden");
      arena.classList.remove("hidden");
      if (roundNum === 0) {
        playNextDuel();
      }
      arena.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    closeBtn.addEventListener("click", () => {
      arena.classList.add("hidden");
    });

    const openBsBtn = document.getElementById("openBattleshitsBtn");
    if (openBsBtn) {
      openBsBtn.addEventListener("click", () => {
        arena.classList.add("hidden");
        const clawArena = document.getElementById("clawArena");
        if (clawArena) clawArena.classList.add("hidden");
      });
    }

    const openWollyBtn = document.getElementById("openWollyBtn");
    if (openWollyBtn) {
      openWollyBtn.addEventListener("click", () => {
        const clawArena = document.getElementById("clawArena");
        if (clawArena) clawArena.classList.add("hidden");
      });
    }
  }

  /* ------------------------------------------------------------------------
     14. THE CLAW: ARCADE VENDING MACHINE (TOY STORY AUDIO + 12 FACE CUTOUTS)
     ------------------------------------------------------------------------ */
  function initTheClaw() {
    const arena = document.getElementById("clawArena");
    const openBtn = document.getElementById("openClawBtn");
    const closeBtn = document.getElementById("closeClawBtn");
    const stage = document.getElementById("clawStage");
    const rig = document.getElementById("clawRig");
    const cable = document.getElementById("clawCable");
    const hand = document.getElementById("clawHand");
    const heldFace = document.getElementById("clawHeldFace");
    const pit = document.getElementById("clawPit");
    const tray = document.getElementById("clawTray");
    const statusEl = document.getElementById("clawStatusText");
    const countBadge = document.getElementById("clawCountBadge");

    const leftBtn = document.getElementById("clawLeftBtn");
    const rightBtn = document.getElementById("clawRightBtn");
    const dropBtn = document.getElementById("clawDropBtn");
    const randomBtn = document.getElementById("clawRandomBtn");
    const refillBtn = document.getElementById("clawRefillBtn");
    const soundBtn = document.getElementById("clawSoundToggle");
    const chantBtn = document.getElementById("clawChantBtn");

    const audioEl = document.getElementById("clawAudio");
    const winModal = document.getElementById("clawWinModal");
    const winFace = document.getElementById("clawWinFace");
    const winName = document.getElementById("clawWinName");
    const winVerdict = document.getElementById("clawWinVerdict");
    const replayChantBtn = document.getElementById("clawReplayChantBtn");
    const grabAnotherBtn = document.getElementById("clawGrabAnotherBtn");
    const closeModalBtn = document.getElementById("clawModalCloseBtn");

    if (!arena || !openBtn || !stage || !rig || !cable || !hand || !pit || !DATA.topTrumpsPlayers) return;

    const VERDICTS = [
      "The Claw decrees: you're buying the first round at La Folie Douce at 14:00 sharp!",
      "Chosen! You're officially leading the squad straight down Le Tunnel tomorrow.",
      "Fate has spoken: you're on bag-carrying duty for the 288 Kronenbourgs.",
      "The Claw has chosen! Your shout for a round of suspiciously herbal Génépi shots.",
      "You go on to a better place… the front of the Les Bergers chairlift queue!",
      "Selected! You have to ask the French bartender for a pint in your absolute best GCSE French.",
      "Destined! You're making the morning bacon, eggs & Yorkshire Tea run.",
      "The Claw chooses who will go and who will stay — and you're buying the Smithy's nachos!"
    ];

    // Pre-computed playful arcade pit positions (avoiding left prize chute 0..17%)
    const PIT_SLOTS = [
      { x: 25, y: 12, rot: -11 },
      { x: 37, y: 10, rot: 9 },
      { x: 49, y: 13, rot: -6 },
      { x: 61, y: 9,  rot: 13 },
      { x: 73, y: 12, rot: -10 },
      { x: 85, y: 11, rot: 7 },
      { x: 29, y: 31, rot: 12 },
      { x: 42, y: 29, rot: -14 },
      { x: 55, y: 33, rot: 6 },
      { x: 67, y: 28, rot: -8 },
      { x: 79, y: 32, rot: 11 },
      { x: 90, y: 29, rot: -12 }
    ];

    const MIN_X = 18;
    const MAX_X = 88;
    const CHUTE_X = 10.5;
    const BASE_CABLE = 26;

    let muted = false;
    let clawX = 50;
    let busy = false;
    let moveDir = 0;
    let moveRaf = null;
    let lastTickTs = 0;
    let lastMoveBeep = 0;
    let audioCtx = null;

    let prizes = [];
    let collected = [];

    function sleep(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    }

    function clampX(val) {
      return Math.max(MIN_X, Math.min(MAX_X, val));
    }

    function getAudioCtx() {
      if (muted) return null;
      try {
        if (!audioCtx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) audioCtx = new AC();
        }
        if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume().catch(() => {});
        }
        return audioCtx;
      } catch {
        return null;
      }
    }

    function playArcadeBeep(type) {
      const ctx = getAudioCtx();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        if (type === "tick") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(160, now + 0.04);
          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.05);
        } else if (type === "grab") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.exponentialRampToValueAtTime(75, now + 0.11);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.13);
        } else if (type === "win") {
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            const t = now + i * 0.09;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.09, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.26);
          });
        }
      } catch {
        // Ignore audio synthesis errors
      }
    }

    function playClawChant() {
      if (muted || !audioEl) return;
      try {
        audioEl.currentTime = 0;
        const p = audioEl.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      } catch {
        // Ignore autoplay errors
      }
    }

    function setClawPosition(xPct, smooth) {
      rig.style.transition = smooth ? "left 0.55s cubic-bezier(0.25, 0.85, 0.35, 1)" : "none";
      rig.style.left = `${xPct.toFixed(2)}%`;
    }

    function setCableHeight(px, ms) {
      cable.style.transition = ms ? `height ${ms}ms cubic-bezier(0.35, 0.1, 0.25, 1)` : "none";
      cable.style.height = `${px}px`;
    }

    function setButtonsDisabled(disabled) {
      dropBtn.disabled = disabled;
      randomBtn.disabled = disabled;
      leftBtn.disabled = disabled;
      rightBtn.disabled = disabled;
      refillBtn.disabled = disabled;
    }

    function updateCounters() {
      const remaining = prizes.filter((p) => !p.grabbed).length;
      countBadge.textContent = `${remaining} / ${prizes.length} in Machine`;
      if (remaining === 0) {
        dropBtn.textContent = "🔄 REFILL MACHINE";
      } else {
        dropBtn.textContent = "🔴 DROP THE CLAW!";
      }
    }

    function renderTray() {
      if (!collected.length) {
        tray.innerHTML = `<span class="claw-tray-empty">Chosen mates appear here…</span>`;
        return;
      }
      tray.innerHTML = collected.map((p) => `
        <span class="claw-tray-chip" title="${p.name}">
          <img src="${p.faceImg}" alt="${p.name}" />
          <span>${p.name}</span>
        </span>
      `).join("");
    }

    function renderPit() {
      pit.innerHTML = prizes.map((p) => {
        if (p.grabbed) return "";
        return `
          <div
            class="claw-face-prize"
            data-claw-id="${p.id}"
            style="left:${p.x}%;bottom:${p.y}%;--rot:${p.rot}deg;animation-delay:${p.delay}s;z-index:${p.z};"
            title="${p.name}"
          >
            <img src="${p.faceImg}" alt="${p.name}" draggable="false" />
            <span class="claw-face-tag">${p.name}</span>
          </div>
        `;
      }).join("");
      updateCounters();
    }

    function refillMachine(showNotice) {
      const shuffledSlots = [...PIT_SLOTS].sort(() => Math.random() - 0.5);
      prizes = DATA.topTrumpsPlayers.map((p, idx) => {
        const slot = shuffledSlots[idx % shuffledSlots.length];
        return {
          ...p,
          x: slot.x + (Math.random() * 2.4 - 1.2),
          y: slot.y + (Math.random() * 2 - 1),
          rot: slot.rot,
          delay: (idx * 0.27).toFixed(2),
          z: slot.y < 20 ? 3 : 2,
          grabbed: false
        };
      });
      collected = [];
      heldFace.innerHTML = "";
      clawX = 52;
      hand.classList.remove("grabbing");
      hand.classList.add("open");
      setCableHeight(BASE_CABLE, 220);
      setClawPosition(clawX, true);
      statusEl.textContent = "Move the claw & tap DROP — who will be chosen?";
      renderPit();
      renderTray();
      if (showNotice) showToast("Machine refilled with all 12 Alpine Twelve faces!");
    }

    function startMoveLoop(dir) {
      if (busy) return;
      moveDir = dir;
      if (moveRaf) return;
      lastTickTs = performance.now();
      function step(ts) {
        if (moveDir === 0 || busy) {
          moveRaf = null;
          return;
        }
        const dt = Math.min(0.05, (ts - lastTickTs) / 1000);
        lastTickTs = ts;
        clawX = clampX(clawX + moveDir * 44 * dt);
        setClawPosition(clawX, false);
        if (ts - lastMoveBeep > 110) {
          playArcadeBeep("tick");
          lastMoveBeep = ts;
        }
        moveRaf = requestAnimationFrame(step);
      }
      moveRaf = requestAnimationFrame(step);
    }

    function stopMoveLoop() {
      moveDir = 0;
      if (moveRaf) {
        cancelAnimationFrame(moveRaf);
        moveRaf = null;
      }
    }

    function bindHoldMove(btn, dir) {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (busy) return;
        startMoveLoop(dir);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
        btn.addEventListener(evt, stopMoveLoop);
      });
    }

    function openWinModal(player) {
      const verdict = VERDICTS[Math.floor(Math.random() * VERDICTS.length)];
      winFace.src = player.faceImg;
      winFace.alt = player.name;
      winName.textContent = `${player.name.toUpperCase()}!`;
      winVerdict.textContent = verdict;
      winModal.classList.remove("hidden");
      winFace.classList.remove("pop-in");
      void winFace.offsetWidth;
      winFace.classList.add("pop-in");
    }

    async function dropClaw(forcedTargetId) {
      if (busy) return;
      stopMoveLoop();

      const remaining = prizes.filter((p) => !p.grabbed);
      if (!remaining.length) {
        refillMachine(true);
        return;
      }

      // Invoke Toy Story chant synchronously inside user gesture so iOS Safari allows audio!
      playClawChant();

      busy = true;
      setButtonsDisabled(true);
      hand.classList.remove("grabbing");
      hand.classList.add("open");
      heldFace.innerHTML = "";

      let target = null;

      if (forcedTargetId) {
        target = remaining.find((p) => p.id === forcedTargetId) || remaining[0];
        statusEl.textContent = "🛸 Ooooooh… The Claaaaaaaaaaaw is scanning!";
        setClawPosition(clampX(target.x < 50 ? target.x + 20 : target.x - 20), true);
        await sleep(360);
        clawX = clampX(target.x);
        setClawPosition(clawX, true);
        await sleep(580);
      } else {
        // Find closest remaining face horizontally within generous capture radius
        let best = null;
        let bestDist = Infinity;
        for (const p of remaining) {
          const d = Math.abs(p.x - clawX);
          if (d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        if (best && bestDist <= 14) {
          target = best;
        }
      }

      // Compute drop cable depth based on stage height & target Y
      const stageH = stage.clientHeight || 340;
      const targetEl = target ? pit.querySelector(`[data-claw-id="${target.id}"]`) : null;
      let dropHeight = Math.max(120, stageH - 128);
      if (targetEl) {
        const stageRect = stage.getBoundingClientRect();
        const prizeRect = targetEl.getBoundingClientRect();
        const handCenterFromTop = prizeRect.top - stageRect.top + prizeRect.height * 0.42;
        dropHeight = Math.max(90, Math.min(stageH - 108, handCenterFromTop - 52));
      }

      statusEl.textContent = "🛸 Ooooooh… The Claaaaaaaaaaaw!";
      setCableHeight(dropHeight, 680);
      await sleep(740);

      // Snap prongs closed!
      hand.classList.remove("open");
      hand.classList.add("grabbing");
      playArcadeBeep("grab");
      await sleep(280);

      if (target) {
        target.grabbed = true;
        if (targetEl) {
          targetEl.style.opacity = "0";
          targetEl.style.transform = "translateX(-50%) scale(0.7)";
        }
        heldFace.innerHTML = `<img src="${target.faceImg}" alt="${target.name}" class="claw-held-img" />`;
        statusEl.textContent = `😱 IT GOT ${target.name.toUpperCase()}!`;
        await sleep(160);

        // Retract cable with dangling face
        setCableHeight(BASE_CABLE, 720);
        await sleep(760);

        // Slide smoothly over to left Prize Chute
        setClawPosition(CHUTE_X, true);
        clawX = CHUTE_X;
        await sleep(640);

        // Open prongs & drop face into chute
        hand.classList.remove("grabbing");
        hand.classList.add("open");
        const heldImg = heldFace.querySelector("img");
        if (heldImg) {
          heldImg.classList.add("dropping");
        }
        await sleep(460);
        heldFace.innerHTML = "";

        collected.push(target);
        renderPit();
        renderTray();
        playArcadeBeep("win");
        statusEl.textContent = `🎉 The Claw chose ${target.name}!`;
        openWinModal(target);

        // Return trolley politely towards centre
        await sleep(320);
        clawX = 52;
        setClawPosition(clawX, true);
        await sleep(400);
      } else {
        // Missed empty space — retract empty hand
        statusEl.textContent = "Oof! Slippery Reblochon on the prongs — aim over a face and drop again!";
        await sleep(180);
        setCableHeight(BASE_CABLE, 560);
        await sleep(580);
        hand.classList.remove("grabbing");
        hand.classList.add("open");
      }

      busy = false;
      setButtonsDisabled(false);
    }

    // Wire controls
    bindHoldMove(leftBtn, -1);
    bindHoldMove(rightBtn, 1);

    stage.addEventListener("click", (e) => {
      if (busy) return;
      const rect = stage.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      clawX = clampX(pct);
      setClawPosition(clawX, true);
      playArcadeBeep("tick");
    });

    dropBtn.addEventListener("click", () => dropClaw(null));

    randomBtn.addEventListener("click", () => {
      if (busy) return;
      const remaining = prizes.filter((p) => !p.grabbed);
      if (!remaining.length) {
        refillMachine(true);
        return;
      }
      const pick = remaining[Math.floor(Math.random() * remaining.length)];
      dropClaw(pick.id);
    });

    refillBtn.addEventListener("click", () => {
      if (busy) return;
      refillMachine(true);
    });

    chantBtn.addEventListener("click", () => {
      playClawChant();
      showToast("🛸 Ooooooh… The Claaaaaaaaaaaw!");
    });

    soundBtn.addEventListener("click", () => {
      muted = !muted;
      soundBtn.textContent = muted ? "🔇" : "🔊";
      soundBtn.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
      if (muted && audioEl) audioEl.pause();
      showToast(muted ? "Claw sound muted." : "Claw sound ON!");
    });

    replayChantBtn.addEventListener("click", playClawChant);
    grabAnotherBtn.addEventListener("click", () => {
      winModal.classList.add("hidden");
      if (prizes.every((p) => p.grabbed)) refillMachine(true);
    });
    closeModalBtn.addEventListener("click", () => winModal.classList.add("hidden"));
    winModal.addEventListener("click", (e) => {
      if (e.target === winModal) winModal.classList.add("hidden");
    });

    document.addEventListener("keydown", (e) => {
      if (arena.classList.contains("hidden") || !winModal.classList.contains("hidden")) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (!busy) { clawX = clampX(clawX - 5); setClawPosition(clawX, false); }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (!busy) { clawX = clampX(clawX + 5); setClawPosition(clawX, false); }
      } else if ((e.key === " " || e.key === "Enter") && document.activeElement.tagName !== "BUTTON") {
        e.preventDefault();
        dropClaw(null);
      }
    });

    openBtn.addEventListener("click", () => {
      const bsArena = document.getElementById("battleshitsArena");
      const wollyArena = document.getElementById("wollyArena");
      const ttArena = document.getElementById("trumpsArena");
      if (bsArena) bsArena.classList.add("hidden");
      if (wollyArena) wollyArena.classList.add("hidden");
      if (ttArena) ttArena.classList.add("hidden");
      arena.classList.remove("hidden");
      if (!prizes.length) refillMachine(false);
      arena.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    closeBtn.addEventListener("click", () => {
      stopMoveLoop();
      arena.classList.add("hidden");
    });

    refillMachine(false);
  }

  /* ------------------------------------------------------------------------
     15. BAGUETTE BLITZKRIEG: WORKTOP CRUMB SWEEPING + 5 RANDOM SABOTAGES
     ------------------------------------------------------------------------ */
  function initBaguetteBlitzkrieg() {
    const arena = document.getElementById("baguetteArena");
    const openBtn = document.getElementById("openBaguetteBtn");
    const closeBtn = document.getElementById("closeBaguetteBtn");
    const resetBtn = document.getElementById("baguetteResetBtn");
    const soundBtn = document.getElementById("baguetteSoundToggle");
    const canvas = document.getElementById("baguetteCanvas");
    const swipeHint = document.getElementById("baguetteSwipeHint");

    const pctLabel = document.getElementById("baguettePctLabel");
    const progressBar = document.getElementById("baguetteProgressBar");
    const waveBadge = document.getElementById("baguetteWaveBadge");
    const culpritsEl = document.getElementById("baguetteCulprits");

    const sabotageOverlay = document.getElementById("baguetteSabotageOverlay");
    const sabotageCountEl = document.getElementById("baguetteSabotageCount");
    const sabotageFaceEl = document.getElementById("baguetteSabotageFace");
    const sabotageMsgEl = document.getElementById("baguetteSabotageMsg");
    const continueBtn = document.getElementById("baguetteContinueBtn");

    const winModal = document.getElementById("baguetteWinModal");
    const winCulpritsEl = document.getElementById("baguetteWinCulprits");
    const restartBtn = document.getElementById("baguetteRestartBtn");
    const finishBtn = document.getElementById("baguetteFinishBtn");

    if (!arena || !openBtn || !canvas || !DATA.topTrumpsPlayers) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const MAX_SABOTAGES = 5;
    const SABOTAGE_THRESHOLD = 0.75;

    let soundEnabled = true;
    let audioCtx = null;
    let lastSweepSoundAt = 0;
    let lastPlinkSoundAt = 0;

    let width = 600;
    let height = 365;
    let dpr = 1;
    let binWidth = 84;
    let binX = width - binWidth;
    let sweepRadius = 52;

    let crumbs = [];
    let burstParticles = [];
    let totalCrumbs = 0;
    let clearedCount = 0;

    let saboteursQueue = [];
    let caughtSaboteurs = [];
    let disruptions = 0;
    let state = "idle"; // "playing" | "sabotaged" | "won" | "idle"
    let rafId = null;
    let binPulse = 0;
    let shakeTime = 0;
    let lockoutTimer = null;

    // Cloth / pointer state
    const pointer = {
      active: false,
      x: 160,
      y: 180,
      prevX: 160,
      prevY: 180,
      vx: 0,
      vy: 0,
      angle: -0.18
    };

    // Cached offscreen woodgrain texture for smooth 60fps mobile rendering
    let woodCanvas = null;

    function getAudioCtx() {
      if (!soundEnabled) return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playSweepSound() {
      const now = performance.now();
      if (now - lastSweepSoundAt < 110) return;
      const ac = getAudioCtx();
      if (!ac) return;
      lastSweepSoundAt = now;

      const dur = 0.09;
      const sampleCount = Math.floor(ac.sampleRate * dur);
      const buf = ac.createBuffer(1, sampleCount, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
      }

      const src = ac.createBufferSource();
      src.buffer = buf;

      const filter = ac.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1800 + Math.random() * 700;
      filter.Q.value = 1.6;

      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.06, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      src.start();
    }

    function playBinPlink() {
      const now = performance.now();
      if (now - lastPlinkSoundAt < 75) return;
      const ac = getAudioCtx();
      if (!ac) return;
      lastPlinkSoundAt = now;

      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      const base = 360 + Math.random() * 140;
      osc.frequency.setValueAtTime(base, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(base * 0.52, ac.currentTime + 0.075);

      gain.gain.setValueAtTime(0.06, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.085);
    }

    function playBaguetteCrunch() {
      const ac = getAudioCtx();
      if (!ac) return;
      const t = ac.currentTime;

      // Loud crusty snap + cascading crumb crackles
      const bursts = [
        { offset: 0.0, dur: 0.14, freq: 1450, vol: 0.28 },
        { offset: 0.06, dur: 0.18, freq: 2400, vol: 0.2 },
        { offset: 0.16, dur: 0.22, freq: 1100, vol: 0.16 },
        { offset: 0.28, dur: 0.28, freq: 2900, vol: 0.11 }
      ];
      bursts.forEach((b) => {
        const count = Math.floor(ac.sampleRate * b.dur);
        const buf = ac.createBuffer(1, count, ac.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < count; i++) {
          const env = Math.pow(1 - i / count, 1.4);
          d[i] = (Math.random() * 2 - 1) * env * (i % 7 < 3 ? 1 : 0.45);
        }
        const src = ac.createBufferSource();
        src.buffer = buf;

        const filter = ac.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = b.freq;
        filter.Q.value = 0.9;

        const gain = ac.createGain();
        gain.gain.setValueAtTime(b.vol, t + b.offset);
        gain.gain.exponentialRampToValueAtTime(0.001, t + b.offset + b.dur);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ac.destination);
        src.start(t + b.offset);
      });

      // Comedic "uh-oh" low thud
      const osc = ac.createOscillator();
      const og = ac.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(195, t);
      osc.frequency.exponentialRampToValueAtTime(72, t + 0.22);
      og.gain.setValueAtTime(0.11, t);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(og);
      og.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    }

    function playVictoryFanfare() {
      const ac = getAudioCtx();
      if (!ac) return;
      const t = ac.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        const start = t + idx * 0.1;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(start);
        osc.stop(start + 0.4);
      });
    }

    function shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function buildWoodTexture() {
      woodCanvas = document.createElement("canvas");
      woodCanvas.width = Math.max(1, Math.floor(width));
      woodCanvas.height = Math.max(1, Math.floor(height));
      const wctx = woodCanvas.getContext("2d");

      // Warm Savoyarde oak butcher-block planks
      const plankH = 44;
      const plankShades = ["#a67346", "#9a683e", "#b07d4f", "#9e6d41", "#ab7749"];
      for (let y = 0, row = 0; y < height; y += plankH, row++) {
        const base = plankShades[row % plankShades.length];
        wctx.fillStyle = base;
        wctx.fillRect(0, y, width, plankH);

        // Subtle grain lines
        wctx.strokeStyle = "rgba(69, 26, 3, 0.12)";
        wctx.lineWidth = 1;
        for (let g = 0; g < 6; g++) {
          const gy = y + 5 + g * 7 + (Math.random() - 0.5) * 3;
          wctx.beginPath();
          wctx.moveTo(0, gy);
          wctx.bezierCurveTo(
            width * 0.33,
            gy + (Math.random() - 0.5) * 5,
            width * 0.66,
            gy + (Math.random() - 0.5) * 5,
            width,
            gy
          );
          wctx.stroke();
        }

        // Plank seam
        wctx.fillStyle = "rgba(52, 22, 5, 0.28)";
        wctx.fillRect(0, y + plankH - 1.5, width, 1.5);
        wctx.fillStyle = "rgba(255, 232, 194, 0.14)";
        wctx.fillRect(0, y, width, 1);
      }

      // Faint inset stone/wooden chalet chopping board area
      const boardPadX = 16;
      const boardPadY = 22;
      const boardW = Math.max(120, binX - boardPadX * 2 - 8);
      const boardH = Math.max(120, height - boardPadY * 2);
      wctx.save();
      wctx.fillStyle = "rgba(245, 222, 179, 0.24)";
      wctx.strokeStyle = "rgba(69, 26, 3, 0.22)";
      wctx.lineWidth = 2;
      wctx.beginPath();
      wctx.roundRect(boardPadX, boardPadY, boardW, boardH, 16);
      wctx.fill();
      wctx.stroke();
      wctx.restore();

      // Subtle flour dusting patches on the worktop
      for (let i = 0; i < 6; i++) {
        const fx = 40 + Math.random() * Math.max(60, binX - 80);
        const fy = 40 + Math.random() * Math.max(60, height - 80);
        const fr = 24 + Math.random() * 34;
        const grad = wctx.createRadialGradient(fx, fy, 2, fx, fy, fr);
        grad.addColorStop(0, "rgba(255, 251, 235, 0.16)");
        grad.addColorStop(1, "rgba(255, 251, 235, 0)");
        wctx.fillStyle = grad;
        wctx.beginPath();
        wctx.arc(fx, fy, fr, 0, Math.PI * 2);
        wctx.fill();
      }
    }

    function resizeCanvas(repositionCrumbs) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return false;
      const oldBinX = binX;
      const oldH = height;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      binWidth = width < 480 ? 68 : 88;
      binX = width - binWidth;
      sweepRadius = width < 480 ? 48 : 56;

      if (repositionCrumbs && crumbs.length && oldBinX > 20 && oldH > 20) {
        const sx = binX / oldBinX;
        const sy = height / oldH;
        crumbs.forEach((c) => {
          if (!c.binned && !c.falling) {
            c.x = Math.min(binX - 12, Math.max(12, c.x * sx));
            c.y = Math.min(height - 12, Math.max(12, c.y * sy));
          }
        });
      }

      buildWoodTexture();
      return true;
    }

    function makeCrumbShape(sides, r) {
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const a = (Math.PI * 2 * i) / sides + (Math.random() - 0.5) * 0.45;
        const rad = r * (0.65 + Math.random() * 0.55);
        pts.push({ x: Math.cos(a) * rad, y: Math.sin(a) * rad });
      }
      return pts;
    }

    function spawnCrumbs() {
      const count = width < 480 ? 110 : 124;
      const palette = [
        "#f6d28b", // soft pale interior crumb
        "#e6b15c", // golden toast crumb
        "#c97a29", // baked crust flake
        "#9c5218", // crispy dark crust shard
        "#fce8b8"  // flaky breadcrumb speck
      ];
      crumbs = [];
      const usableW = Math.max(120, binX - 28);
      for (let i = 0; i < count; i++) {
        const isChunk = i < 8;
        const isSpeck = i > count - 28;
        const r = isChunk
          ? 7.5 + Math.random() * 4.5
          : isSpeck
          ? 2.2 + Math.random() * 1.6
          : 3.6 + Math.random() * 3.4;

        // Slightly cluster around center-left so player gets joyful big sweeps straight into the bin
        const x = 18 + Math.pow(Math.random(), 0.92) * (usableW - 14);
        const y = 20 + Math.random() * Math.max(80, height - 40);
        crumbs.push({
          x,
          y,
          vx: 0,
          vy: 0,
          r,
          rot: Math.random() * Math.PI * 2,
          vrot: 0,
          color: palette[isChunk ? 2 + (i % 2) : Math.floor(Math.random() * palette.length)],
          pts: isSpeck ? null : makeCrumbShape(isChunk ? 6 : 5, r),
          falling: false,
          binned: false,
          scale: 1,
          alpha: 1
        });
      }
      totalCrumbs = crumbs.length;
      clearedCount = 0;
      burstParticles = [];
      updateHud();
    }

    function spawnBurst(cx, cy, count) {
      const colors = ["#f6d28b", "#d97706", "#9c5218", "#fef3c7", "#c97a29"];
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 1.8 + Math.random() * 8.5;
        burstParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 2.2,
          r: 2.5 + Math.random() * 5,
          color: colors[i % colors.length],
          life: 1,
          decay: 0.016 + Math.random() * 0.016
        });
      }
    }

    function updateHud() {
      const pct = totalCrumbs ? Math.min(100, Math.round((clearedCount / totalCrumbs) * 100)) : 0;
      if (pctLabel) pctLabel.textContent = `${pct}%`;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (waveBadge) {
        waveBadge.textContent =
          disruptions >= MAX_SABOTAGES
            ? "FINAL CLEAN (5 / 5)"
            : `Sabotages: ${disruptions} / ${MAX_SABOTAGES}`;
      }
    }

    function renderCulpritsStrip() {
      if (!culpritsEl) return;
      if (!caughtSaboteurs.length) {
        culpritsEl.innerHTML = `<span class="baguette-culprits-empty">No suspects caught making crusty baguettes… yet.</span>`;
        return;
      }
      culpritsEl.innerHTML = caughtSaboteurs
        .map(
          (p) =>
            `<span class="baguette-culprit-chip"><img src="${p.faceImg}" alt="${p.name}" />${p.name} 🥖</span>`
        )
        .join("");
    }

    function triggerSabotage() {
      state = "sabotaged";
      pointer.active = false;
      const culprit = saboteursQueue[disruptions] || DATA.topTrumpsPlayers[disruptions % DATA.topTrumpsPlayers.length];
      disruptions += 1;
      caughtSaboteurs.push(culprit);
      shakeTime = 0.42;

      playBaguetteCrunch();
      spawnBurst(binX * 0.5, height * 0.38, 65);
      updateHud();
      renderCulpritsStrip();

      if (sabotageCountEl) sabotageCountEl.textContent = `Sabotage ${disruptions} / ${MAX_SABOTAGES}`;
      if (sabotageFaceEl) {
        sabotageFaceEl.src = culprit.faceImg;
        sabotageFaceEl.alt = culprit.name;
      }
      if (sabotageMsgEl) {
        sabotageMsgEl.textContent = `Oh no! ${culprit.name} has decided to make a crusty baguette!`;
      }
      if (sabotageOverlay) sabotageOverlay.classList.remove("hidden");

      // Prevent accidental mid-swipe dismissal on mobile
      if (continueBtn) {
        continueBtn.disabled = true;
        clearTimeout(lockoutTimer);
        lockoutTimer = setTimeout(() => {
          continueBtn.disabled = false;
        }, 450);
      }
    }

    function triggerWin() {
      state = "won";
      pointer.active = false;
      playVictoryFanfare();
      spawnBurst(binX * 0.5, height * 0.45, 70);
      updateHud();

      if (winCulpritsEl) {
        winCulpritsEl.innerHTML =
          `<span class="baguette-win-culprits-label">Survived baguette bombardment from:</span>` +
          caughtSaboteurs
            .map(
              (p) =>
                `<span class="baguette-culprit-chip"><img src="${p.faceImg}" alt="${p.name}" />${p.name}</span>`
            )
            .join("");
      }
      if (winModal) winModal.classList.remove("hidden");
    }

    function startNewGame() {
      clearTimeout(lockoutTimer);
      saboteursQueue = shuffle(DATA.topTrumpsPlayers).slice(0, MAX_SABOTAGES);
      caughtSaboteurs = [];
      disruptions = 0;
      state = "playing";
      binPulse = 0;
      shakeTime = 0;
      pointer.active = false;

      if (sabotageOverlay) sabotageOverlay.classList.add("hidden");
      if (winModal) winModal.classList.add("hidden");
      if (swipeHint) swipeHint.classList.remove("fade-out");

      resizeCanvas(false);
      spawnCrumbs();
      renderCulpritsStrip();
      ensureLoop();
    }

    function applyClothImpulse(cx, cy, mvx, mvy) {
      if (state !== "playing") return;
      let pushedAny = false;
      const moveMag = Math.hypot(mvx, mvy);

      for (let i = 0; i < crumbs.length; i++) {
        const c = crumbs[i];
        if (c.falling || c.binned) continue;

        const dx = c.x - cx;
        const dy = c.y - cy;
        const dist = Math.hypot(dx, dy);
        const reach = sweepRadius + c.r;

        if (dist < reach) {
          pushedAny = true;
          const falloff = 1 - dist / reach;
          const nx = dist > 0.01 ? dx / dist : 1;
          const ny = dist > 0.01 ? dy / dist : (Math.random() - 0.5) * 0.6;

          // Combine swipe velocity with outward broom impulse so short mobile wipes feel super satisfying
          const sweepForce = 0.52 + falloff * 0.45;
          c.vx += mvx * sweepForce + nx * (1.8 + falloff * 3.8);
          c.vy += mvy * sweepForce + ny * (1.4 + falloff * 2.8);

          // Gentle rightward assist when player is sweeping near or toward the bin
          if (mvx > 0.6) {
            c.vx += 0.9 + falloff * 1.4;
          } else if (c.x > binX - 52 && moveMag > 0.5) {
            c.vx += 1.6;
          }

          c.vrot += (Math.random() - 0.5) * 0.42;
        }
      }

      if (pushedAny) {
        playSweepSound();
      }
    }

    function stepPhysics() {
      if (binPulse > 0) binPulse = Math.max(0, binPulse - 0.08);
      if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - 0.018);

      let activeRemaining = 0;
      let newlyBinned = 0;

      for (let i = 0; i < crumbs.length; i++) {
        const c = crumbs[i];
        if (c.binned) continue;

        if (c.falling) {
          c.x += c.vx * 0.45;
          c.y += c.vy * 0.45;
          c.scale -= 0.095;
          c.alpha -= 0.09;
          c.rot += 0.25;
          if (c.scale <= 0.1 || c.alpha <= 0.05) {
            c.binned = true;
          }
          continue;
        }

        activeRemaining++;
        c.x += c.vx;
        c.y += c.vy;
        c.vx *= 0.86;
        c.vy *= 0.86;
        c.rot += c.vrot;
        c.vrot *= 0.88;

        // Clamp speed
        const sp = Math.hypot(c.vx, c.vy);
        if (sp > 24) {
          c.vx = (c.vx / sp) * 24;
          c.vy = (c.vy / sp) * 24;
        }

        // Bounce off top / bottom / left walls (right edge drops into the BIN!)
        if (c.x < c.r + 4) {
          c.x = c.r + 4;
          c.vx = Math.abs(c.vx) * 0.45;
        }
        if (c.y < c.r + 4) {
          c.y = c.r + 4;
          c.vy = Math.abs(c.vy) * 0.45;
        }
        if (c.y > height - c.r - 4) {
          c.y = height - c.r - 4;
          c.vy = -Math.abs(c.vy) * 0.45;
        }

        // Entered right-hand bin zone!
        if (c.x >= binX - 2) {
          c.falling = true;
          c.vx = 2.6 + Math.random() * 2;
          c.vy = (height * 0.5 - c.y) * 0.03;
          clearedCount += 1;
          newlyBinned += 1;
          binPulse = 1;
          activeRemaining -= 1;
        }
      }

      if (newlyBinned > 0) {
        playBinPlink();
        updateHud();
      }

      // Check 75% sabotage disruption (waves 1..5) or 100% completion (wave 6)
      if (state === "playing" && totalCrumbs > 0) {
        if (disruptions < MAX_SABOTAGES) {
          if (clearedCount >= Math.ceil(totalCrumbs * SABOTAGE_THRESHOLD)) {
            triggerSabotage();
          }
        } else {
          // Forgiving auto-flick for last 1–2 stray crumbs so player never hunts a pixel
          if (activeRemaining > 0 && activeRemaining <= 2) {
            crumbs.forEach((c) => {
              if (!c.falling && !c.binned) {
                c.falling = true;
                c.vx = 6;
                c.vy = 0;
                clearedCount += 1;
                binPulse = 1;
              }
            });
            activeRemaining = 0;
            updateHud();
          }
          if (activeRemaining === 0 && clearedCount >= totalCrumbs) {
            triggerWin();
          }
        }
      }

      // Update burst particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.life -= p.decay;
        if (p.life <= 0) burstParticles.splice(i, 1);
      }
    }

    function drawBin() {
      ctx.save();

      // Drop lip & dashed target line
      ctx.fillStyle = `rgba(15, 23, 42, ${0.84 + binPulse * 0.14})`;
      ctx.fillRect(binX, 0, binWidth, height);

      // Inner bin recess gradient
      const bg = ctx.createLinearGradient(binX, 0, width, 0);
      bg.addColorStop(0, binPulse > 0.15 ? "#15803d" : "#1e293b");
      bg.addColorStop(1, "#0f172a");
      ctx.fillStyle = bg;
      ctx.fillRect(binX + 4, 0, binWidth - 4, height);

      // Dashed yellow/cream edge strip inviting swipes
      ctx.strokeStyle = binPulse > 0.15 ? "#a3e635" : "#fcd34d";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(binX + 2, 0);
      ctx.lineTo(binX + 2, height);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bin icon & label
      const scale = 1 + binPulse * 0.18;
      ctx.translate(binX + binWidth / 2, height / 2);
      ctx.scale(scale, scale);

      ctx.font = "28px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🗑️", 0, -24);

      ctx.fillStyle = binPulse > 0.15 ? "#d9f99d" : "#fef08a";
      ctx.font = "800 12px Poppins, sans-serif";
      ctx.fillText("BIN", 0, 8);

      ctx.fillStyle = "rgba(255,255,255,0.72)";
      ctx.font = "600 9.5px Poppins, sans-serif";
      ctx.fillText("SWEEP", 0, 26);
      ctx.fillText("HERE →", 0, 38);

      ctx.restore();
    }

    function drawCloth() {
      if (!pointer.active || state !== "playing") return;
      ctx.save();
      ctx.translate(pointer.x, pointer.y);
      ctx.rotate(pointer.angle);

      const cw = 64;
      const ch = 44;

      // Soft sweep halo showing generous wipe radius
      ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
      ctx.beginPath();
      ctx.arc(0, 0, sweepRadius, 0, Math.PI * 2);
      ctx.fill();

      // Drop shadow
      ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
      ctx.beginPath();
      ctx.roundRect(-cw / 2 + 3, -ch / 2 + 5, cw, ch, 10);
      ctx.fill();

      // Cream French kitchen tea-towel cloth
      ctx.fillStyle = "#fafaf9";
      ctx.strokeStyle = "#d6d3d1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 10);
      ctx.fill();
      ctx.stroke();

      // Classic French red & navy stripes
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(-cw / 2 + 8, -ch / 2 + 6, cw - 16, 4);
      ctx.fillRect(-cw / 2 + 8, ch / 2 - 10, cw - 16, 4);
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(-cw / 2 + 8, -ch / 2 + 13, cw - 16, 3);
      ctx.fillRect(-cw / 2 + 8, ch / 2 - 16, cw - 16, 3);

      // Subtle cloth fold highlight
      ctx.strokeStyle = "rgba(120, 113, 108, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-14, -4);
      ctx.quadraticCurveTo(0, 4, 15, -3);
      ctx.stroke();

      ctx.restore();
    }

    function drawFrame() {
      ctx.save();
      if (shakeTime > 0) {
        const mag = shakeTime * 11;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      if (woodCanvas) {
        ctx.drawImage(woodCanvas, 0, 0, width, height);
      } else {
        ctx.fillStyle = "#9e6d41";
        ctx.fillRect(0, 0, width, height);
      }

      drawBin();

      // Draw crumbs
      for (let i = 0; i < crumbs.length; i++) {
        const c = crumbs[i];
        if (c.binned) continue;
        ctx.save();
        ctx.globalAlpha = Math.max(0, c.alpha);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(c.scale, c.scale);

        // Shadow
        ctx.fillStyle = "rgba(45, 20, 4, 0.28)";
        ctx.beginPath();
        ctx.arc(1.2, 1.8, c.r * 0.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = c.color;
        if (c.pts) {
          ctx.beginPath();
          ctx.moveTo(c.pts[0].x, c.pts[0].y);
          for (let j = 1; j < c.pts.length; j++) {
            ctx.lineTo(c.pts[j].x, c.pts[j].y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(92, 45, 10, 0.35)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, c.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw sabotage / victory burst particles
      for (let i = 0; i < burstParticles.length; i++) {
        const p = burstParticles[i];
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      drawCloth();
      ctx.restore();
    }

    function loop() {
      if (arena.classList.contains("hidden")) {
        rafId = null;
        return;
      }
      stepPhysics();
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    }

    function ensureLoop() {
      if (!rafId && !arena.classList.contains("hidden")) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function getCanvasPoint(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (state !== "playing") return;
      e.preventDefault();
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      getAudioCtx();
      const pt = getCanvasPoint(e);
      pointer.active = true;
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.prevX = pt.x;
      pointer.prevY = pt.y;
      pointer.vx = 0;
      pointer.vy = 0;
      if (swipeHint) swipeHint.classList.add("fade-out");
      applyClothImpulse(pt.x, pt.y, 2.5, 0);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!pointer.active || state !== "playing") return;
      e.preventDefault();
      const pt = getCanvasPoint(e);
      const mvx = pt.x - pointer.prevX;
      const mvy = pt.y - pointer.prevY;
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.vx = mvx;
      pointer.vy = mvy;
      if (Math.hypot(mvx, mvy) > 1.5) {
        pointer.angle = Math.max(-0.45, Math.min(0.45, mvx * 0.015));
      }
      applyClothImpulse(pt.x, pt.y, mvx, mvy);
    });

    function endPointer(e) {
      if (canvas.releasePointerCapture && e.pointerId !== undefined) {
        try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      pointer.active = false;
    }

    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", endPointer);
    canvas.addEventListener("pointerleave", endPointer);

    if (continueBtn) {
      continueBtn.addEventListener("click", () => {
        if (continueBtn.disabled) return;
        if (sabotageOverlay) sabotageOverlay.classList.add("hidden");
        state = "playing";
        spawnCrumbs();
      });
    }

    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
        showToast(soundEnabled ? "Baguette SFX unmuted 🔊" : "Baguette SFX muted 🔇");
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        startNewGame();
        showToast("Worktop re-bombarded. Start wiping! 🥖");
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        startNewGame();
        showToast("Good lad. Fresh kitchen disaster ready! 🧹");
      });
    }

    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        if (winModal) winModal.classList.add("hidden");
        stopLoop();
        arena.classList.add("hidden");
        state = "idle";
        showToast("Walked straight out of the chalet kitchen. Not your problem anymore. 🥖🚶‍♂️");
      });
    }

    function hideAllOtherArenas() {
      ["battleshitsArena", "wollyArena", "trumpsArena", "clawArena"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });
    }

    openBtn.addEventListener("click", () => {
      hideAllOtherArenas();
      arena.classList.remove("hidden");
      if (state === "idle" || state === "won") {
        startNewGame();
      } else {
        resizeCanvas(true);
        ensureLoop();
      }
      arena.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        stopLoop();
        arena.classList.add("hidden");
      });
    }

    // Ensure opening any other game hides Baguette Blitzkrieg too
    ["openBattleshitsBtn", "openWollyBtn", "openTrumpsBtn", "openClawBtn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          stopLoop();
          arena.classList.add("hidden");
        });
      }
    });

    window.addEventListener("resize", () => {
      if (!arena.classList.contains("hidden")) {
        resizeCanvas(true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     16. REALISTIC 3D ALPE D'HUEZ ROUTE EXPLORER (MAPLIBRE GL + FALLBACK)
     ------------------------------------------------------------------------ */
  function initRoute3dExplorer() {
    const openBtn = document.getElementById("openRoute3dBtn");
    const modal = document.getElementById("route3dModal");
    const closeBtn = document.getElementById("closeRoute3dBtn");
    const startSel = document.getElementById("route3dStart");
    const endSel = document.getElementById("route3dEnd");
    const swapBtn = document.getElementById("route3dSwapBtn");
    const goBtn = document.getElementById("route3dGoBtn");
    const presetsEl = document.getElementById("route3dPresets");

    const mapEl = document.getElementById("route3dMap");
    const fallbackCanvas = document.getElementById("route3dFallbackCanvas");

    const flyBtn = document.getElementById("route3dFlyBtn");
    const orbitBtn = document.getElementById("route3dOrbitBtn");
    const pistesBtn = document.getElementById("route3dPistesBtn");
    const reliefBtn = document.getElementById("route3dReliefBtn");
    const resetBtn = document.getElementById("route3dResetBtn");

    const modeEl = document.getElementById("r3dMode");
    const distEl = document.getElementById("r3dDist");
    const timeEl = document.getElementById("r3dTime");
    const elevEl = document.getElementById("r3dElev");
    const elevLiveEl = document.getElementById("r3dElevLive");
    const elevSvg = document.getElementById("route3dElevSvg");
    const legsEl = document.getElementById("route3dLegs");
    const banterEl = document.getElementById("route3dBanter");

    if (!openBtn || !modal || !startSel || !endSel || !DATA.route3dDestinations) return;

    const DESTS = DATA.route3dDestinations;
    const WAYPOINTS = DATA.route3dWaypoints || [];
    const EDGES = DATA.route3dEdges || [];
    const PRESETS = DATA.route3dPresets || [];
    const NOTES = DATA.route3dNotes || {};

    const nodeMap = {};
    DESTS.forEach((d) => { nodeMap[d.id] = d; });
    WAYPOINTS.forEach((w) => { nodeMap[w.id] = w; });

    const MODE_META = {
      ski: { icon: "🎿", label: "Ski" },
      lift: { icon: "🚡", label: "Lift" },
      walk: { icon: "🥾", label: "Walk" },
      shuttle: { icon: "🚌", label: "Shuttle" }
    };

    // Populate Start (A) and End (B) selects
    const optsHtml = DESTS.map(
      (d) => `<option value="${d.id}">${d.icon} ${d.name}</option>`
    ).join("");
    startSel.innerHTML = optsHtml;
    endSel.innerHTML = optsHtml;
    startSel.value = "bar-folie";
    endSel.value = "chalet-hq";

    // Populate Quick Preset Chips
    if (presetsEl) {
      presetsEl.innerHTML = PRESETS.map(
        (p, idx) =>
          `<button type="button" class="r3d-preset-chip ${idx === 0 ? "active" : ""}" data-from="${p.from}" data-to="${p.to}">${p.label}</button>`
      ).join("");
      presetsEl.querySelectorAll(".r3d-preset-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          startSel.value = chip.dataset.from;
          endSel.value = chip.dataset.to;
          selectAndRenderRoute();
        });
      });
    }

    function syncPresetHighlight() {
      if (!presetsEl) return;
      presetsEl.querySelectorAll(".r3d-preset-chip").forEach((chip) => {
        chip.classList.toggle(
          "active",
          chip.dataset.from === startSel.value && chip.dataset.to === endSel.value
        );
      });
    }

    // Dijkstra shortest path over directed Alpine graph
    function computeRoute3d(startId, endId) {
      const dist = {};
      const prevEdge = {};
      const prevNode = {};
      const unvisited = new Set(Object.keys(nodeMap));

      Object.keys(nodeMap).forEach((id) => { dist[id] = Infinity; });
      dist[startId] = 0;

      while (unvisited.size) {
        let cur = null;
        let best = Infinity;
        unvisited.forEach((id) => {
          if (dist[id] < best) {
            best = dist[id];
            cur = id;
          }
        });
        if (!cur || best === Infinity || cur === endId) break;
        unvisited.delete(cur);

        EDGES.forEach((e) => {
          if (e.from !== cur || !unvisited.has(e.to)) return;
          const weight = e.mins + e.distKm * 0.4;
          const alt = dist[cur] + weight;
          if (alt < dist[e.to]) {
            dist[e.to] = alt;
            prevEdge[e.to] = e;
            prevNode[e.to] = cur;
          }
        });
      }

      const startNode = nodeMap[startId];
      const endNode = nodeMap[endId];
      let edges = [];
      let rawPts = [];

      if (prevEdge[endId]) {
        let step = endId;
        while (step && prevEdge[step]) {
          edges.unshift(prevEdge[step]);
          step = prevNode[step];
        }
        edges.forEach((e, idx) => {
          const a = nodeMap[e.from];
          const b = nodeMap[e.to];
          if (idx === 0) rawPts.push([a.lng, a.lat, a.elevM]);
          (e.via || []).forEach((pt) => rawPts.push([pt[0], pt[1], pt[2]]));
          rawPts.push([b.lng, b.lat, b.elevM]);
        });
      } else {
        // Fallback direct arc if ever disconnected
        rawPts = [
          [startNode.lng, startNode.lat, startNode.elevM],
          [(startNode.lng + endNode.lng) / 2, (startNode.lat + endNode.lat) / 2, Math.max(startNode.elevM, endNode.elevM) + 60],
          [endNode.lng, endNode.lat, endNode.elevM]
        ];
        edges = [{
          from: startId,
          to: endId,
          mode: "ski",
          distKm: 1.5,
          mins: 8,
          label: `${startNode.shortName} → ${endNode.shortName}`,
          color: "#0ea5e9"
        }];
      }

      // Smooth Catmull-Rom / linear densification for silky 3D curve & animation
      const dense = [];
      const stepsPerSeg = Math.max(6, Math.min(20, Math.round(110 / Math.max(1, rawPts.length - 1))));
      for (let i = 0; i < rawPts.length - 1; i++) {
        const p0 = rawPts[Math.max(0, i - 1)];
        const p1 = rawPts[i];
        const p2 = rawPts[i + 1];
        const p3 = rawPts[Math.min(rawPts.length - 1, i + 2)];
        for (let s = 0; s < stepsPerSeg; s++) {
          const t = s / stepsPerSeg;
          const t2 = t * t;
          const t3 = t2 * t;
          const interp = (k) =>
            0.5 * (
              2 * p1[k] +
              (-p0[k] + p2[k]) * t +
              (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 +
              (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3
            );
          dense.push([interp(0), interp(1), Math.round(interp(2))]);
        }
      }
      dense.push(rawPts[rawPts.length - 1]);

      const totalDist = edges.reduce((acc, e) => acc + e.distKm, 0);
      const totalMins = edges.reduce((acc, e) => acc + e.mins, 0);
      const modesUsed = [...new Set(edges.map((e) => e.mode))];
      const elevDelta = endNode.elevM - startNode.elevM;

      let primaryModeLabel = "Mixed Route";
      if (modesUsed.length === 1 && modesUsed[0] === "ski") primaryModeLabel = "🎿 Ski-In Direct";
      else if (modesUsed.length === 1 && modesUsed[0] === "walk") primaryModeLabel = "🥾 Short Walk";
      else if (modesUsed.includes("lift") && modesUsed.includes("ski")) primaryModeLabel = "🚡 Lift + Ski";
      else if (modesUsed.includes("lift") && modesUsed.includes("shuttle")) primaryModeLabel = "🚡 Shuttle + Lifts";
      else if (modesUsed.includes("lift")) primaryModeLabel = "🚡 Lifts + Walk";
      else if (modesUsed.includes("shuttle")) primaryModeLabel = "🚌 Free Shuttle + Walk";
      else primaryModeLabel = `${MODE_META[modesUsed[0]].icon} ${MODE_META[modesUsed[0]].label}`;

      // Primary line colour matches dominant edge
      const hasBlack = edges.some((e) => e.color === "#1e293b");
      const hasRed = edges.some((e) => e.color === "#ef4444");
      const lineColor = hasBlack
        ? "#f97316"
        : hasRed
        ? "#ef4444"
        : modesUsed.includes("ski")
        ? "#0ea5e9"
        : modesUsed.includes("lift")
        ? "#f59e0b"
        : "#ec4899";

      const key = `${startId}->${endId}`;
      const note =
        NOTES[key] ||
        (elevDelta <= -200
          ? `Cracking ${Math.abs(elevDelta)}m downhill blast from ${startNode.shortName} to ${endNode.shortName}. Tuck low, avoid the French ski school snake, and claim bragging rights at the bottom.`
          : elevDelta >= 200
          ? `Upward mission of +${elevDelta}m via lifts & alpine links from ${startNode.shortName} to ${endNode.shortName}. Plenty of time on the gondola to debate which pub we're starting at.`
          : `Easy ${totalDist.toFixed(1)} km resort hop between ${startNode.shortName} and ${endNode.shortName}. Zero heroics required — ideal in ski boots or after three Kronenbourgs.`);

      return {
        startNode,
        endNode,
        edges,
        coords: dense,
        totalDist,
        totalMins,
        elevDelta,
        primaryModeLabel,
        lineColor,
        note,
        travelerEmoji: modesUsed.includes("ski")
          ? "⛷️"
          : modesUsed.includes("lift")
          ? "🚡"
          : modesUsed.includes("shuttle")
          ? "🚌"
          : "🥾"
      };
    }

    function computeBearing(p1, p2) {
      const toRad = (d) => (d * Math.PI) / 180;
      const toDeg = (r) => (r * 180) / Math.PI;
      const dLng = toRad(p2[0] - p1[0]);
      const lat1 = toRad(p1[1]);
      const lat2 = toRad(p2[1]);
      const y = Math.sin(dLng) * Math.cos(lat2);
      const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
      return (toDeg(Math.atan2(y, x)) + 360) % 360;
    }

    // State
    let map3d = null;
    let mapLoaded = false;
    let useFallback = false;
    let currentRoute = null;
    let startMarker = null;
    let endMarker = null;
    let travelerMarker = null;
    let camMode = "idle"; // "idle" | "fly" | "orbit"
    let pistesVisible = true;
    let reliefExag = 1.45;
    let animT = 0;
    let animRaf = null;
    let lastFrameAt = 0;
    let elevDotEl = null;
    let elevPlot = null;

    function stopAnimLoop() {
      if (animRaf) {
        window.cancelAnimationFrame(animRaf);
        animRaf = null;
      }
    }

    function setCameraMode(mode) {
      camMode = mode;
      if (flyBtn) flyBtn.classList.toggle("active", mode === "fly");
      if (orbitBtn) orbitBtn.classList.toggle("active", mode === "orbit");
    }

    function renderElevationSvg(route) {
      if (!elevSvg || !route.coords.length) return;
      const W = 600;
      const H = 92;
      const padL = 36;
      const padR = 16;
      const padT = 14;
      const padB = 20;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      const elevs = route.coords.map((c) => c[2]);
      let minE = Math.min(...elevs);
      let maxE = Math.max(...elevs);
      if (maxE - minE < 30) {
        minE -= 20;
        maxE += 20;
      }

      const toX = (i) => padL + (i / (route.coords.length - 1)) * plotW;
      const toY = (e) => padT + plotH - ((e - minE) / (maxE - minE)) * plotH;

      const linePts = route.coords.map((c, i) => `${toX(i).toFixed(1)},${toY(c[2]).toFixed(1)}`).join(" ");
      const areaD = `M ${padL},${padT + plotH} L ${linePts.replace(/ /g, " L ")} L ${padL + plotW},${padT + plotH} Z`;

      const startY = toY(elevs[0]).toFixed(1);
      const endY = toY(elevs[elevs.length - 1]).toFixed(1);

      elevSvg.innerHTML = `
        <defs>
          <linearGradient id="r3dElevGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${route.lineColor}" stop-opacity="0.55" />
            <stop offset="100%" stop-color="${route.lineColor}" stop-opacity="0.04" />
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${padL + plotW}" y2="${padT}" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.35)" />
        <text x="${padL - 4}" y="${padT + 4}" text-anchor="end" fill="#94a3b8" font-size="9.5" font-weight="600">${Math.round(maxE)}m</text>
        <text x="${padL - 4}" y="${padT + plotH + 3}" text-anchor="end" fill="#94a3b8" font-size="9.5" font-weight="600">${Math.round(minE)}m</text>
        <path d="${areaD}" fill="url(#r3dElevGrad)" />
        <polyline points="${linePts}" fill="none" stroke="${route.lineColor}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
        <circle cx="${padL}" cy="${startY}" r="4.5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5" />
        <circle cx="${padL + plotW}" cy="${endY}" r="4.5" fill="#4ade80" stroke="#ffffff" stroke-width="1.5" />
        <text x="${padL}" y="${H - 4}" text-anchor="start" fill="#bae6fd" font-size="9.5" font-weight="700">A: ${route.startNode.elevM}m</text>
        <text x="${padL + plotW}" y="${H - 4}" text-anchor="end" fill="#bbf7d0" font-size="9.5" font-weight="700">B: ${route.endNode.elevM}m</text>
        <circle id="r3dElevDot" cx="${padL}" cy="${startY}" r="6" fill="#facc15" stroke="#ffffff" stroke-width="2" />
      `;
      elevDotEl = document.getElementById("r3dElevDot");
      elevPlot = { padL, padT, plotW, plotH, minE, maxE };
    }

    function updateIntel(route) {
      if (modeEl) modeEl.textContent = route.primaryModeLabel;
      if (distEl) distEl.textContent = `${route.totalDist.toFixed(1)} km`;
      if (timeEl) timeEl.textContent = `~${route.totalMins} mins`;
      if (elevEl) {
        const d = route.elevDelta;
        elevEl.textContent = d === 0 ? "Flat (0m)" : d > 0 ? `+${d}m climb` : `${d}m drop`;
      }
      if (elevLiveEl) {
        elevLiveEl.textContent = `${route.startNode.shortName} (${route.startNode.elevM}m) → ${route.endNode.shortName} (${route.endNode.elevM}m)`;
      }
      if (legsEl) {
        legsEl.innerHTML = route.edges
          .map((e, i) => {
            const m = MODE_META[e.mode] || MODE_META.ski;
            const sep = i > 0 ? `<span class="r3d-leg-arrow">→</span>` : "";
            return `${sep}<span class="r3d-leg-chip">${m.icon} ${e.label} (${e.mins}m)</span>`;
          })
          .join("");
      }
      if (banterEl) banterEl.textContent = route.note;
      renderElevationSvg(route);
    }

    function createPinEl(cls, text) {
      const el = document.createElement("div");
      el.className = `r3d-pin ${cls}`;
      el.innerHTML = `
        <span class="r3d-pin-label">${text}</span>
        <span class="r3d-pin-stem"></span>
        <span class="r3d-pin-dot"></span>
      `;
      return el;
    }

    function frameRoute3d(route) {
      if (!map3d || !mapLoaded || !route) return;
      const bounds = new window.maplibregl.LngLatBounds();
      route.coords.forEach((c) => bounds.extend([c[0], c[1]]));
      // Aim slightly uphill / side-on so the sunlit mountain slope & sky frame the route with zero foreground ridge obstruction
      const isDownhill = route.endNode.elevM < route.startNode.elevM;
      const baseBearing = isDownhill
        ? computeBearing(route.coords[route.coords.length - 1], route.coords[0])
        : computeBearing(route.coords[0], route.coords[route.coords.length - 1]);
      const bearing = (baseBearing + 24) % 360;
      const pad = window.innerWidth < 720
        ? { top: 112, bottom: 52, left: 52, right: 56 }
        : { top: 96, bottom: 72, left: 96, right: 96 };

      map3d.fitBounds(bounds, {
        padding: pad,
        pitch: 52,
        bearing,
        maxZoom: 14.6,
        duration: 1000
      });
    }

    function renderRouteOnMap3d(route) {
      if (!map3d || !mapLoaded || !route) return;

      const geojson = {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: route.coords.map((c) => [c[0], c[1]])
        }
      };

      if (map3d.getSource("route3d-path")) {
        map3d.getSource("route3d-path").setData(geojson);
        if (map3d.getLayer("route3d-core")) {
          map3d.setPaintProperty("route3d-core", "line-color", route.lineColor);
        }
      } else {
        map3d.addSource("route3d-path", { type: "geojson", data: geojson });
        map3d.addLayer({
          id: "route3d-glow",
          type: "line",
          source: "route3d-path",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": "#ffffff",
            "line-width": 12,
            "line-opacity": 0.78,
            "line-blur": 4
          }
        });
        map3d.addLayer({
          id: "route3d-core",
          type: "line",
          source: "route3d-path",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": route.lineColor,
            "line-width": 6.5,
            "line-opacity": 1
          }
        });
        map3d.addLayer({
          id: "route3d-dash",
          type: "line",
          source: "route3d-path",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": "#ffffff",
            "line-width": 2.4,
            "line-dasharray": [1.5, 2.5],
            "line-opacity": 0.95
          }
        });
      }

      if (startMarker) startMarker.remove();
      if (endMarker) endMarker.remove();
      if (travelerMarker) travelerMarker.remove();

      startMarker = new window.maplibregl.Marker({
        element: createPinEl("r3d-pin-start", `A · ${route.startNode.icon} ${route.startNode.shortName}`),
        anchor: "bottom",
        opacityWhenCovered: 1
      })
        .setLngLat([route.startNode.lng, route.startNode.lat])
        .addTo(map3d);

      endMarker = new window.maplibregl.Marker({
        element: createPinEl("r3d-pin-end", `B · ${route.endNode.icon} ${route.endNode.shortName}`),
        anchor: "bottom",
        opacityWhenCovered: 1
      })
        .setLngLat([route.endNode.lng, route.endNode.lat])
        .addTo(map3d);

      const travEl = document.createElement("div");
      travEl.className = "r3d-traveler-marker";
      travEl.textContent = route.travelerEmoji;
      travelerMarker = new window.maplibregl.Marker({
        element: travEl,
        anchor: "center",
        opacityWhenCovered: 1
      })
        .setLngLat([route.startNode.lng, route.startNode.lat])
        .addTo(map3d);

      frameRoute3d(route);
    }

    // Graceful 2.5D Canvas Alpine fallback if WebGL or MapLibre unavailable
    function drawFallbackScene(t) {
      if (!fallbackCanvas || !currentRoute) return;
      const rect = fallbackCanvas.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;
      if (fallbackCanvas.width !== Math.round(w * dpr) || fallbackCanvas.height !== Math.round(h * dpr)) {
        fallbackCanvas.width = Math.round(w * dpr);
        fallbackCanvas.height = Math.round(h * dpr);
      }
      const ctx = fallbackCanvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Alpine sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#1d4ed8");
      sky.addColorStop(0.45, "#93c5fd");
      sky.addColorStop(0.75, "#e0f2fe");
      sky.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Layered sunlit 3D mountain ridges
      const ridges = [
        { y: h * 0.42, amp: 52, col: "#94a3b8", seed: 1.2 },
        { y: h * 0.56, amp: 42, col: "#e2e8f0", seed: 2.7 },
        { y: h * 0.72, amp: 28, col: "#f8fafc", seed: 4.1 }
      ];
      ridges.forEach((r) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 18) {
          const py = r.y - Math.abs(Math.sin(x * 0.008 + r.seed)) * r.amp - Math.sin(x * 0.02 + r.seed) * 14;
          ctx.lineTo(x, py);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = r.col;
        ctx.fill();
      });

      // Project route coords cleanly inside canvas
      const coords = currentRoute.coords;
      const lngs = coords.map((c) => c[0]);
      const elevs = coords.map((c) => c[2]);
      const minLng = Math.min(...lngs);
      const maxLng = Math.max(...lngs);
      const minE = Math.min(...elevs);
      const maxE = Math.max(...elevs);
      const padX = 56;
      const px = (c) => padX + ((c[0] - minLng) / Math.max(0.001, maxLng - minLng)) * (w - padX * 2);
      const py = (c) => h * 0.76 - ((c[2] - minE) / Math.max(60, maxE - minE)) * (h * 0.46);

      // Glowing route ribbon
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      coords.forEach((c, i) => (i === 0 ? ctx.moveTo(px(c), py(c)) : ctx.lineTo(px(c), py(c))));
      ctx.stroke();

      ctx.strokeStyle = currentRoute.lineColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      coords.forEach((c, i) => (i === 0 ? ctx.moveTo(px(c), py(c)) : ctx.lineTo(px(c), py(c))));
      ctx.stroke();
      ctx.restore();

      // Start & End markers
      const sPt = coords[0];
      const ePt = coords[coords.length - 1];
      [[sPt, "#0284c7", `A · ${currentRoute.startNode.shortName}`], [ePt, "#16a34a", `B · ${currentRoute.endNode.shortName}`]].forEach(([pt, col, lbl]) => {
        const x = px(pt);
        const y = py(pt);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.font = "700 11px Poppins, sans-serif";
        ctx.fillStyle = col;
        ctx.textAlign = "center";
        ctx.fillText(lbl, x, y - 16);
      });

      // Moving traveller
      const idx = Math.min(coords.length - 1, Math.floor(t * (coords.length - 1)));
      const tc = coords[idx];
      ctx.font = "22px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(currentRoute.travelerEmoji, px(tc), py(tc) - 10);
    }

    function updateElevDot(t) {
      if (!elevDotEl || !elevPlot || !currentRoute || !currentRoute.coords.length) return;
      const n = currentRoute.coords.length;
      const f = Math.min(n - 1, Math.max(0, t * (n - 1)));
      const i = Math.floor(f);
      const frac = f - i;
      const e1 = currentRoute.coords[i][2];
      const e2 = currentRoute.coords[Math.min(n - 1, i + 1)][2];
      const elev = e1 + (e2 - e1) * frac;
      const cx = elevPlot.padL + (f / (n - 1)) * elevPlot.plotW;
      const cy = elevPlot.padT + elevPlot.plotH - ((elev - elevPlot.minE) / (elevPlot.maxE - elevPlot.minE)) * elevPlot.plotH;
      elevDotEl.setAttribute("cx", cx.toFixed(1));
      elevDotEl.setAttribute("cy", cy.toFixed(1));
      if (elevLiveEl) {
        elevLiveEl.textContent = `${currentRoute.travelerEmoji} ${Math.round(elev)}m altitude · ${Math.round(t * 100)}%`;
      }
    }

    function tickAnim(now) {
      if (modal.classList.contains("hidden") || !currentRoute) {
        animRaf = null;
        return;
      }
      if (!lastFrameAt) lastFrameAt = now;
      const dt = Math.min(0.08, (now - lastFrameAt) / 1000);
      lastFrameAt = now;

      const speed = camMode === "fly" ? 0.11 : 0.085;
      animT = (animT + dt * speed) % 1;

      const coords = currentRoute.coords;
      const f = animT * (coords.length - 1);
      const idx = Math.floor(f);
      const frac = f - idx;
      const p1 = coords[idx];
      const p2 = coords[Math.min(coords.length - 1, idx + 1)];
      const curLng = p1[0] + (p2[0] - p1[0]) * frac;
      const curLat = p1[1] + (p2[1] - p1[1]) * frac;

      if (travelerMarker && mapLoaded && !useFallback) {
        travelerMarker.setLngLat([curLng, curLat]);
      }

      if (map3d && mapLoaded && !useFallback) {
        if (camMode === "fly") {
          const lookIdx = Math.min(coords.length - 1, idx + 8);
          const bearing = computeBearing([curLng, curLat], coords[lookIdx]);
          map3d.jumpTo({
            center: [curLng, curLat],
            bearing,
            pitch: 70,
            zoom: 15.1
          });
        } else if (camMode === "orbit") {
          map3d.setBearing((map3d.getBearing() + dt * 14) % 360);
        }
      } else if (useFallback) {
        drawFallbackScene(animT);
      }

      updateElevDot(animT);
      animRaf = window.requestAnimationFrame(tickAnim);
    }

    function ensureAnimLoop() {
      if (!animRaf && !modal.classList.contains("hidden")) {
        lastFrameAt = 0;
        animRaf = window.requestAnimationFrame(tickAnim);
      }
    }

    function selectAndRenderRoute() {
      if (startSel.value === endSel.value) {
        const alt = DESTS.find((d) => d.id !== startSel.value);
        if (alt) endSel.value = alt.id;
        showToast("Picked a different finish so you actually go somewhere! 🎿");
      }
      setCameraMode("idle");
      syncPresetHighlight();
      currentRoute = computeRoute3d(startSel.value, endSel.value);
      animT = 0;
      updateIntel(currentRoute);

      if (useFallback) {
        drawFallbackScene(0);
      } else if (map3d && mapLoaded) {
        renderRouteOnMap3d(currentRoute);
      }
      ensureAnimLoop();
    }

    function activateFallback() {
      useFallback = true;
      if (mapEl) mapEl.classList.add("hidden");
      if (fallbackCanvas) fallbackCanvas.classList.remove("hidden");
      if (currentRoute) drawFallbackScene(animT);
      ensureAnimLoop();
    }

    function initMapLibre() {
      if (map3d || useFallback) {
        if (map3d && mapLoaded) {
          map3d.resize();
          if (currentRoute) frameRoute3d(currentRoute);
        }
        return;
      }

      if (typeof window.maplibregl === "undefined") {
        activateFallback();
        return;
      }

      try {
        map3d = new window.maplibregl.Map({
          container: "route3dMap",
          center: [6.088, 45.095],
          zoom: 13.8,
          pitch: 52,
          bearing: 75,
          maxPitch: 80,
          antialias: true,
          attributionControl: false,
          style: {
            version: 8,
            sky: {
              "sky-color": "#2563eb",
              "sky-horizon-blend": 0.4,
              "horizon-color": "#dbeafe",
              "horizon-fog-blend": 0.35,
              "fog-color": "#e0f2fe",
              "fog-ground-blend": 0.15
            },
            sources: {
              satellite: {
                type: "raster",
                tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
                tileSize: 256,
                maxzoom: 17,
                attribution: "Imagery © Esri"
              },
              pistes: {
                type: "raster",
                tiles: ["https://tiles.opensnowmap.org/pistes/{z}/{x}/{y}.png"],
                tileSize: 256,
                maxzoom: 17,
                attribution: "Pistes © OpenSnowMap"
              },
              terrainDem: {
                type: "raster-dem",
                encoding: "terrarium",
                tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
                tileSize: 256,
                maxzoom: 14
              },
              hillshadeDem: {
                type: "raster-dem",
                encoding: "terrarium",
                tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
                tileSize: 256,
                maxzoom: 14
              }
            },
            terrain: {
              source: "terrainDem",
              exaggeration: reliefExag
            },
            layers: [
              {
                id: "satellite-layer",
                type: "raster",
                source: "satellite"
              },
              {
                id: "hillshade-layer",
                type: "hillshade",
                source: "hillshadeDem",
                paint: {
                  "hillshade-exaggeration": 0.36,
                  "hillshade-shadow-color": "#1e3a5f",
                  "hillshade-highlight-color": "#fffbeb",
                  "hillshade-accent-color": "#38bdf8"
                }
              },
              {
                id: "pistes-layer",
                type: "raster",
                source: "pistes",
                layout: { visibility: pistesVisible ? "visible" : "none" },
                paint: { "raster-opacity": 0.9 }
              }
            ]
          }
        });

        map3d.addControl(
          new window.maplibregl.AttributionControl({ compact: true }),
          "bottom-right"
        );
        map3d.addControl(
          new window.maplibregl.NavigationControl({ visualizePitch: true }),
          "top-right"
        );

        // If user manually drags/zooms the map, yield control from auto camera modes
        ["dragstart", "wheel", "touchstart"].forEach((evt) => {
          map3d.on(evt, () => {
            if (camMode !== "idle") setCameraMode("idle");
          });
        });

        map3d.on("load", () => {
          mapLoaded = true;
          map3d.resize();
          const attribEl = map3d.getContainer().querySelector(".maplibregl-ctrl-attrib");
          if (attribEl) {
            attribEl.classList.remove("maplibregl-compact-show");
            attribEl.removeAttribute("open");
          }
          if (currentRoute) {
            renderRouteOnMap3d(currentRoute);
          }
          ensureAnimLoop();
        });

        map3d.on("webglcontextlost", () => {
          activateFallback();
        });
      } catch (err) {
        console.warn("3D MapLibre unavailable, using Canvas 2.5D fallback:", err);
        activateFallback();
      }
    }

    function openExplorer() {
      modal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      if (!currentRoute) {
        currentRoute = computeRoute3d(startSel.value, endSel.value);
        updateIntel(currentRoute);
      }
      window.requestAnimationFrame(() => {
        initMapLibre();
        if (map3d && mapLoaded) {
          map3d.resize();
          frameRoute3d(currentRoute);
        } else if (useFallback) {
          drawFallbackScene(animT);
        }
        ensureAnimLoop();
      });
    }

    function closeExplorer() {
      stopAnimLoop();
      setCameraMode("idle");
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", openExplorer);
    if (closeBtn) closeBtn.addEventListener("click", closeExplorer);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeExplorer();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeExplorer();
      }
    });

    if (goBtn) goBtn.addEventListener("click", selectAndRenderRoute);
    startSel.addEventListener("change", selectAndRenderRoute);
    endSel.addEventListener("change", selectAndRenderRoute);

    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        const tmp = startSel.value;
        startSel.value = endSel.value;
        endSel.value = tmp;
        selectAndRenderRoute();
      });
    }

    if (flyBtn) {
      flyBtn.addEventListener("click", () => {
        if (useFallback) {
          animT = 0;
          ensureAnimLoop();
          showToast("Previewing route path along Alpe d'Huez! 🎥");
          return;
        }
        if (camMode === "fly") {
          setCameraMode("idle");
          if (currentRoute) frameRoute3d(currentRoute);
        } else {
          animT = 0;
          setCameraMode("fly");
          ensureAnimLoop();
        }
      });
    }

    if (orbitBtn) {
      orbitBtn.addEventListener("click", () => {
        if (useFallback) {
          showToast("360° orbit requires WebGL hardware acceleration.");
          return;
        }
        setCameraMode(camMode === "orbit" ? "idle" : "orbit");
        ensureAnimLoop();
      });
    }

    if (pistesBtn) {
      pistesBtn.addEventListener("click", () => {
        pistesVisible = !pistesVisible;
        pistesBtn.classList.toggle("active", pistesVisible);
        pistesBtn.textContent = pistesVisible ? "🎿 Pistes: ON" : "🎿 Pistes: OFF";
        if (map3d && mapLoaded && map3d.getLayer("pistes-layer")) {
          map3d.setLayoutProperty("pistes-layer", "visibility", pistesVisible ? "visible" : "none");
        }
      });
    }

    if (reliefBtn) {
      reliefBtn.addEventListener("click", () => {
        reliefExag = reliefExag < 1.8 ? 2.1 : 1.45;
        reliefBtn.textContent = reliefExag > 1.8 ? "⛰️ 2.1× Drama" : "⛰️ 1.5× Relief";
        reliefBtn.classList.toggle("active", reliefExag > 1.8);
        if (map3d && mapLoaded) {
          map3d.setTerrain({ source: "terrainDem", exaggeration: reliefExag });
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        setCameraMode("idle");
        animT = 0;
        if (currentRoute) {
          if (map3d && mapLoaded) frameRoute3d(currentRoute);
          else if (useFallback) drawFallbackScene(0);
          updateElevDot(0);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initGate();
    initLanguageSwitcher();
    initCountdown();
    initNavigation();
    initGallery();
    initFoodTab();
    initDrinkTab();
    initGamesTab();
    initBattleshits();
    initWheresWolly();
    initTopTrumps();
    initTheClaw();
    initBaguetteBlitzkrieg();
    initMapControls();
    initRoute3dExplorer();
    initSkiingTab();
  });
})();
