(function () {
  "use strict";

  const canvas = document.getElementById("deckCanvas");
  const stage = document.getElementById("deckStage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const totalSlides = slides.length;

  const progressFill = document.getElementById("progressFill");
  const slideCounter = document.getElementById("slideCounter");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnGrid = document.getElementById("btnGrid");
  const btnNotes = document.getElementById("btnNotes");
  const btnFullscreen = document.getElementById("btnFullscreen");

  const notesDrawer = document.getElementById("notesDrawer");
  const notesTitle = document.getElementById("notesTitle");
  const notesBody = document.getElementById("notesBody");
  const btnCloseNotes = document.getElementById("btnCloseNotes");

  const overviewModal = document.getElementById("overviewModal");
  const overviewGrid = document.getElementById("overviewGrid");
  const btnCloseOverview = document.getElementById("btnCloseOverview");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const btnCloseLightbox = document.getElementById("btnCloseLightbox");

  let currentIndex = 0;

  function formatIndex(num) {
    return String(num).padStart(2, "0");
  }

  function scaleCanvas() {
    if (!canvas || !stage) return;
    const padX = 24;
    const padY = 64;
    const availW = Math.max(320, window.innerWidth - padX);
    const availH = Math.max(240, window.innerHeight - padY);
    const scale = Math.min(availW / 1280, availH / 720);
    canvas.style.transform = `scale(${scale.toFixed(4)})`;
  }

  function updateNotes() {
    const active = slides[currentIndex];
    if (!active) return;
    const title = active.dataset.title || `Slide ${formatIndex(currentIndex + 1)}`;
    const note = active.dataset.note || "Chưa có ghi chú thuyết trình cho slide này.";
    notesTitle.textContent = `Lời thoại — Slide ${formatIndex(currentIndex + 1)}: ${title}`;
    notesBody.textContent = note;
  }

  function updateOverviewHighlight() {
    const tiles = overviewGrid.querySelectorAll(".overview-tile");
    tiles.forEach((tile, idx) => {
      tile.classList.toggle("is-current", idx === currentIndex);
    });
  }

  function goToSlide(index, updateHash = true) {
    const clamped = Math.max(0, Math.min(totalSlides - 1, index));
    currentIndex = clamped;

    slides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === clamped);
      slide.setAttribute("aria-hidden", idx === clamped ? "false" : "true");
    });

    const pct = ((clamped + 1) / totalSlides) * 100;
    progressFill.style.width = `${pct.toFixed(2)}%`;
    slideCounter.textContent = `${formatIndex(clamped + 1)} / ${formatIndex(totalSlides)}`;

    btnPrev.disabled = clamped === 0;
    btnNext.disabled = clamped === totalSlides - 1;

    updateNotes();
    updateOverviewHighlight();

    if (updateHash) {
      history.replaceState(null, "", `#slide=${clamped + 1}`);
    }
  }

  function buildOverviewGrid() {
    overviewGrid.textContent = "";
    slides.forEach((slide, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "overview-tile";
      const numEl = document.createElement("div");
      numEl.className = "overview-tile-num";
      numEl.textContent = `SLIDE ${formatIndex(idx + 1)}`;
      const titleEl = document.createElement("div");
      titleEl.className = "overview-tile-name";
      titleEl.textContent = slide.dataset.title || `Slide ${idx + 1}`;
      btn.appendChild(numEl);
      btn.appendChild(titleEl);
      btn.addEventListener("click", () => {
        goToSlide(idx);
        closeOverview();
      });
      overviewGrid.appendChild(btn);
    });
  }

  function openNotes() {
    notesDrawer.classList.add("is-open");
    btnNotes.classList.add("is-active");
    btnNotes.setAttribute("aria-pressed", "true");
  }

  function closeNotes() {
    notesDrawer.classList.remove("is-open");
    btnNotes.classList.remove("is-active");
    btnNotes.setAttribute("aria-pressed", "false");
  }

  function toggleNotes() {
    if (notesDrawer.classList.contains("is-open")) {
      closeNotes();
    } else {
      openNotes();
    }
  }

  function openOverview() {
    overviewModal.classList.add("is-open");
    btnGrid.classList.add("is-active");
  }

  function closeOverview() {
    overviewModal.classList.remove("is-open");
    btnGrid.classList.remove("is-active");
  }

  function toggleOverview() {
    if (overviewModal.classList.contains("is-open")) {
      closeOverview();
    } else {
      openOverview();
    }
  }

  function fitLightboxImage() {
    if (!lightboxModal.classList.contains("is-open")) return;
    const natW = lightboxImg.naturalWidth;
    const natH = lightboxImg.naturalHeight;
    if (!natW || !natH) return;
    const maxW = Math.max(320, window.innerWidth * 0.96);
    const maxH = Math.max(240, window.innerHeight - 62);
    const ratio = Math.min(maxW / natW, maxH / natH);
    lightboxImg.style.width = `${Math.round(natW * ratio)}px`;
    lightboxImg.style.height = `${Math.round(natH * ratio)}px`;
  }

  function openLightbox(src, caption) {
    if (!src) return;
    lightboxImg.style.width = "";
    lightboxImg.style.height = "";
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Xem ảnh phóng to";
    lightboxCaption.textContent = caption || "";
    lightboxModal.classList.add("is-open");
    if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
      fitLightboxImage();
    }
  }

  function closeLightbox() {
    lightboxModal.classList.remove("is-open");
    lightboxImg.src = "";
    lightboxImg.style.width = "";
    lightboxImg.style.height = "";
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function bindZoomables() {
    const zoomTargets = document.querySelectorAll("[data-zoom-src], .visual-frame, .phone-card, .browser-card, .portal-stage-frame");
    zoomTargets.forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const explicitSrc = el.getAttribute("data-zoom-src");
        const img = el.querySelector("img");
        const src = explicitSrc || (img ? img.getAttribute("src") : "");
        const caption = el.getAttribute("data-zoom-caption") || (img ? img.getAttribute("alt") : "");
        openLightbox(src, caption);
      });
    });
  }

  function bindPortalShowcase() {
    const tabs = Array.from(document.querySelectorAll(".portal-tab-btn"));
    const stageFrame = document.getElementById("portalStageFrame");
    const stageImg = document.getElementById("portalStageImg");
    const stageCaption = document.getElementById("portalStageCaption");
    if (!tabs.length || !stageFrame || !stageImg || !stageCaption) return;

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("is-active"));
        btn.classList.add("is-active");
        const src = btn.getAttribute("data-portal-src") || "";
        const cap = btn.getAttribute("data-portal-caption") || "";
        stageImg.src = src;
        stageImg.alt = cap;
        stageCaption.textContent = cap;
        stageFrame.setAttribute("data-zoom-caption", cap);
      });
    });
  }

  function parseInitialHash() {
    const match = window.location.hash.match(/slide=(\d+)/i);
    if (match) {
      const target = parseInt(match[1], 10) - 1;
      if (!Number.isNaN(target)) {
        return Math.max(0, Math.min(totalSlides - 1, target));
      }
    }
    return 0;
  }

  btnPrev.addEventListener("click", () => goToSlide(currentIndex - 1));
  btnNext.addEventListener("click", () => goToSlide(currentIndex + 1));
  btnGrid.addEventListener("click", toggleOverview);
  btnNotes.addEventListener("click", toggleNotes);
  btnFullscreen.addEventListener("click", toggleFullscreen);

  btnCloseNotes.addEventListener("click", closeNotes);
  btnCloseOverview.addEventListener("click", closeOverview);
  btnCloseLightbox.addEventListener("click", closeLightbox);

  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    if (e.key === "Escape") {
      if (lightboxModal.classList.contains("is-open")) {
        closeLightbox();
      } else if (overviewModal.classList.contains("is-open")) {
        closeOverview();
      } else if (notesDrawer.classList.contains("is-open")) {
        closeNotes();
      }
      return;
    }

    if (lightboxModal.classList.contains("is-open") || overviewModal.classList.contains("is-open")) {
      return;
    }

    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
        e.preventDefault();
        goToSlide(currentIndex + 1);
        break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault();
        goToSlide(currentIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        goToSlide(0);
        break;
      case "End":
        e.preventDefault();
        goToSlide(totalSlides - 1);
        break;
      case "s":
      case "S":
        toggleNotes();
        break;
      case "g":
      case "G":
        toggleOverview();
        break;
      case "f":
      case "F":
        toggleFullscreen();
        break;
      default:
        break;
    }
  });

  lightboxImg.addEventListener("load", fitLightboxImage);

  window.addEventListener("resize", () => {
    scaleCanvas();
    fitLightboxImage();
  });
  window.addEventListener("hashchange", () => {
    goToSlide(parseInitialHash(), false);
  });

  buildOverviewGrid();
  bindPortalShowcase();
  bindZoomables();
  scaleCanvas();
  goToSlide(parseInitialHash(), false);
})();
