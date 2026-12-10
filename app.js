(function () {
  "use strict";

  const config = window.CARD_CONFIG || {};

  const els = {
    stage: document.getElementById("stage"),
    envelopeScene: document.getElementById("envelopeScene"),
    envelope: document.getElementById("envelope"),
    envelopeTitle: document.getElementById("envelopeTitle"),
    openBtn: document.getElementById("openBtn"),
    openBtnText: document.getElementById("openBtnText"),
    waxSealMonogram: document.getElementById("waxSealMonogram"),
    waxSealBotanical: document.getElementById("waxSealBotanical"),
    previewTitle: document.getElementById("previewTitle"),
    previewSubtitle: document.getElementById("previewSubtitle"),

    letterCard: document.getElementById("letterCard"),
    letterTitle: document.getElementById("letterTitle"),
    letterSubtitle: document.getElementById("letterSubtitle"),
    photoFigure: document.getElementById("photoFigure"),
    couplePhoto: document.getElementById("couplePhoto"),
    photoCaption: document.getElementById("photoCaption"),
    detailRecipient: document.getElementById("detailRecipient"),
    detailDate: document.getElementById("detailDate"),
    detailTime: document.getElementById("detailTime"),
    dedicationText: document.getElementById("dedicationText"),
    closingLine: document.getElementById("closingLine"),
    senderName: document.getElementById("senderName"),

    bgMusic: document.getElementById("bgMusic"),
    audioToggle: document.getElementById("audioToggle"),
    audioLabel: document.getElementById("audioLabel")
  };

  let isOpened = false;
  let isMusicPlaying = false;
  let fadeRafId = null;

  function applyConfiguration() {
    setText(els.envelopeTitle, config.envelopeTitle);
    setText(els.openBtnText, config.openButtonText);
    setText(els.previewTitle, config.letterTitle);
    setText(els.previewSubtitle, config.letterSubtitle);

    setText(els.letterTitle, config.letterTitle);
    setText(els.letterSubtitle, config.letterSubtitle);
    setText(els.detailRecipient, config.recipient);
    setText(els.detailDate, config.date);
    setText(els.detailTime, config.time);
    setText(els.dedicationText, config.dedication);
    setText(els.closingLine, config.closing);
    setText(els.senderName, config.sender);

    const monogram = (config.waxSealMonogram || "").trim();
    if (monogram) {
      els.waxSealMonogram.textContent = monogram;
      els.waxSealBotanical.style.display = "none";
    } else {
      els.waxSealMonogram.textContent = "";
      els.waxSealBotanical.style.display = "";
    }

    if (config.photo && config.photo.src) {
      els.couplePhoto.src = config.photo.src;
      els.couplePhoto.alt = config.photo.alt || "Fotografía nuestra";
      els.couplePhoto.addEventListener("error", () => {
        els.photoFigure.hidden = true;
      });

      const caption = (config.photo.caption || "").trim();
      if (caption) {
        els.photoCaption.textContent = caption;
        els.photoCaption.hidden = false;
      }
    } else {
      els.photoFigure.hidden = true;
    }

    if (config.music && config.music.src) {
      els.bgMusic.src = config.music.src;
    }
  }

  function setText(node, value) {
    if (node && typeof value === "string" && value.length > 0) {
      node.textContent = value;
    }
  }

  function getTargetVolume() {
    const raw = config.music && typeof config.music.volume === "number" ? config.music.volume : 0.45;
    return Math.min(1, Math.max(0.05, raw));
  }

  function startMusicFromGesture() {
    if (!els.bgMusic || !els.bgMusic.getAttribute("src")) return;

    const targetVol = getTargetVolume();
    try {
      els.bgMusic.volume = 0.02;
    } catch (_) {
      // En iOS Safari audio.volume puede ser de solo lectura
    }

    const playPromise = els.bgMusic.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          isMusicPlaying = true;
          updateAudioControl(true);
          fadeVolumeTo(targetVol, 1600);
        })
        .catch(() => {
          isMusicPlaying = false;
          updateAudioControl(false);
        });
    } else {
      isMusicPlaying = true;
      updateAudioControl(true);
      fadeVolumeTo(targetVol, 1600);
    }
  }

  function fadeVolumeTo(target, durationMs) {
    if (fadeRafId) cancelAnimationFrame(fadeRafId);

    const startTime = performance.now();
    let startVol = 0.02;
    try {
      startVol = els.bgMusic.volume;
    } catch (_) {
      return;
    }

    function step(now) {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2);
      try {
        els.bgMusic.volume = startVol + (target - startVol) * eased;
      } catch (_) {
        return;
      }
      if (progress < 1) {
        fadeRafId = requestAnimationFrame(step);
      }
    }

    fadeRafId = requestAnimationFrame(step);
  }

  function updateAudioControl(playing) {
    els.audioToggle.hidden = false;
    els.audioToggle.setAttribute("aria-pressed", String(playing));
    els.audioToggle.setAttribute("aria-label", playing ? "Silenciar música" : "Reproducir música");
    els.audioLabel.textContent = playing ? "Música" : "Silencio";
  }

  function toggleMusic() {
    if (!els.bgMusic) return;

    if (isMusicPlaying && !els.bgMusic.paused) {
      els.bgMusic.pause();
      isMusicPlaying = false;
      updateAudioControl(false);
    } else {
      const targetVol = getTargetVolume();
      try {
        els.bgMusic.volume = targetVol;
      } catch (_) {}
      const p = els.bgMusic.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          isMusicPlaying = true;
          updateAudioControl(true);
        }).catch(() => {
          isMusicPlaying = false;
          updateAudioControl(false);
        });
      } else {
        isMusicPlaying = true;
        updateAudioControl(true);
      }
    }
  }

  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;

    // La música inicia únicamente tras la interacción directa de la usuaria
    startMusicFromGesture();

    els.openBtn.classList.add("is-hidden");
    els.openBtn.disabled = true;
    els.envelope.classList.add("is-opening");

    // Cuando la solapa supera 90°, pasa detrás de la carta emergente
    window.setTimeout(() => {
      els.envelope.classList.add("is-flap-behind");
    }, 320);

    // La carta sale progresivamente del interior del sobre
    window.setTimeout(() => {
      els.envelope.classList.add("is-letter-rising");
    }, 430);

    // El sobre se desvanece suavemente mientras la carta toma el centro
    window.setTimeout(() => {
      els.envelopeScene.classList.add("is-fading-out");
    }, 1350);

    window.setTimeout(() => {
      els.envelopeScene.hidden = true;
      els.stage.classList.add("is-opened");
      els.letterCard.setAttribute("aria-hidden", "false");
      // Forzar reflow para disparar la transición de entrada con suavidad
      void els.letterCard.offsetWidth;
      els.letterCard.classList.add("is-visible");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1820);
  }

  applyConfiguration();

  els.openBtn.addEventListener("click", openEnvelope);
  els.envelope.addEventListener("click", openEnvelope);
  els.audioToggle.addEventListener("click", toggleMusic);
})();
