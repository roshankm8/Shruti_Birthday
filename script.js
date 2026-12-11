/* =====================================================================
   EDITABLE BIRTHDAY CONFIGURATION — CUSTOMIZE EVERYTHING RIGHT HERE
   ===================================================================== */
const CONFIG = {
  // Her name (used in the hero reveal and signature)
  name: "Shruti",

  // Page 1 — Hero Intro
  heroEyebrow: "A Little Birthday Magic For You",
  tapPrompt: "Tap the arrow",
  heroTitle: "Happy Birthday, Shruti!",
  heroSubtitle: "Every beat of my heart celebrates the day you came into this world.",

  // Background Music (automatically falls back to Web Audio "Happy Birthday" if missing)
  audio: {
    src: "assets/happy-birthday-shruti.mp3",
    volume: 0.65,
  },

  // Page 1 — Glassmorphic Heart Quotes (5–6 hearts; tapping opens full frosted note)
  quotesSection: {
    heading: "Six Reasons You Mean Everything",
    subheading: "Tap any glass heart to read the full note inside.",
  },
  heartQuotes: [
    {
      title: "Your Smile",
      shortText: "One smile from you turns my hardest days into my favorite memories.",
      fullText:
        "One smile from you turns my hardest days into my favorite memories. You carry a warmth that softens every room you walk into, and I fall for it all over again every single day.",
    },
    {
      title: "My Safe Place",
      shortText: "With you, even ordinary quiet moments feel like coming home.",
      fullText:
        "With you, even the most ordinary quiet moments feel like coming home. No matter how far apart we are or how busy life gets, my heart always rests easiest when I am talking to you.",
    },
    {
      title: "Your Kind Heart",
      shortText: "The way you care so deeply makes the world gentler for everyone.",
      fullText:
        "The way you care so deeply for the people you love makes the world a gentler place. Seeing your grace, patience, and laughter up close is the greatest privilege of my life.",
    },
    {
      title: "Our Forever",
      shortText: "Calling you my fiancée is still the sweetest truth I know.",
      fullText:
        "Calling you my fiancée is still the sweetest truth I know. I cannot wait for all the birthdays ahead of us—waking up beside you, traveling together, and building our dream life hand in hand.",
    },
    {
      title: "Every Little Detail",
      shortText: "From your laugh to the way your eyes light up—I adore all of you.",
      fullText:
        "From your infectious laugh to the way your eyes light up when you talk about the things you love—I adore every little detail that makes you, uniquely you.",
    },
    {
      title: "My Birthday Wish",
      shortText: "May this year bring you endless joy, peace, and every dream you hold.",
      fullText:
        "My birthday wish for you, Shruti, is that this year wraps you in endless joy, calm mornings, big dreams coming true, and the constant reminder of just how deeply you are loved.",
    },
  ],

  // Page 1 — Swipeable Photo Gallery (replace files in assets/photo1.jpg ... photo5.jpg)
  gallerySection: {
    heading: "Moments I Treasure",
    subheading: "Swipe or click through some of my favorite memories of you.",
  },
  photos: [
    {
      src: "assets/photo1.jpg",
      caption: "My favorite smile in the entire world ✨",
    },
    {
      src: "assets/photo2.jpg",
      caption: "Every moment beside you feels like magic.",
    },
    {
      src: "assets/photo3.jpg",
      caption: "The glow you bring into my life every single day.",
    },
    {
      src: "assets/photo4.jpg",
      caption: "Already counting down to a lifetime of memories with you.",
    },
    {
      src: "assets/photo5.jpg",
      caption: "Happy Birthday to my forever love, Shruti ♥",
    },
  ],

  // Transition Button to Page 2
  nextSurpriseLead: "There is something special waiting just on the other side...",
  nextButtonText: "Open Your Next Surprise",
  backButtonText: "Back",

  // Page 2 — Dedicated Video Section
  video: {
    src: "assets/video.mp4",
    poster: "assets/video-poster.jpg",
    heading: "A Little Video For You",
    subheading: "Press play whenever you are ready—I made this thinking of you.",
  },

  // Page 2 — Romantic Closing Quotes (highlight: true renders in larger gold script)
  closingQuotes: [
    { text: "I miss you every day", highlight: true },
    { text: "I love you a lot", highlight: true },
    {
      text: "Even miles or minutes apart can never dim how close you are to my heart.",
      highlight: false,
    },
    {
      text: "Thank you for being my best friend, my favorite person, and my forever.",
      highlight: false,
    },
  ],

  // Highlighted Heartbeat Teaser Card at the Bottom of Page 2
  teaserText: "And more surprises are waiting for you...",

  // Subtle Footer Signature
  footerSignature: "Made with all my love, forever yours ♥",
};

/* =====================================================================
   FALLBACK PLACEHOLDER SVG GENERATOR FOR MISSING GALLERY PHOTOS
   ===================================================================== */
function createPhotoPlaceholder(index, label) {
  const palettes = [
    ["#3b102d", "#8d2455", "#f5d08a"],
    ["#2a0d26", "#7a1f4b", "#f59bb5"],
    ["#33102b", "#9b2a58", "#ffd6e0"],
    ["#270c22", "#6c1d45", "#f6cd82"],
    ["#3f1231", "#a32d60", "#ffe0e9"],
  ];
  const [c1, c2, accent] = palettes[index % palettes.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg)" />
      <circle cx="400" cy="250" r="140" fill="${accent}" opacity="0.12" />
      <path d="M400 310 C388 298 334 260 334 222 C334 196 355 180 376 186 C388 189 396 198 400 208 C404 198 412 189 424 186 C445 180 466 196 466 222 C466 260 412 298 400 310 Z" fill="${accent}" opacity="0.72" />
      <text x="400" y="382" text-anchor="middle" fill="#fff5f8" font-family="Georgia, serif" font-size="28" font-style="italic">Photo ${index + 1} Preview</text>
      <text x="400" y="422" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="18" opacity="0.9">Drop your image at ${label}</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* =====================================================================
   SMART AUDIO MANAGER (MP3 + WEB AUDIO API "HAPPY BIRTHDAY" FALLBACK)
   ===================================================================== */
const AudioManager = (() => {
  const audioEl = document.getElementById("bg-audio");
  const toggleBtn = document.getElementById("music-toggle-btn");

  let audioCtx = null;
  let masterGain = null;
  let hasStarted = false;
  let isMuted = false;
  let isPausedForVideo = false;
  let useSynthFallback = false;
  let mp3Failed = false;
  let synthLoopTimer = null;
  let synthNoteTimers = [];

  // Gentle Music-Box "Happy Birthday to You" in F Major (frequency Hz, beats)
  const TEMPO_BEAT_MS = 460;
  const MELODY = [
    // Happy birthday to you
    [523.25, 0.72], [523.25, 0.28], [587.33, 1.0], [523.25, 1.0], [698.46, 1.0], [659.25, 2.0],
    // Happy birthday to you
    [523.25, 0.72], [523.25, 0.28], [587.33, 1.0], [523.25, 1.0], [783.99, 1.0], [698.46, 2.0],
    // Happy birthday dear Shruti
    [523.25, 0.72], [523.25, 0.28], [1046.5, 1.0], [880.0, 1.0], [698.46, 1.0], [659.25, 1.0], [587.33, 2.0],
    // Happy birthday to you
    [932.33, 0.72], [932.33, 0.28], [880.0, 1.0], [698.46, 1.0], [783.99, 1.0], [698.46, 2.6],
  ];

  // Pre-configure audio source so missing-file errors are caught early
  audioEl.src = CONFIG.audio.src;
  audioEl.volume = CONFIG.audio.volume;
  audioEl.addEventListener("error", () => {
    mp3Failed = true;
    if (hasStarted && !useSynthFallback) {
      activateSynthFallback();
    }
  });

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.28;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playMusicBoxNote(freq, durationSec) {
    if (!audioCtx || !masterGain || isMuted || isPausedForVideo) return;

    const now = audioCtx.currentTime;
    const oscMain = audioCtx.createOscillator();
    const oscHarm = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();

    oscMain.type = "sine";
    oscMain.frequency.setValueAtTime(freq, now);

    // Subtle soft octave shimmer for dreamy music-box warmth
    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = audioCtx.createGain();
    harmGain.gain.value = 0.14;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.55, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(durationSec * 1.15, 0.45));

    oscMain.connect(noteGain);
    oscHarm.connect(harmGain);
    harmGain.connect(noteGain);
    noteGain.connect(masterGain);

    oscMain.start(now);
    oscHarm.start(now);

    const stopAt = now + Math.max(durationSec * 1.25, 0.5);
    oscMain.stop(stopAt);
    oscHarm.stop(stopAt);
  }

  function clearSynthTimers() {
    clearTimeout(synthLoopTimer);
    synthNoteTimers.forEach((id) => clearTimeout(id));
    synthNoteTimers = [];
  }

  function scheduleSynthMelody() {
    clearSynthTimers();
    if (!useSynthFallback || isMuted || isPausedForVideo) return;

    let elapsedMs = 120;
    MELODY.forEach(([freq, beats]) => {
      const durMs = beats * TEMPO_BEAT_MS;
      const timerId = setTimeout(() => {
        playMusicBoxNote(freq, durMs / 1000);
      }, elapsedMs);
      synthNoteTimers.push(timerId);
      elapsedMs += durMs;
    });

    // Gentle pause before looping the melody
    synthLoopTimer = setTimeout(() => {
      scheduleSynthMelody();
    }, elapsedMs + 1400);
  }

  function activateSynthFallback() {
    useSynthFallback = true;
    ensureAudioContext();
    if (!isMuted && !isPausedForVideo) {
      scheduleSynthMelody();
    }
    updateButtonUI();
  }

  function updateButtonUI() {
    toggleBtn.classList.toggle("is-muted", isMuted);
    toggleBtn.classList.toggle("is-paused", isPausedForVideo && !isMuted);
    toggleBtn.setAttribute("aria-pressed", String(isMuted));
    toggleBtn.setAttribute(
      "aria-label",
      isMuted ? "Unmute background music" : "Mute background music"
    );
  }

  // Must be called directly inside the click/tap event handler for mobile autoplay compatibility
  function startFromUserGesture() {
    if (hasStarted) return;
    hasStarted = true;
    toggleBtn.classList.remove("is-hidden");

    // Unlock Web Audio synchronously within the gesture in case fallback is needed
    ensureAudioContext();

    if (mp3Failed) {
      activateSynthFallback();
      return;
    }

    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        activateSynthFallback();
      });
    }
    updateButtonUI();
  }

  function toggleMute() {
    isMuted = !isMuted;

    if (useSynthFallback) {
      ensureAudioContext();
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.28, audioCtx.currentTime, 0.04);
      }
      if (isMuted) {
        clearSynthTimers();
      } else if (!isPausedForVideo) {
        scheduleSynthMelody();
      }
    } else {
      audioEl.muted = isMuted;
      if (!isMuted && !isPausedForVideo && audioEl.paused) {
        audioEl.play().catch(() => activateSynthFallback());
      }
    }

    updateButtonUI();
  }

  function pauseForVideo() {
    if (!hasStarted) return;
    isPausedForVideo = true;

    if (useSynthFallback) {
      clearSynthTimers();
    } else if (!audioEl.paused) {
      audioEl.pause();
    }
    updateButtonUI();
  }

  function resumeAfterVideo() {
    if (!hasStarted || !isPausedForVideo) return;
    isPausedForVideo = false;

    if (isMuted) {
      updateButtonUI();
      return;
    }

    if (useSynthFallback) {
      ensureAudioContext();
      scheduleSynthMelody();
    } else {
      audioEl.play().catch(() => {});
    }
    updateButtonUI();
  }

  toggleBtn.addEventListener("click", toggleMute);

  return {
    startFromUserGesture,
    pauseForVideo,
    resumeAfterVideo,
  };
})();

/* =====================================================================
   AMBIENT FLOATING PARTICLES BACKGROUND (LIGHTWEIGHT 60FPS CANVAS)
   ===================================================================== */
function initAmbientParticles() {
  const canvas = document.getElementById("bg-particles");
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = width < 640 ? 24 : 42;
    particles = Array.from({ length: targetCount }, () => createParticle(true));
  }

  function createParticle(randomY) {
    const colors = [
      "rgba(245, 155, 181, ",
      "rgba(245, 208, 138, ",
      "rgba(255, 224, 234, ",
    ];
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 20,
      radius: Math.random() * 2.4 + 1.1,
      speedY: Math.random() * 0.35 + 0.14,
      driftX: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.45 + 0.15,
      phase: Math.random() * Math.PI * 2,
      colorPrefix: colors[Math.floor(Math.random() * colors.length)],
    };
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.speedY;
      p.phase += 0.014;
      p.x += Math.sin(p.phase) * 0.22 + p.driftX;

      if (p.y < -18) {
        particles[i] = createParticle(false);
        continue;
      }

      const twinkle = p.alpha * (0.7 + 0.3 * Math.sin(p.phase * 1.5));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.colorPrefix}${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(draw);
    }
  });
}

/* =====================================================================
   CONFETTI & SPARKLES CELEBRATION BURST
   ===================================================================== */
function launchCelebrationBurst(originX, originY) {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#ff9bb8", "#ffd6e3", "#f6d08a", "#e85384", "#fff5db", "#f4a5c0"];
  const count = width < 640 ? 75 : 115;

  const pieces = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const velocity = 3.2 + Math.random() * 8.5;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - 3.2,
      size: 4 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.38 ? "petal" : "sparkle",
      alpha: 1,
      decay: 0.0085 + Math.random() * 0.007,
    };
  });

  function step() {
    ctx.clearRect(0, 0, width, height);
    let alive = 0;

    for (let i = 0; i < pieces.length; i++) {
      const p = pieces[i];
      if (p.alpha <= 0) continue;

      alive++;
      p.vx *= 0.985;
      p.vy += 0.14;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.alpha -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "sparkle") {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.3, -p.size * 0.3);
        ctx.lineTo(p.size, 0);
        ctx.lineTo(p.size * 0.3, p.size * 0.3);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.3, p.size * 0.3);
        ctx.lineTo(-p.size, 0);
        ctx.lineTo(-p.size * 0.3, -p.size * 0.3);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    if (alive > 0) {
      requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  }

  requestAnimationFrame(step);
}

/* =====================================================================
   POPULATE PAGE CONTENT FROM CONFIG
   ===================================================================== */
function hydrateContent() {
  document.title = `Happy Birthday, ${CONFIG.name} ✨`;
  document.getElementById("hero-eyebrow").textContent = CONFIG.heroEyebrow;
  document.getElementById("tap-prompt-text").textContent = CONFIG.tapPrompt;
  document.getElementById("hero-title").textContent = CONFIG.heroTitle;
  document.getElementById("hero-subtitle").textContent = CONFIG.heroSubtitle;

  document.getElementById("quotes-heading").textContent = CONFIG.quotesSection.heading;
  document.getElementById("quotes-subheading").textContent = CONFIG.quotesSection.subheading;

  document.getElementById("gallery-heading").textContent = CONFIG.gallerySection.heading;
  document.getElementById("gallery-subheading").textContent = CONFIG.gallerySection.subheading;

  document.getElementById("next-surprise-lead").textContent = CONFIG.nextSurpriseLead;
  document.getElementById("next-btn-label").textContent = CONFIG.nextButtonText;
  document.getElementById("back-btn-label").textContent = CONFIG.backButtonText;

  document.getElementById("video-heading").textContent = CONFIG.video.heading;
  document.getElementById("video-subheading").textContent = CONFIG.video.subheading;
  document.getElementById("teaser-text").textContent = CONFIG.teaserText;
  document.getElementById("footer-signature").textContent = CONFIG.footerSignature;
}

/* =====================================================================
   INTERACTIVE ARROW-TO-HEART HERO EXPERIENCE
   ===================================================================== */
function initHeroIntro() {
  const heroStage = document.getElementById("hero-stage");
  const cupidArrow = document.getElementById("cupid-arrow");
  const tapPromptBtn = document.getElementById("tap-prompt-btn");
  const heroReveal = document.getElementById("hero-reveal");
  const page1Content = document.getElementById("page1-content");

  let triggered = false;
  let userHasScrolled = false;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 40) userHasScrolled = true;
    },
    { passive: true }
  );

  function triggerArrowSurprise() {
    if (triggered) return;
    triggered = true;

    // 1. Start background music immediately inside the user tap/click gesture
    AudioManager.startFromUserGesture();

    // 2. Launch arrow flight animation & hide pulsing prompt
    heroStage.classList.add("is-pierced");
    tapPromptBtn.classList.add("is-gone");

    // 3. Fire confetti & reveal "Happy Birthday, Shruti!" right as arrow pierces heart
    setTimeout(() => {
      const rect = heroStage.getBoundingClientRect();
      const burstX = rect.left + rect.width * 0.51;
      const burstY = rect.top + rect.height * 0.42;
      launchCelebrationBurst(burstX, burstY);

      heroReveal.classList.add("is-visible");
      page1Content.classList.remove("is-locked");
      initScrollRevealObserver();
    }, 440);

    // 4. Gently glide into the rest of Page 1 after she enjoys the reveal
    setTimeout(() => {
      if (!userHasScrolled && document.getElementById("page-1").classList.contains("page-active")) {
        const quotesSection = document.getElementById("quotes-section");
        if (quotesSection) {
          quotesSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }, 3200);
  }

  cupidArrow.addEventListener("click", triggerArrowSurprise);
  tapPromptBtn.addEventListener("click", triggerArrowSurprise);

  cupidArrow.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerArrowSurprise();
    }
  });
}

/* =====================================================================
   GLASSMORPHIC HEART QUOTES & FROSTED MODAL
   ===================================================================== */
function initHeartQuotes() {
  const grid = document.getElementById("hearts-grid");
  const modal = document.getElementById("quote-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalPrevBtn = document.getElementById("modal-prev-btn");
  const modalNextBtn = document.getElementById("modal-next-btn");
  const modalIndex = document.getElementById("modal-index");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  let activeQuoteIndex = 0;

  // Build each transparent frosted-glass heart
  CONFIG.heartQuotes.forEach((quote, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "glass-heart-card reveal-on-scroll";
    btn.style.setProperty("--float-delay", `${(idx % 3) * 0.65}s`);
    btn.style.setProperty("--float-duration", `${4.8 + (idx % 3) * 0.7}s`);
    btn.setAttribute("aria-label", `Read note: ${quote.title}`);

    btn.innerHTML = `
      <span class="heart-glass-fill" aria-hidden="true"></span>
      <svg class="heart-border-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="rimGrad-${idx}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(255, 240, 245, 0.72)" />
            <stop offset="50%" stop-color="rgba(245, 155, 181, 0.35)" />
            <stop offset="100%" stop-color="rgba(245, 208, 138, 0.65)" />
          </linearGradient>
        </defs>
        <path
          d="M 50 94 C 42 87, 4 62, 4 34 C 4 14, 18 4, 34 8 C 42 10, 47 16, 50 23 C 53 16, 58 10, 66 8 C 82 4, 96 14, 96 34 C 96 62, 58 87, 50 94 Z"
          fill="none"
          stroke="url(#rimGrad-${idx})"
          stroke-width="1.35"
        />
      </svg>
      <span class="heart-text-wrap">
        <span class="heart-quote-title">${quote.title}</span>
        <span class="heart-quote-snippet">${quote.shortText}</span>
        <span class="heart-tap-hint">Tap to open</span>
      </span>
    `;

    btn.addEventListener("click", () => openModal(idx));
    grid.appendChild(btn);
  });

  function renderModalContent() {
    const item = CONFIG.heartQuotes[activeQuoteIndex];
    modalIndex.textContent = `Note ${activeQuoteIndex + 1} of ${CONFIG.heartQuotes.length}`;
    modalTitle.textContent = item.title;
    modalBody.textContent = item.fullText;
  }

  function openModal(index) {
    activeQuoteIndex = index;
    renderModalContent();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalBackdrop.addEventListener("click", closeModal);
  modalCloseBtn.addEventListener("click", closeModal);

  modalPrevBtn.addEventListener("click", () => {
    activeQuoteIndex =
      (activeQuoteIndex - 1 + CONFIG.heartQuotes.length) % CONFIG.heartQuotes.length;
    renderModalContent();
  });

  modalNextBtn.addEventListener("click", () => {
    activeQuoteIndex = (activeQuoteIndex + 1) % CONFIG.heartQuotes.length;
    renderModalContent();
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowLeft") modalPrevBtn.click();
    if (event.key === "ArrowRight") modalNextBtn.click();
  });
}

/* =====================================================================
   SWIPEABLE PHOTO GALLERY CAROUSEL (TOUCH + BUTTONS + DOTS + KEYBOARD)
   ===================================================================== */
function initPhotoGallery() {
  const track = document.getElementById("carousel-track");
  const viewport = document.getElementById("carousel-viewport");
  const dotsWrap = document.getElementById("carousel-dots");
  const counterEl = document.getElementById("carousel-counter");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  let currentIndex = 0;
  const total = CONFIG.photos.length;

  // Build slides and pagination dots
  CONFIG.photos.forEach((photo, idx) => {
    const slide = document.createElement("div");
    slide.className = "photo-slide";

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || `${CONFIG.name} photo ${idx + 1}`;
    img.loading = idx === 0 ? "eager" : "lazy";
    img.addEventListener("error", () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = "true";
        img.src = createPhotoPlaceholder(idx, photo.src);
      }
    });

    frame.appendChild(img);
    slide.appendChild(frame);

    if (photo.caption) {
      const cap = document.createElement("p");
      cap.className = "photo-caption";
      cap.textContent = photo.caption;
      slide.appendChild(cap);
    }

    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to photo ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.querySelectorAll(".carousel-dot"));

  function goToSlide(index) {
    currentIndex = (index + total) % total;
    track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

    dots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    counterEl.textContent = `${currentIndex + 1} / ${total}`;
  }

  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  // Keyboard navigation when Page 1 is visible and modal is closed
  document.addEventListener("keydown", (event) => {
    const page1Active = document.getElementById("page-1").classList.contains("page-active");
    const modalOpen = document.getElementById("quote-modal").classList.contains("is-open");
    if (!page1Active || modalOpen) return;

    if (event.key === "ArrowLeft") goToSlide(currentIndex - 1);
    if (event.key === "ArrowRight") goToSlide(currentIndex + 1);
  });

  // Smooth Touch Swipe Support (preserves vertical page scrolling cleanly)
  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let isHorizontalSwipe = null;

  viewport.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      deltaX = 0;
      isHorizontalSwipe = null;
      track.classList.add("is-dragging");
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchmove",
    (event) => {
      if (event.touches.length !== 1) return;
      const moveX = event.touches[0].clientX - startX;
      const moveY = event.touches[0].clientY - startY;

      if (isHorizontalSwipe === null && (Math.abs(moveX) > 8 || Math.abs(moveY) > 8)) {
        isHorizontalSwipe = Math.abs(moveX) > Math.abs(moveY);
      }

      if (!isHorizontalSwipe) return;

      deltaX = moveX;
      const slideWidth = viewport.clientWidth || 1;
      const percentOffset = (deltaX / slideWidth) * 100;
      track.style.transform = `translate3d(${-currentIndex * 100 + percentOffset}%, 0, 0)`;
    },
    { passive: true }
  );

  viewport.addEventListener("touchend", () => {
    track.classList.remove("is-dragging");
    if (!isHorizontalSwipe) {
      goToSlide(currentIndex);
      return;
    }

    const threshold = Math.min(viewport.clientWidth * 0.18, 70);
    if (deltaX < -threshold) {
      goToSlide(currentIndex + 1);
    } else if (deltaX > threshold) {
      goToSlide(currentIndex - 1);
    } else {
      goToSlide(currentIndex);
    }
  });

  goToSlide(0);
}

/* =====================================================================
   PAGE 2: DEDICATED VIDEO PLAYER & ROMANTIC FINALE
   ===================================================================== */
function initPageTwo() {
  const videoEl = document.getElementById("birthday-video");
  const videoFallback = document.getElementById("video-fallback");
  const finaleQuotesWrap = document.getElementById("finale-quotes");

  // Configure video source and optional poster
  videoEl.src = CONFIG.video.src;
  if (CONFIG.video.poster) {
    videoEl.poster = CONFIG.video.poster;
  }

  videoEl.addEventListener("error", () => {
    videoFallback.classList.remove("is-hidden");
  });

  videoEl.addEventListener("loadedmetadata", () => {
    videoFallback.classList.add("is-hidden");
  });

  // Smart Audio Handling: pause background music when video plays, resume when paused/ended
  videoEl.addEventListener("play", () => {
    AudioManager.pauseForVideo();
  });

  videoEl.addEventListener("pause", () => {
    AudioManager.resumeAfterVideo();
  });

  videoEl.addEventListener("ended", () => {
    AudioManager.resumeAfterVideo();
  });

  // Render romantic closing messages
  CONFIG.closingQuotes.forEach((item, idx) => {
    const p = document.createElement("p");
    p.className = `finale-quote-line${item.highlight ? " is-highlight" : ""}`;
    p.style.transitionDelay = `${idx * 180}ms`;
    p.textContent = item.text;
    finaleQuotesWrap.appendChild(p);
  });
}

/* =====================================================================
   SMOOTH FULL-SCREEN VIEW SWITCH (PAGE 1 <-> PAGE 2)
   ===================================================================== */
function initPageNavigation() {
  const page1 = document.getElementById("page-1");
  const page2 = document.getElementById("page-2");
  const goToPage2Btn = document.getElementById("go-to-page2-btn");
  const backBtn = document.getElementById("back-btn");
  const videoEl = document.getElementById("birthday-video");

  function switchView(fromEl, toEl, showBackButton) {
    fromEl.classList.add("page-leaving");

    setTimeout(() => {
      fromEl.classList.remove("page-active", "page-leaving");
      fromEl.setAttribute("aria-hidden", "true");

      toEl.classList.add("page-active");
      toEl.setAttribute("aria-hidden", "false");
      backBtn.classList.toggle("is-hidden", !showBackButton);

      window.scrollTo({ top: 0, behavior: "instant" });

      if (showBackButton) {
        triggerPage2QuoteFadeIn();
      }
    }, 340);
  }

  function triggerPage2QuoteFadeIn() {
    const lines = document.querySelectorAll(".finale-quote-line");
    if (!("IntersectionObserver" in window)) {
      lines.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    lines.forEach((line) => observer.observe(line));
  }

  goToPage2Btn.addEventListener("click", () => {
    switchView(page1, page2, true);
  });

  backBtn.addEventListener("click", () => {
    if (!videoEl.paused) {
      videoEl.pause();
    }
    AudioManager.resumeAfterVideo();
    switchView(page2, page1, false);
  });
}

/* =====================================================================
   INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
   ===================================================================== */
function initScrollRevealObserver() {
  const items = document.querySelectorAll(".reveal-on-scroll:not(.is-inview)");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-inview"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  items.forEach((el) => observer.observe(el));
}

/* =====================================================================
   BOOTSTRAP APP
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initAmbientParticles();
  initHeroIntro();
  initHeartQuotes();
  initPhotoGallery();
  initPageTwo();
  initPageNavigation();
});