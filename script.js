// Mật khẩu đúng theo yêu cầu
const CORRECT_PASSWORD = "19091610060811041309";
const magazine = document.getElementById("magazine");

// Lấy các thẻ HTML để điều khiển
const loginScreen = document.getElementById("loginScreen");
const loginBox = document.getElementById("loginBox");
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const errorMsg = document.getElementById("errorMsg");

// Bắt sự kiện khi bấm nút Submit hoặc nhấn phím Enter
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const userInput = passwordInput.value.trim();

  if (userInput === CORRECT_PASSWORD) {
    magazine.classList.add("unlocked");
    errorMsg.textContent = "";
    loginScreen.classList.add("hidden");
  } else {
    errorMsg.textContent = "Sai mật khẩu rồi! Kiểm tra lại dãy ngày sinh nhé.";
    loginBox.classList.remove("shake");
    void loginBox.offsetWidth;
    loginBox.classList.add("shake");
    passwordInput.focus();
  }
});

// ================= LOGIC LẬT TRANG & PHÓNG TO ẢNH =================
const slides = document.querySelectorAll(".slide");
const progressDots = document.getElementById("progressDots");
const navBar = document.getElementById("navBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNum = document.getElementById("pageNum");
const startBtn = document.getElementById("startBtn");

let currentSlide = 0;

slides.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className = "progress-dot" + (i === 0 ? " active" : "");
  progressDots.appendChild(dot);
});

function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;
  currentSlide = index;

  slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
  document.querySelectorAll(".progress-dot").forEach((d, i) => {
    d.classList.toggle("active", i <= currentSlide);
  });

  navBar.classList.toggle("visible", currentSlide > 0);
  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === slides.length - 1;
  pageNum.textContent = `0${currentSlide + 1} / 0${slides.length}`;
}

if (startBtn) {
  startBtn.addEventListener("click", () => goToSlide(1));
}

prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

let touchStartX = 0;
magazine.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

magazine.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 50) {
    if (diff < 0) goToSlide(currentSlide + 1);
    else goToSlide(currentSlide - 1);
  }
}, { passive: true });

const photoModal = document.getElementById("photoModal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");

document.querySelectorAll(".polaroid").forEach((card) => {
  card.addEventListener("click", () => {
    modalImg.src = card.querySelector("img").src;
    modalCaption.textContent = card.querySelector("figcaption").textContent;
    photoModal.classList.add("open");
  });
});

photoModal.addEventListener("click", () => {
  photoModal.classList.remove("open");
});

// ================= LOGIC XEM VIDEO FULL MÀN HÌNH (TRANG 4) =================
const videoModal = document.getElementById("videoModal");
const fullVideo = document.getElementById("fullVideo");
const closeVideoBtn = document.getElementById("closeVideoBtn");

document.querySelectorAll(".video-strip").forEach((strip) => {
  strip.addEventListener("click", () => {
    const videoSrc = strip.dataset.video;
    fullVideo.src = videoSrc;
    videoModal.classList.add("open");
    fullVideo.play().catch(() => {});
  });
});

function closeFullVideo() {
  fullVideo.pause();
  fullVideo.removeAttribute("src");
  fullVideo.load();
  videoModal.classList.remove("open");
}

closeVideoBtn.addEventListener("click", closeFullVideo);
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) {
    closeFullVideo();
  }
});

// ================= MÀN KẾT: 5 NHÂN VẬT CHIBI CHẠY 2S & NỞ PHONG BÌ TỪ ĐẦU =================
const fullscreenWishWrap = document.getElementById("fullscreenWishWrap");
const fullscreenWishFrom = document.getElementById("fullscreenWishFrom");
const bubbleFinale = document.getElementById("bubbleFinale");
const finaleBackBtn = document.getElementById("finaleBackBtn");
const risingBubblesLayer = document.getElementById("risingBubblesLayer");
const chibiChars = document.querySelectorAll(".chibi-char");
const bubbleFocusBackdrop = document.getElementById("bubbleFocusBackdrop");
const activeChibiRunner = document.getElementById("activeChibiRunner");
const runnerFigureMount = document.getElementById("runnerFigureMount");
const headEnvelope = document.getElementById("headEnvelope");
const wishScrollArea = document.getElementById("wishScrollArea");
const wishTypeText = document.getElementById("wishTypeText");
const wishTapHint = document.getElementById("wishTapHint");
const wishPhotoArea = document.getElementById("wishPhotoArea");
const wishPolaroid = document.getElementById("wishPolaroid");
const wishPhotoImg = document.getElementById("wishPhotoImg");
const finaleTopHeader = document.getElementById("finaleTopHeader");
const finaleWishTracker = document.getElementById("finaleWishTracker");
const trackerDots = document.querySelectorAll("#trackerDots .tracker-dot");
const trackerLabel = document.getElementById("trackerLabel");
const finaleBirthdayBanner = document.getElementById("finaleBirthdayBanner");
const fireworksCanvas = document.getElementById("fireworksCanvas");

// Ảnh mặt dự phòng nếu file .png chưa có trong thư mục
const FALLBACK_HEAD_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="#fde6d8" stroke="#4a2030" stroke-width="2.5"/>
      <circle cx="23" cy="29" r="3" fill="#4a2030"/>
      <circle cx="41" cy="29" r="3" fill="#4a2030"/>
      <ellipse cx="18" cy="35" rx="4" ry="2.2" fill="#fda4af"/>
      <ellipse cx="46" cy="35" rx="4" ry="2.2" fill="#fda4af"/>
      <path d="M25,38 Q32,45 39,38" fill="none" stroke="#4a2030" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  );

document.querySelectorAll(".chibi-head-img").forEach((img) => {
  img.addEventListener("error", () => {
    if (img.src !== FALLBACK_HEAD_SVG) {
      img.src = FALLBACK_HEAD_SVG;
    }
  });
});

let finaleStarted = false;
let isGrandFinaleShown = false;
let ambientBubbleTimer = null;
let fireworksBurstTimer = null;
let fireworksAnimFrame = null;

const viewedPeople = new Set();
let activeSourceChar = null;
let currentOpenPerson = null;
let currentFullWish = "";
let currentHasPhoto = false;
let typingTimer = null;
let runnerAnimFrame = null;
let envelopeTimers = [];
let isTypingWish = false;
let isScrollingWish = false;
let isClosingChar = false;

let readyForFinale = false;
const baseGoToSlide = goToSlide;

goToSlide = function (index) {
  if (index < 0 || index >= slides.length) return;
  baseGoToSlide(index);

  const isLastSlide = currentSlide === slides.length - 1;
  nextBtn.disabled = false;
  nextBtn.textContent = isLastSlide ? "Tiếp tục →" : "Trang sau →";

  readyForFinale = false;
  if (isLastSlide) {
    setTimeout(() => {
      if (currentSlide === slides.length - 1) {
        readyForFinale = true;
      }
    }, 150);
  }
};
nextBtn.addEventListener("click", () => {
  if (currentSlide === slides.length - 1 && readyForFinale && !finaleStarted) {
    if (typeof openXmasStage === "function") {
      openXmasStage();
    } else {
      startBubbleFinale();
    }
  }
});

finaleBackBtn.addEventListener("click", () => {
  if (isClosingChar) return;

  if (activeSourceChar) {
    closeActiveWishChar(!isTypingWish);
    return;
  }

  if (isGrandFinaleShown) {
    returnToWishCharsScreen();
    return;
  }

  if (typeof returnToXmasFromFinale === "function") {
    returnToXmasFromFinale();
  } else {
    exitFinaleToLastSlide();
  }
});

function clearAllSequenceTimers() {
  if (runnerAnimFrame) {
    cancelAnimationFrame(runnerAnimFrame);
    runnerAnimFrame = null;
  }
  envelopeTimers.forEach((id) => clearTimeout(id));
  envelopeTimers = [];
  clearInterval(typingTimer);
  typingTimer = null;
}

// Di chuyển nhân vật bằng compositor thay vì left/top. Cách này ổn định hơn
// trên iOS/Android khi nhân vật nguồn đang có animation transform riêng.
function setRunnerPosition(x, y) {
  activeChibiRunner.style.setProperty("--runner-x", `${Math.round(x * 100) / 100}px`);
  activeChibiRunner.style.setProperty("--runner-y", `${Math.round(y * 100) / 100}px`);
}

function updateTrackerUI() {
  const count = viewedPeople.size;
  trackerDots.forEach((dot, i) => {
    dot.classList.toggle("done", i < count);
  });
  trackerLabel.textContent = `Đã mở ${count} / ${chibiChars.length} lời chúc`;
}

function returnToWishCharsScreen() {
  isGrandFinaleShown = false;
  finaleBirthdayBanner.classList.remove("show");
  stopBirthdayFireworks();

  finaleTopHeader.classList.remove("hide-ui");
  finaleWishTracker.classList.remove("hide-ui");

  viewedPeople.clear();
  updateTrackerUI();

  chibiChars.forEach((c) => {
    c.classList.remove("popped", "viewed", "inflating-source");
    c.classList.add("entered");
  });

  clearInterval(ambientBubbleTimer);
  ambientBubbleTimer = setInterval(() => {
    spawnSoapBubble(14, 34, 4.8, 7.2);
  }, 750);
}

function exitFinaleToLastSlide() {
  finaleStarted = false;
  isGrandFinaleShown = false;
  clearInterval(ambientBubbleTimer);
  clearAllSequenceTimers();
  stopBirthdayFireworks();

  isTypingWish = false;
  activeSourceChar = null;
  currentOpenPerson = null;

  activeChibiRunner.classList.remove("active", "is-running", "fade-into-mist");
  headEnvelope.classList.remove("pop-out", "flap-open", "bloom-expand");
  bubbleFocusBackdrop.classList.remove("open", "blurred");
  fullscreenWishWrap.classList.remove("visible");
  wishTapHint.classList.remove("visible");
  if (wishPolaroid) wishPolaroid.classList.remove("show");

  bubbleFinale.classList.remove("active", "bg-ready");
  finaleBirthdayBanner.classList.remove("show");
  finaleTopHeader.classList.remove("hide-ui");
  finaleWishTracker.classList.remove("hide-ui");
  risingBubblesLayer.innerHTML = "";

  viewedPeople.clear();
  updateTrackerUI();

  chibiChars.forEach((c) => {
    c.classList.remove("entered", "viewed", "popped", "inflating-source");
  });

  navBar.style.display = "";
  progressDots.style.display = "";
  goToSlide(slides.length - 1);
}

function spawnSoapBubble(sizeMin, sizeMax, durationMin, durationMax) {
  const b = document.createElement("span");
  b.className = "soap-bubble";
  const size = Math.floor(Math.random() * (sizeMax - sizeMin + 1)) + sizeMin;
  const left = Math.random() * 94;
  const duration = (Math.random() * (durationMax - durationMin) + durationMin).toFixed(2);
  const sway = Math.floor(Math.random() * 44 - 22) + "px";

  b.style.width = size + "px";
  b.style.height = size + "px";
  b.style.left = left + "%";
  b.style.setProperty("--sway", sway);
  b.style.animationDuration = duration + "s";

  risingBubblesLayer.appendChild(b);
  setTimeout(() => b.remove(), parseFloat(duration) * 1000 + 200);
}

function spawnRunSparkle(x, y) {
  const s = document.createElement("span");
  s.className = "run-dust-puff";
  const icons = ["✦", "♡", "✿", "·"];
  s.textContent = icons[Math.floor(Math.random() * icons.length)];
  s.style.left = x + "px";
  s.style.top = y + "px";
  bubbleFinale.appendChild(s);
  setTimeout(() => s.remove(), 560);
}
function spawnHeadExplosion(x, y) {
  const wave = document.createElement("span");
  wave.className = "head-shockwave";
  wave.style.left = x + "px";
  wave.style.top = y + "px";
  bubbleFinale.appendChild(wave);
  setTimeout(() => wave.remove(), 500);

  const icons = ["💖", "✨", "🌸", "✦", "💕", "⭐", "🎉"];
  const colors = ["#ff4d79", "#ff85a2", "#fbbf24", "#c084fc", "#fb7185"];
  const count = 22;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "head-burst-particle";
    p.textContent = icons[i % icons.length];
    p.style.left = x + "px";
    p.style.top = y + "px";
    p.style.fontSize = (Math.random() * 8 + 13) + "px";
    p.style.color = colors[i % colors.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.25 - 0.125);
    const dist = Math.random() * 85 + 55;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 12;
    const rot = Math.floor(Math.random() * 360 - 180) + "deg";

    p.style.setProperty("--tx", tx.toFixed(1) + "px");
    p.style.setProperty("--ty", ty.toFixed(1) + "px");
    p.style.setProperty("--rot", rot);

    bubbleFinale.appendChild(p);
    setTimeout(() => p.remove(), 680);
  }
}

function startBubbleFinale() {
  finaleStarted = true;
  isGrandFinaleShown = false;
  bubbleFinale.classList.add("active");

  navBar.style.display = "none";
  progressDots.style.display = "none";

  for (let i = 0; i < 28; i++) {
    setTimeout(() => {
      spawnSoapBubble(16, 56, 2.6, 4.2);
    }, i * 60);
  }

  requestAnimationFrame(() => {
    bubbleFinale.classList.add("bg-ready");
  });

  ambientBubbleTimer = setInterval(() => {
    spawnSoapBubble(14, 34, 4.8, 7.2);
  }, 750);

  // Sắp xếp 5 nhân vật chibi đứng so le 2 hàng cân đối trên màn hình
  const charSlots = [
    { top: 23, left: 13 },
    { top: 25, left: 60 },
    { top: 44, left: 36 },
    { top: 61, left: 12 },
    { top: 63, left: 61 }
  ];
  const shuffledSlots = charSlots.sort(() => Math.random() - 0.5);

  chibiChars.forEach((charEl, idx) => {
    const slot = shuffledSlots[idx];
    const jitterTop = slot.top + (Math.random() * 3 - 1.5);
    const jitterLeft = slot.left + (Math.random() * 3 - 1.5);

    charEl.style.top = jitterTop + "%";
    charEl.style.left = jitterLeft + "%";
    charEl.style.animationDelay = (idx * 0.28) + "s";

    setTimeout(() => {
      if (finaleStarted && !isGrandFinaleShown) {
        charEl.classList.add("entered");
      }
    }, 1450 + idx * 240);
  });
}

function onWishTypingCompleted() {
  clearInterval(typingTimer);
  typingTimer = null;

  wishTypeText.textContent = currentFullWish;
  wishTypeText.classList.remove("typing");
  isTypingWish = false;

  if (activeSourceChar) {
    activeSourceChar.classList.add("viewed");
  }
  if (currentOpenPerson) {
    viewedPeople.add(currentOpenPerson);
  }
  updateTrackerUI();

  wishTapHint.textContent = "Chạm màn hình để quay lại 💌";
  wishTapHint.classList.add("visible");
}

function startTypewriter(text) {
  clearInterval(typingTimer);
  currentFullWish = text;
  wishTypeText.textContent = "";
  wishTypeText.classList.add("typing");
  wishScrollArea.scrollTop = 0;
  isTypingWish = true;
  wishTapHint.classList.remove("visible");

  if (currentFullWish.length === 0) {
    onWishTypingCompleted();
    return;
  }

  let charIndex = 0;
  typingTimer = setInterval(() => {
    charIndex++;
    wishTypeText.textContent = currentFullWish.slice(0, charIndex);
    wishScrollArea.scrollTop = wishScrollArea.scrollHeight;

    if (charIndex >= currentFullWish.length) {
      onWishTypingCompleted();
    }
  }, 38);
}

// Bấm vào nhân vật -> Chạy loăng quăng 2 giây -> Dừng giữa màn hình -> Nở phong bì từ đầu
chibiChars.forEach((charEl) => {
  charEl.addEventListener("click", () => {
    if (isClosingChar || activeSourceChar || isGrandFinaleShown) return;

    const person = charEl.dataset.person;
    const wish = charEl.dataset.wish || "";
    const photoSrc = (charEl.dataset.photo || "").trim();
    activeSourceChar = charEl;
    currentOpenPerson = person;
    currentFullWish = wish;
    currentHasPhoto = Boolean(photoSrc);
    isTypingWish = true;

    // offsetLeft/offsetTop cùng hệ toạ độ với named-bubbles-stage (inset: 0),
    // không bị ảnh hưởng bởi nhịp nhún CSS hay visual viewport trên điện thoại.
    const stageW = bubbleFinale.clientWidth;
    const stageH = bubbleFinale.clientHeight;
    const startLeft = charEl.offsetLeft;
    const startTop = charEl.offsetTop;
    const charW = charEl.offsetWidth || 96;
    const charH = charEl.offsetHeight || 136;

    // Tọa độ chính giữa màn hình (hơi hạ nhẹ để phong bì trên đầu nằm đúng tâm)
    const centerLeft = (stageW - charW) / 2;
    const centerTop = (stageH - charH) / 2 + 24;

    // Tạo 5 điểm chạy ngẫu nhiên khắp màn hình trong 2 giây rồi về đích ở giữa
    const minX = 12;
    const maxX = Math.max(24, stageW - charW - 12);
    const minY = 90;
    const maxY = Math.max(140, stageH - charH - 70);

    const waypoints = [{ x: startLeft, y: startTop }];
    for (let k = 0; k < 4; k++) {
      // Ép các điểm xen kẽ trái/phải và trên/dưới để chạy trông sinh động
      const rx = k % 2 === 0
        ? minX + Math.random() * (maxX - minX) * 0.45
        : minX + (maxX - minX) * (0.55 + Math.random() * 0.45);
      const ry = minY + Math.random() * (maxY - minY);
      waypoints.push({ x: rx, y: ry });
    }
    waypoints.push({ x: centerLeft, y: centerTop });

    // Nhân bản tạo hình nhân vật vào bộ chạy
    const clonedFigure = charEl.querySelector(".chibi-figure").cloneNode(true);
    runnerFigureMount.innerHTML = "";
    runnerFigureMount.appendChild(clonedFigure);
    setRunnerPosition(startLeft, startTop);
    activeChibiRunner.classList.remove("fade-into-mist");
    activeChibiRunner.classList.add("active", "is-running");

    if (headEnvelope) {
      headEnvelope.classList.remove("pop-out", "flap-open", "bloom-expand");
    }
    fullscreenWishFrom.textContent = `Lời chúc từ ${person} 💌`;

    if (wishPhotoArea && wishPolaroid && wishPhotoImg) {
      wishPolaroid.classList.remove("show");
      if (photoSrc) {
        wishPhotoArea.classList.remove("hidden");
        wishPhotoImg.src = photoSrc;
        wishPhotoImg.onerror = () => {
          currentHasPhoto = false;
          wishPhotoArea.classList.add("hidden");
        };
      } else {
        wishPhotoArea.classList.add("hidden");
        wishPhotoImg.removeAttribute("src");
      }
    }

    fullscreenWishWrap.classList.remove("visible");
    wishTapHint.classList.remove("visible");
    wishTypeText.textContent = "";

    charEl.classList.add("inflating-source");
    bubbleFocusBackdrop.classList.remove("blurred");
    bubbleFocusBackdrop.classList.add("open");

    const RUN_DURATION = 2000;
    const runStart = performance.now();
    let lastDustTime = 0;
    let prevX = startLeft;

    function stepCharacterRun(now) {
      if (!activeSourceChar || isClosingChar) return;

      const elapsed = now - runStart;
      const progress = Math.min(1, elapsed / RUN_DURATION);

      const totalSegments = waypoints.length - 1;
      const scaled = progress * totalSegments;
      const segIdx = Math.min(totalSegments - 1, Math.floor(scaled));
      const localT = scaled - segIdx;
      const smoothT = localT * localT * (3 - 2 * localT);

      const p0 = waypoints[segIdx];
      const p1 = waypoints[segIdx + 1];

      const arcY = Math.sin(localT * Math.PI) * -14;
      const curX = p0.x + (p1.x - p0.x) * smoothT;
      const curY = p0.y + (p1.y - p0.y) * smoothT + (progress < 1 ? arcY : 0);

      setRunnerPosition(curX, curY);

      const vx = curX - prevX;
      if (progress < 0.97) {
        if (vx < -0.4) {
          clonedFigure.style.transform = "scaleX(-1) scale(1.06)";
        } else if (vx > 0.4) {
          clonedFigure.style.transform = "scaleX(1) scale(1.06)";
        }
      } else {
        clonedFigure.style.transform = "scaleX(1) scale(1.15)";
      }
      prevX = curX;

      if (now - lastDustTime > 125 && progress < 0.96) {
        lastDustTime = now;
        spawnRunSparkle(curX + charW / 2, curY + charH - 12);
      }

      if (progress < 1) {
        runnerAnimFrame = requestAnimationFrame(stepCharacterRun);
      } else {
        runnerAnimFrame = null;
        setRunnerPosition(centerLeft, centerTop);
        activeChibiRunner.classList.remove("is-running");
        clonedFigure.style.transform = "scaleX(1) scale(1.15)";

        bubbleFocusBackdrop.classList.add("blurred");

      const runnerHead = clonedFigure.querySelector(".chibi-head-wrap");
        if (runnerHead) {
          runnerHead.classList.add("head-swell");
        }

        // Sau 1.95s phình to & rung lắc -> Nổ tung như quả bom
        const t1 = setTimeout(() => {
          if (!activeSourceChar || isClosingChar) return;
          if (runnerHead) {
            runnerHead.classList.remove("head-swell");
            runnerHead.classList.add("head-explode");
          }

          bubbleFinale.classList.remove("bomb-screen-shake");
          void bubbleFinale.offsetWidth;
          bubbleFinale.classList.add("bomb-screen-shake");
          setTimeout(() => bubbleFinale.classList.remove("bomb-screen-shake"), 420);

          const headCenterX = centerLeft + charW / 2;
          const headCenterY = centerTop + 36;
          if (typeof spawnHeadExplosion === "function") {
            spawnHeadExplosion(headCenterX, headCenterY);
          }
          activeChibiRunner.classList.add("fade-into-mist");
        }, 1950);

        // Sau khi nổ 0.33s -> Mở màn hình lời chúc + chạy chữ + ảnh Polaroid
        const t2 = setTimeout(() => {
          if (!activeSourceChar || isClosingChar) return;
          activeChibiRunner.classList.remove("active");
          fullscreenWishWrap.classList.add("visible");
          if (currentHasPhoto && wishPolaroid) {
            requestAnimationFrame(() => wishPolaroid.classList.add("show"));
          }
          startTypewriter(wish);
        }, 2280);

        envelopeTimers.push(t1, t2);
      }
    }

    runnerAnimFrame = requestAnimationFrame(stepCharacterRun);
  });
});

wishScrollArea.addEventListener("touchstart", () => {
  isScrollingWish = false;
}, { passive: true });

wishScrollArea.addEventListener("touchmove", () => {
  isScrollingWish = true;
}, { passive: true });

fullscreenWishWrap.addEventListener("click", (e) => {
  e.stopPropagation();
  if (isClosingChar || isTypingWish) return;
  if (isScrollingWish) {
    isScrollingWish = false;
    return;
  }

  if (fullscreenWishWrap.classList.contains("visible")) {
    closeActiveWishChar(true);
  }
});

bubbleFocusBackdrop.addEventListener("click", () => {
  if (isClosingChar || isTypingWish) return;
  if (fullscreenWishWrap.classList.contains("visible")) {
    closeActiveWishChar(true);
  }
});

function closeActiveWishChar(markAsCompleted = true) {
  if (!activeSourceChar || isClosingChar) return;
  isClosingChar = true;

  clearAllSequenceTimers();
  isTypingWish = false;

  activeChibiRunner.classList.remove("active", "is-running", "fade-into-mist");
  headEnvelope.classList.remove("pop-out", "flap-open", "bloom-expand");
  fullscreenWishWrap.classList.remove("visible");
  wishTapHint.classList.remove("visible");
  if (wishPolaroid) wishPolaroid.classList.remove("show");
  bubbleFocusBackdrop.classList.remove("blurred");

  setTimeout(() => {
    bubbleFocusBackdrop.classList.remove("open");
    activeSourceChar.classList.remove("inflating-source");

    if (markAsCompleted) {
      activeSourceChar.classList.add("viewed");
      if (currentOpenPerson) {
        viewedPeople.add(currentOpenPerson);
      }
      updateTrackerUI();
    }

    currentOpenPerson = null;
    activeSourceChar = null;
    isClosingChar = false;

    if (markAsCompleted && viewedPeople.size === chibiChars.length) {
      setTimeout(triggerGrandBirthdayFinale, 380);
    }
  }, 480);
}

// Nổ 5 nhân vật + Bắn pháo hoa + Hiện chữ Happy Birthday Linh Chi
function triggerGrandBirthdayFinale() {
  isGrandFinaleShown = true;
  clearInterval(ambientBubbleTimer);

  finaleTopHeader.classList.add("hide-ui");
  finaleWishTracker.classList.add("hide-ui");

  chibiChars.forEach((c, i) => {
    setTimeout(() => {
      c.classList.add("popped");
    }, i * 70);
  });

  startBirthdayFireworks();

  setTimeout(() => {
    if (isGrandFinaleShown) {
      finaleBirthdayBanner.classList.add("show");
    }
  }, 420);
}

function stopBirthdayFireworks() {
  clearInterval(fireworksBurstTimer);
  cancelAnimationFrame(fireworksAnimFrame);
  const ctx = fireworksCanvas.getContext("2d");
  ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
}

function startBirthdayFireworks() {
  stopBirthdayFireworks();
  const ctx = fireworksCanvas.getContext("2d");
  const rect = bubbleFinale.getBoundingClientRect();
  fireworksCanvas.width = rect.width;
  fireworksCanvas.height = rect.height;

  const colors = ["#ff4d79", "#ff85a2", "#ffb703", "#fb6f92", "#c77dff", "#ff9ebb"];
  let particles = [];

  function createBurst(x, y) {
    const count = 42;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.2 - 0.1);
      const speed = Math.random() * 3.6 + 1.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        size: Math.random() * 3.2 + 1.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  createBurst(fireworksCanvas.width * 0.28, fireworksCanvas.height * 0.28);
  setTimeout(() => {
    if (isGrandFinaleShown) createBurst(fireworksCanvas.width * 0.72, fireworksCanvas.height * 0.24);
  }, 280);
  setTimeout(() => {
    if (isGrandFinaleShown) createBurst(fireworksCanvas.width * 0.5, fireworksCanvas.height * 0.2);
  }, 600);

  fireworksBurstTimer = setInterval(() => {
    const rx = fireworksCanvas.width * (0.18 + Math.random() * 0.64);
    const ry = fireworksCanvas.height * (0.16 + Math.random() * 0.34);
    createBurst(rx, ry);
  }, 1150);

  setTimeout(() => clearInterval(fireworksBurstTimer), 10000);

  function animateFireworks() {
    ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha > 0) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    particles = particles.filter((p) => p.alpha > 0);
    fireworksAnimFrame = requestAnimationFrame(animateFireworks);
  }

  animateFireworks();
}

// ================= LƯỚT 2 PHẦN ẢNH TRONG TRANG BẠN BÈ =================
const friendsViewport = document.getElementById("friendsViewport");
const friendsTrack = document.getElementById("friendsTrack");
const friendsSubLabel = document.getElementById("friendsSubLabel");
const friendsPrevPart = document.getElementById("friendsPrevPart");
const friendsNextPart = document.getElementById("friendsNextPart");
const friendDots = document.querySelectorAll("#friendsSubBar .f-dot");

let friendsPartIndex = 0;
let friendsTouchStartX = 0;
let isFriendsSwiping = false;

function setFriendsPart(partIndex) {
  friendsPartIndex = Math.max(0, Math.min(1, partIndex));
  friendsTrack.style.transform = `translateX(-${friendsPartIndex * 100}%)`;

  friendDots.forEach((d, i) => {
    d.classList.toggle("active", i === friendsPartIndex);
  });

  friendsSubLabel.textContent = `Phần ${friendsPartIndex + 1} / 2 ⇄`;
  friendsPrevPart.disabled = friendsPartIndex === 0;
  friendsNextPart.disabled = friendsPartIndex === 1;
}

setFriendsPart(0);

friendsPrevPart.addEventListener("click", () => setFriendsPart(0));
friendsNextPart.addEventListener("click", () => setFriendsPart(1));
friendDots.forEach((dot) => {
  dot.addEventListener("click", () => setFriendsPart(Number(dot.dataset.part)));
});

friendsViewport.addEventListener("touchstart", (e) => {
  e.stopPropagation();
  isFriendsSwiping = false;
  friendsTouchStartX = e.changedTouches[0].screenX;
}, { passive: true });

friendsViewport.addEventListener("touchmove", (e) => {
  e.stopPropagation();
  if (Math.abs(e.changedTouches[0].screenX - friendsTouchStartX) > 12) {
    isFriendsSwiping = true;
  }
}, { passive: true });

friendsViewport.addEventListener("touchend", (e) => {
  e.stopPropagation();
  const diff = e.changedTouches[0].screenX - friendsTouchStartX;
  if (Math.abs(diff) > 35) {
    if (diff < 0) setFriendsPart(1);
    else setFriendsPart(0);
  }
}, { passive: true });

friendsViewport.addEventListener("click", (e) => {
  if (isFriendsSwiping) {
    e.stopPropagation();
    isFriendsSwiping = false;
  }
}, true);

// ================= TRANG 5: SƯƠNG MÙ TAM ĐẢO BỐC HƠI BAY LÊN & RESET KHI QUAY LẠI =================
const tamdaoSlide = document.querySelector(".tamdao-slide");
const tamdaoStage = document.getElementById("tamdaoStage");
const tamdaoCanvas = document.getElementById("tamdaoCloudCanvas");
const tamdaoVideoWrap = document.getElementById("tamdaoVideoWrap");
const tamdaoVideo = document.getElementById("tamdaoVideo");
const tamdaoFsBtn = document.getElementById("tamdaoFsBtn");

if (tamdaoSlide && tamdaoStage && tamdaoCanvas && tamdaoVideoWrap && tamdaoVideo) {
  const ctx = tamdaoCanvas.getContext("2d");
  let stageW = 0;
  let stageH = 0;

  const texW = 240;
  const texH = 300;
  let mistLayers = [];
  let cornerMistCanvas = null;

  const maskW = 120;
  const maskH = 150;
  let evapNoiseFn = null;
  let evapWarpFn = null;
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = maskW;
  maskCanvas.height = maskH;
  const maskCtx = maskCanvas.getContext("2d");
  const maskImgData = maskCtx.createImageData(maskW, maskH);

  let isEvaporating = false;
  let evaporateStartTime = 0;
  const EVAP_DURATION = 1.1;

  tamdaoVideoWrap.addEventListener("touchstart", (e) => e.stopPropagation(), { passive: true });
  tamdaoVideoWrap.addEventListener("touchend", (e) => e.stopPropagation(), { passive: true });

  function createSeamlessNoise2D(gridX, gridY) {
    const rand = new Float32Array(gridX * gridY);
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random();

    return (x, y) => {
      const gx = ((x % gridX) + gridX) % gridX;
      const gy = ((y % gridY) + gridY) % gridY;
      const x0 = Math.floor(gx);
      const y0 = Math.floor(gy);
      const x1 = (x0 + 1) % gridX;
      const y1 = (y0 + 1) % gridY;
      const sx = gx - x0;
      const sy = gy - y0;
      const u = sx * sx * (3 - 2 * sx);
      const v = sy * sy * (3 - 2 * sy);

      const n00 = rand[y0 * gridX + x0];
      const n10 = rand[y0 * gridX + x1];
      const n01 = rand[y1 * gridX + x0];
      const n11 = rand[y1 * gridX + x1];

      return (n00 + (n10 - n00) * u) * (1 - v) + (n01 + (n11 - n01) * u) * v;
    };
  }

  function fbmSeamless(noiseFn, u, v, octaves = 5, freqX = 3, freqY = 4) {
    let sum = 0;
    let amp = 0.52;
    let fx = freqX;
    let fy = freqY;
    for (let o = 0; o < octaves; o++) {
      sum += noiseFn(u * fx, v * fy) * amp;
      fx *= 2;
      fy *= 2;
      amp *= 0.48;
    }
    return sum;
  }

  function buildMistTextures() {
    mistLayers = [];

    for (let layerIdx = 0; layerIdx < 3; layerIdx++) {
      const off = document.createElement("canvas");
      off.width = texW;
      off.height = texH;
      const octx = off.getContext("2d");
      const img = octx.createImageData(texW, texH);
      const data = img.data;

      const baseNoise = createSeamlessNoise2D(12, 16);
      const warpNoise1 = createSeamlessNoise2D(8, 12);
      const warpNoise2 = createSeamlessNoise2D(10, 14);

      for (let y = 0; y < texH; y++) {
        const ny = y / texH;

        for (let x = 0; x < texW; x++) {
          const nx = x / texW;
          const idx = (y * texW + x) * 4;

          const qx = fbmSeamless(warpNoise1, nx, ny, 3, 2, 3) - 0.5;
          const qy = fbmSeamless(warpNoise2, nx + 0.37, ny + 0.19, 3, 2, 3) - 0.5;

          const mistVal = fbmSeamless(
            baseNoise,
            nx + qx * 0.42,
            ny + qy * 0.32,
            5,
            3,
            5
          );

          const edgeWave = qx * 0.16 + (mistVal - 0.5) * 0.18;
          const topFade = Math.max(0, Math.min(1, (ny - (0.04 + edgeWave)) / 0.16));
          const bottomFade = Math.max(0, Math.min(1, (0.96 + edgeWave - ny) / 0.16));
          const verticalEnvelope =
            topFade * topFade * (3 - 2 * topFade) *
            (bottomFade * bottomFade * (3 - 2 * bottomFade));

          const centerBoost = Math.sin(ny * Math.PI);
          let density = (mistVal * 1.15 + centerBoost * 0.42 - 0.18) * verticalEnvelope;
          density = Math.max(0, Math.min(1, density));

          const shade = Math.max(0, Math.min(1, mistVal * 0.85 + (1 - ny) * 0.25));
          data[idx] = Math.round(234 + shade * 21);
          data[idx + 1] = Math.round(229 + shade * 26);
          data[idx + 2] = Math.round(238 + shade * 17);
          data[idx + 3] = Math.round(Math.pow(density, 0.88) * 248);
        }
      }

      octx.putImageData(img, 0, 0);
      mistLayers.push({
        canvas: off,
        offsetX: Math.random() * texW,
        // Trôi ngang rất chậm để giữ cảm giác sương lững lờ giữa các lớp núi.
        speedX: (layerIdx % 2 === 0 ? 1 : -1) * (0.045 + layerIdx * 0.025),
        bobPhase: Math.random() * Math.PI * 2,
        alpha: layerIdx === 0 ? 0.96 : layerIdx === 1 ? 0.82 : 0.68,
        riseSpeed: 105 + layerIdx * 38
      });
    }

    cornerMistCanvas = document.createElement("canvas");
    cornerMistCanvas.width = texW;
    cornerMistCanvas.height = texH;
    const cctx = cornerMistCanvas.getContext("2d");
    const cImg = cctx.createImageData(texW, texH);
    const cData = cImg.data;
    const cNoise = createSeamlessNoise2D(10, 14);
    const cWarp = createSeamlessNoise2D(8, 10);

    for (let y = 0; y < texH; y++) {
      const ny = y / texH;
      for (let x = 0; x < texW; x++) {
        const nx = x / texW;
        const idx = (y * texW + x) * 4;

        const dx = (nx - 0.5) / 0.42;
        const dy = (ny - 0.5) / 0.4;
        const radial = Math.sqrt(dx * dx + dy * dy);
        const cornerMask = Math.max(0, Math.min(1, (radial - 0.82) / 0.55));

        const wx = fbmSeamless(cWarp, nx, ny, 3, 2, 3) - 0.5;
        const n = fbmSeamless(cNoise, nx + wx * 0.35, ny, 4, 3, 4);
        const alpha = cornerMask * cornerMask * Math.max(0, Math.min(1, n * 1.35 - 0.15));

        cData[idx] = 248;
        cData[idx + 1] = 244;
        cData[idx + 2] = 250;
        cData[idx + 3] = Math.round(alpha * 155);
      }
    }
    cctx.putImageData(cImg, 0, 0);

    evapNoiseFn = createSeamlessNoise2D(12, 16);
    evapWarpFn = createSeamlessNoise2D(8, 10);
  }

  buildMistTextures();

  function updateEvapMask(progress) {
    const data = maskImgData.data;
    const upwardFlow = progress * 0.65;

    for (let y = 0; y < maskH; y++) {
      const ny = y / maskH;
      const verticalBias = (1 - ny) * 0.34;

      for (let x = 0; x < maskW; x++) {
        const nx = x / maskW;
        const idx = (y * maskW + x) * 4;

        const wx = fbmSeamless(evapWarpFn, nx, ny + upwardFlow * 0.7, 2, 3, 3) - 0.5;
        const vaporStreak = fbmSeamless(
          evapNoiseFn,
          nx + wx * 0.32,
          ny + upwardFlow,
          3,
          5,
          2
        );

        const density = vaporStreak * 0.78 + verticalBias - progress * 1.18;
        const alphaNorm = Math.max(0, Math.min(1, (density + 0.18) / 0.42));
        const smooth = alphaNorm * alphaNorm * (3 - 2 * alphaNorm);

        data[idx + 3] = Math.round(smooth * 255);
      }
    }
    maskCtx.putImageData(maskImgData, 0, 0);
  }

  function syncCanvasSize() {
    const rect = tamdaoCanvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (Math.abs(rect.width - stageW) > 2 || Math.abs(rect.height - stageH) > 2) {
      stageW = rect.width;
      stageH = rect.height;
      tamdaoCanvas.width = Math.round(stageW * dpr);
      tamdaoCanvas.height = Math.round(stageH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return true;
  }

  function resetTamdaoState() {
    window.resetWipe?.();
    isEvaporating = false;
    evaporateStartTime = 0;
    tamdaoCanvas.classList.remove("evaporated");
    tamdaoVideoWrap.classList.remove("revealed");

    tamdaoVideo.pause();
    tamdaoVideo.currentTime = 0;
    tamdaoVideo.controls = false;
  }

  function renderMist(now) {
    if (!syncCanvasSize()) {
      requestAnimationFrame(renderMist);
      return;
    }

    ctx.clearRect(0, 0, stageW, stageH);

    let evapProgress = 0;
    if (isEvaporating) {
      evapProgress = Math.min(1, (now - evaporateStartTime) / 1000 / EVAP_DURATION);
    }

    if (evapProgress < 1) {
      ctx.save();
      const riseCurve = evapProgress * evapProgress * (2.2 - 1.2 * evapProgress);
      const fadeOut = Math.pow(1 - evapProgress, 1.35);

      for (let i = 0; i < mistLayers.length; i++) {
        const layer = mistLayers[i];
        layer.offsetX = (layer.offsetX + layer.speedX + texW) % texW;

        const scaleX = stageW / texW;
        const swayX = isEvaporating
          ? Math.sin(evapProgress * Math.PI * 2 + layer.bobPhase) * 10
          : 0;
        const drawOffsetX = -layer.offsetX * scaleX + swayX;

        const riseY = isEvaporating ? -riseCurve * layer.riseSpeed : 0;
        const bobY = Math.sin(now * 0.00022 + layer.bobPhase) * 4 + riseY;
        const stretchH = stageH * (1 + riseCurve * 0.28);

        ctx.globalAlpha = layer.alpha * fadeOut;
        ctx.drawImage(layer.canvas, drawOffsetX, bobY, stageW, stretchH);
        ctx.drawImage(layer.canvas, drawOffsetX + stageW, bobY, stageW, stretchH);
      }

      if (isEvaporating && evapProgress > 0) {
        updateEvapMask(evapProgress);
        ctx.globalCompositeOperation = "destination-in";
        ctx.globalAlpha = 1;
        ctx.drawImage(maskCanvas, 0, 0, stageW, stageH);
      }

      ctx.restore();
    }

    if (isEvaporating && cornerMistCanvas) {
      const wispAlpha = Math.min(1, Math.max(0, (evapProgress - 0.25) / 0.75));
      const driftX = Math.sin(now * 0.0005) * 6;
      const driftY = Math.cos(now * 0.0004) * 4;

      ctx.save();
      ctx.globalAlpha = wispAlpha * 0.85;
      ctx.drawImage(cornerMistCanvas, driftX, driftY, stageW, stageH);
      ctx.restore();
    }

    window.applyWipe?.(ctx, stageW, stageH);
    requestAnimationFrame(renderMist);
  }

  requestAnimationFrame(renderMist);

  tamdaoCanvas.addEventListener("mist-clear", () => {
    if (isEvaporating) return;
    isEvaporating = true;
    evaporateStartTime = performance.now();
    tamdaoCanvas.classList.add("evaporated");

    tamdaoVideoWrap.classList.add("revealed");
    tamdaoVideo.muted = false;
    tamdaoVideo.volume = 1;
    tamdaoVideo.controls = true;
    tamdaoVideo.play().catch(() => {});
  });

  tamdaoFsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    tamdaoVideo.muted = false;
    if (tamdaoVideo.paused) {
      tamdaoVideo.play().catch(() => {});
    }

    if (tamdaoVideo.requestFullscreen) {
      tamdaoVideo.requestFullscreen();
    } else if (tamdaoVideo.webkitEnterFullscreen) {
      tamdaoVideo.webkitEnterFullscreen();
    } else if (tamdaoVideo.webkitRequestFullscreen) {
      tamdaoVideo.webkitRequestFullscreen();
    }
  });

  const prevGoToSlide = goToSlide;
  goToSlide = function (index) {
    const wasOnTamdao = currentSlide === 4;
    prevGoToSlide(index);
    if (currentSlide === 4) {
      syncCanvasSize();
    } else if (wasOnTamdao) {
      resetTamdaoState();
    }
  };

  nextBtn.addEventListener("click", () => {
    if (currentSlide === 4) {
      tamdaoVideo.pause();
      setTimeout(() => {
        resetTamdaoState();
      }, 450);
    }
  });

  const tamdaoObserver = new MutationObserver(() => {
    if (tamdaoSlide.classList.contains("active")) {
      syncCanvasSize();
    } else {
      resetTamdaoState();
    }
  });
  tamdaoObserver.observe(tamdaoSlide, { attributes: true, attributeFilter: ["class"] });
}
// ================= CÂY THÔNG NOEL, 5 HỘP QUÀ & MÀN XUẤT HIỆN =================
const xmasStage = document.getElementById("xmasStage");
const xmasBackBtn = document.getElementById("xmasBackBtn");
const xmasCanvas = document.getElementById("xmasCanvas");
const xmasGiftBtns = document.querySelectorAll("#xmasGifts .xmas-gift");
const xmasHint = document.getElementById("xmasHint");

let openXmasStage = null;
let returnToXmasFromFinale = null;

if (xmasStage && xmasCanvas) {
  const ctx = xmasCanvas.getContext("2d");
  const W = 430;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  const easeInOut = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const GREENS = ["#175235", "#22744a", "#2e8f5a", "#4ec47e", "#9cf0be"];
  const LIGHTS = ["#ffd66b", "#ff6b6b", "#8fd3ff", "#ffffff"];
  const SHAPE = [[45,2],[95,30],[135,50],[142,34],[195,72],[204,50],[262,104],[272,78],[335,138],[345,104],[405,168],[414,128],[450,188],[478,150],[490,70]];
  const halfWidth = (y) => {
    for (let i = 1; i < SHAPE.length; i++) {
      const a = SHAPE[i - 1], b = SHAPE[i];
      if (y <= b[0]) return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0]);
    }
    return 0;
  };

  /* ---------- Ảnh đệm (sprite): vẽ chữ 1 lần, sau đó chỉ dán ảnh nên rất nhẹ ---------- */
  const sprites = new Map();
  function glyph(c, color) {
    const key = c + color;
    let s = sprites.get(key);
    if (!s) {
      s = document.createElement("canvas");
      s.width = s.height = 48;
      const g = s.getContext("2d");
      g.font = "bold 32px Consolas, Menlo, monospace";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = color;
      g.fillText(c, 24, 24);
      sprites.set(key, s);
    }
    return s;
  }
  // size = cỡ chữ mong muốn
  const put = (c, color, x, y, size) => {
    const d = size * 1.5;
    ctx.drawImage(glyph(c, color), x - d / 2, y - d / 2, d, d);
  };
  function makeGlow(rgb) {
    const s = document.createElement("canvas");
    s.width = s.height = 128;
    const g = s.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, `rgba(${rgb},1)`);
    gr.addColorStop(0.35, `rgba(${rgb},.38)`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return s;
  }
  const warmGlow = makeGlow("255,214,140");
  const pinkGlow = makeGlow("255,150,200");
  const bulbGlows = [makeGlow("255,214,107"), makeGlow("255,107,107"), makeGlow("143,211,255"), makeGlow("255,255,255")];
  const glow = (img, x, y, r, a) => {
    ctx.globalAlpha = clamp(a);
    ctx.drawImage(img, x - r, y - r, r * 2, r * 2);
  };

  /* ---------- Dữ liệu cảnh ---------- */
  let tree = [], snow = [], sparks = [];
  let H = 760, scale = 1, treeTop = 120, treeK = 1.2;
  let animId = null, lastDraw = 0, burstStart = 0, seq = null;
  let timers = [];
  const opened = new Set();
  let locked = false;
  const scenery = document.createElement("canvas");

  function buildData() {
    tree = []; snow = []; sparks = [];
    const add = (o) => tree.push(Object.assign({ phase: rand(0, 6.28) }, o));
    for (let y = 48; y < 490; y += 6.4) {
      const hw = Math.max(4, halfWidth(y) + rand(-4, 6));
      const n = Math.max(8, Math.round(hw * 0.52));
      for (let k = 0; k < n; k++) {
        const shell = Math.pow(Math.random(), 0.42);
        const light = shell > 0.78 && Math.random() < 0.06;
        add({ theta: (k / n) * 6.283 + rand(-0.18, 0.18), r: hw * (0.22 + 0.78 * shell), y,
          c: light ? "✦" : pick("oesaO0@%*+=-:"), light, color: pick(LIGHTS), type: "leaf" });
      }
    }
    for (let y = 58; y < 478; y += 3.5) {
      const p = (y - 58) / 420;
      add({ theta: p * Math.PI * 7, r: halfWidth(y) + 3, y, c: "•", light: true, color: LIGHTS[Math.floor(y / 12) % 4], type: "garland" });
    }
    for (let y = 494; y < 520; y += 5.5)
      for (let k = 0; k < 14; k++) add({ theta: (k / 14) * 6.283, r: 15, y, c: pick("|#H"), type: "trunk" });
    for (let i = 0; i < 110; i++)
      snow.push({ x: rand(0, W), y: rand(0, 900), r: rand(0.6, 2.4), v: rand(14, 42), p: rand(0, 6.28) });
  }

  // Nền tĩnh (sao, trăng, rừng thông xa, đồi tuyết): chỉ vẽ lại khi đổi kích thước
  function paintScenery() {
    const g = scenery.getContext("2d");
    g.setTransform(scale, 0, 0, scale, 0, 0);
    for (let i = 0; i < 150; i++) {
      g.fillStyle = `rgba(220,228,255,${rand(0.15, 0.8)})`;
      g.fillRect(rand(0, W), rand(0, H * 0.7), 1.3, 1.3);
    }
    g.drawImage(makeGlow("255,240,200"), 300, 40, 140, 140);
    g.fillStyle = "#fff3cf";
    g.beginPath(); g.arc(370, 110, 23, 0, 6.29); g.fill();
    g.fillStyle = "rgba(214,190,140,.35)";
    [[362, 103, 5], [377, 118, 7], [378, 100, 3]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fill(); });
    g.fillStyle = "#101c38";
    for (let x = -10; x < W + 20; x += 24) {
      const edge = Math.abs(x - 215) / 215;
      const h = 38 + edge * 90 + rand(-10, 18), base = H - 92;
      for (let t = 0; t < 3; t++) {
        g.beginPath();
        g.moveTo(x, base - h + t * h * 0.22);
        g.lineTo(x - 10 - t * 5, base - h * 0.5 + t * h * 0.22);
        g.lineTo(x + 10 + t * 5, base - h * 0.5 + t * h * 0.22);
        g.fill();
      }
      g.fillRect(x - 2, base - h * 0.1, 4, 14);
    }
    [["#8fa3cc", 100, 24], ["#c9d6f2", 76, -18], ["#eef3ff", 48, 14]].forEach(([c, lift, bend]) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(0, H - lift);
      g.bezierCurveTo(130, H - lift - bend, 290, H - lift + bend, W, H - lift - bend / 2);
      g.lineTo(W, H); g.lineTo(0, H); g.fill();
    });
  }

  function resize() {
    const cw = xmasCanvas.clientWidth, ch = xmasCanvas.clientHeight;
    if (!cw || !ch) return;
    scale = (cw / W) * Math.min(2, window.devicePixelRatio || 1);
    H = (ch / cw) * W;
    xmasCanvas.width = scenery.width = Math.round(W * scale);
    xmasCanvas.height = scenery.height = Math.round(H * scale);
    treeTop = Math.max(128, H * 0.17);
    treeK = (H - 112 - treeTop) / 477;
    paintScenery();
  }
  const mapY = (y) => treeTop + (y - 43) * treeK;

  /* ---------- Vẽ mỗi khung hình ---------- */
  function draw(now) {
    const t = now / 1000;
    const bt = burstStart ? (now - burstStart) / 1000 : 0;
    const ep = clamp(bt / 1.9);
    const fade = 1 - ep;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, xmasCanvas.width, xmasCanvas.height);
    ctx.globalAlpha = 1;
    ctx.drawImage(scenery, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const midY = mapY(285);

    if (!burstStart) {
      glow(warmGlow, 215, midY + 40, 230, 0.2);
      // Hai lượt: nửa sau rồi nửa trước, không cần sắp xếp lại mỗi khung hình
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < tree.length; i++) {
          const it = tree[i];
          const a = it.theta + t * 1.15;
          const z = Math.sin(a);
          if ((z >= 0) !== (pass === 1)) continue;
          const d = (z + 1) / 2;
          const x = 215 + Math.cos(a) * it.r + Math.sin(t * 1.6) * 4.5 * Math.max(0, (490 - it.y) / 445);
          const y = mapY(it.y) + z * it.r * 0.14;
          ctx.globalAlpha = 1;
          if (it.type === "trunk") put(it.c, z > 0 ? "#8c6642" : "#573e27", x, y, 8);
          else if (it.light && (it.type === "garland" || Math.sin(t * 3.5 + it.phase) > -0.25)) {
            ctx.globalAlpha = 0.45 + 0.55 * d;
            put(it.c, it.color, x, y, it.type === "garland" ? 7 + d * 3.5 : 10);
          } else put(it.c, GREENS[Math.min(4, Math.floor(d * 4.8))], x, y, 6.8 + d * 2);
        }
      }
      const sx = 215 + Math.sin(t * 1.6) * 4.5;
      glow(warmGlow, sx, treeTop, 46, 0.75 + 0.2 * Math.sin(t * 4));
      ctx.globalAlpha = 1;
      put("★", "#ffd66b", sx, treeTop, 25 + Math.sin(t * 4) * 2);
    } else if (ep < 1) {
      glow(warmGlow, 215, midY, 60 + easeOut(ep) * 330, fade * 0.9);
      glow(pinkGlow, 215, midY, 40 + easeOut(ep) * 420, fade * 0.55);
      const travel = (1 - Math.exp(-2.6 * bt)) / 2.6; // bật mạnh rồi chậm dần
      ctx.globalAlpha = Math.pow(fade, 1.3);
      for (let i = 0; i < sparks.length; i++) {
        const p = sparks[i];
        put(p.c, p.color, p.x + p.vx * travel, p.y + p.vy * travel + 70 * bt * bt, p.size * (1 + ep * 0.6));
      }
    }

    // Dây đèn treo phía trên
    const lf = burstStart ? fade : 1;
    const wireY = (u) => 62 + Math.sin(u * Math.PI * 3) ** 2 * 22;
    ctx.globalAlpha = 0.6 * lf;
    ctx.strokeStyle = "#31503f";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 10) ctx.lineTo(x, wireY(x / W));
    ctx.stroke();
    for (let i = 0; i < 19; i++) {
      const x = 8 + i * 23, y = wireY(x / W) + 6;
      const a = (0.55 + 0.45 * Math.sin(t * 2.4 + i * 1.7)) * lf;
      glow(bulbGlows[i % 4], x, y, 13, a);
      ctx.fillStyle = LIGHTS[i % 4];
      ctx.beginPath(); ctx.ellipse(x, y, 3, 4.5, 0, 0, 6.29); ctx.fill();
    }

    ctx.fillStyle = "#fff";
    for (let i = 0; i < snow.length; i++) {
      const s = snow[i];
      ctx.globalAlpha = 0.35 + s.r * 0.22;
      ctx.beginPath();
      ctx.arc(s.x + Math.sin(t + s.p) * 9, (s.y + t * s.v) % H, s.r, 0, 6.29);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function startLoop() {
    if (animId) return;
    const tick = (now) => {
      if (now - lastDraw > 14) { draw(now); lastDraw = now; }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
  }
  function stopLoop() { cancelAnimationFrame(animId); animId = null; }

  function burstTree(now) {
    burstStart = now;
    const colors = ["#ffd66b", "#ffffff", "#ff85a2", "#fbcfe8", "#bae6fd", "#86efac"];
    const make = (x, y, c, color, size) => {
      const a = Math.atan2(y - mapY(285), x - 215) + rand(-0.3, 0.3);
      const v = rand(150, 720);
      sparks.push({ x, y, c, color, size, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90 });
    };
    tree.forEach((it, i) => {
      if (i % 3) return; // 1/3 số hạt là đủ dày khi bung
      const a = it.theta + (now / 1000) * 1.15;
      make(215 + Math.cos(a) * it.r, mapY(it.y) + Math.sin(a) * it.r * 0.14, it.c, it.light ? it.color : pick(colors), 9);
    });
    for (let i = 0; i < 90; i++)
      make(215 + rand(-60, 60), mapY(rand(100, 460)), pick(["✦", "★", "❄", "✧", "♥"]), pick(colors), rand(10, 19));
  }

  /* ---------- Hộp quà vẽ bằng SVG ---------- */
  // [màu sáng, màu chính, màu tối, ruy băng sáng, ruy băng tối, hoạ tiết]
  const STYLES = [
    ["#ff5a6e", "#d11238", "#7c0a24", "#fff0a8", "#d99a12", "❄"],
    ["#5b9bff", "#2257d6", "#10276e", "#ffffff", "#a9b8d0", "★"],
    ["#fff3d6", "#f2c66d", "#b07a25", "#f0445f", "#9d0f33", "stripe"],
    ["#35d49a", "#0b8f66", "#05503a", "#ffe9a0", "#c99416", "●"],
    ["#c07cff", "#8a2fd6", "#4b1282", "#ffd9ee", "#e469a8", "♥"]
  ];
  function giftSVG([hi, mid, lo, r1, r2, pat], i) {
    const deco = pat === "stripe"
      ? `<path d="M2 16L16 2M-2 4L4 -2M12 20L20 12" stroke="#c81e45" stroke-width="3.5" opacity=".55"/>`
      : `<text x="8" y="12" font-size="10" text-anchor="middle" fill="#fff" opacity=".45">${pat}</text>`;
    return `<svg class="gift-art" viewBox="0 0 100 112" aria-hidden="true">
<defs>
<linearGradient id="gb${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${hi}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></linearGradient>
<linearGradient id="gr${i}" x1="0" x2="1"><stop stop-color="${r2}"/><stop offset=".4" stop-color="${r1}"/><stop offset="1" stop-color="${r2}"/></linearGradient>
<pattern id="gp${i}" width="18" height="18" patternUnits="userSpaceOnUse">${deco}</pattern>
</defs>
<ellipse cx="52" cy="104" rx="47" ry="7" fill="#1e2a55" opacity=".35"/>
<path d="M10 50H78V104H10Z" fill="url(#gb${i})"/><path d="M10 50H78V104H10Z" fill="url(#gp${i})"/>
<path d="M78 50L92 42V95L78 104Z" fill="${lo}"/>
<path d="M36 50H52V104H36Z" fill="url(#gr${i})"/><path d="M83 47L88 44V98L83 101Z" fill="${r2}"/>
<path d="M10 58H78V50H10Z" fill="#000" opacity=".22"/>
<g class="g-inside"><path d="M10 50L24 40H92L78 50Z" fill="#3a1020"/><ellipse cx="51" cy="45" rx="34" ry="6" fill="#ffe9a8"/></g>
<g class="g-lid">
<path d="M6 40L22 29H96L82 40Z" fill="${hi}"/><path d="M6 40H82V54H6Z" fill="url(#gb${i})"/><path d="M82 40L96 29V43L82 54Z" fill="${lo}"/>
<path d="M36 40L52 29H68L52 40Z" fill="${r1}"/><path d="M36 40H52V54H36Z" fill="url(#gr${i})"/>
<path d="M6 41H82" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
<path d="M50 33L34 47L39 46L40 52L53 36ZM54 33L70 45L65 45L66 50L51 36Z" fill="${r2}"/>
<path d="M51 34C40 6 16 10 22 24C26 35 42 35 51 34ZM53 34C64 6 90 10 84 24C79 35 62 35 53 34Z" fill="url(#gr${i})" stroke="${r2}" stroke-width="1.2"/>
<path d="M48 30C39 18 29 17 29 23C30 29 40 30 48 30ZM56 30C65 18 76 17 76 23C74 29 64 30 56 30Z" fill="${r2}" opacity=".75"/>
<rect x="45" y="27" width="14" height="11" rx="5" fill="url(#gr${i})" stroke="${r2}"/>
</g></svg>`;
  }
  xmasGiftBtns.forEach((btn, i) => { btn.innerHTML = giftSVG(STYLES[i], i); });

  /* ---------- Màn xuất hiện: rung → bật nắp → từng người nhảy ra & chạy về chỗ ---------- */
  const SLOTS = [[13, 23], [60, 25], [36, 44], [12, 61], [61, 63]]; // [left%, top%]
  const SHAKE = 1.15, POP = 1.55, FIRST = 1.7, GAP = 0.36, JUMP = 0.72, REST = 0.1, RUN = 1.15;

  function launch(btn) {
    locked = true;
    finaleStarted = true;
    isGrandFinaleShown = false;
    navBar.style.display = "none";
    progressDots.style.display = "none";
    xmasStage.querySelectorAll(".xmas-smoke-puff").forEach((e) => e.remove());
    xmasStage.classList.add("exploding-pass", "hero-time");
    bubbleFinale.classList.add("active", "is-arriving");
    bubbleFinale.classList.remove("bg-ready");

    const stage = bubbleFinale.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const k = 150 / b.width;
    const bottom = stage.height - Math.max(46, stage.height * 0.08);
    const dx = stage.width / 2 - (b.left - stage.left + b.width / 2);
    const dy = bottom - (b.bottom - stage.top);
    btn.classList.add("hero");
    btn.style.transform = `translate(${dx}px, ${dy}px) scale(${k})`;

    const mouthY = bottom - b.height * k * (62 / 112); // miệng hộp
    const cx = stage.width / 2;
    const slots = SLOTS.slice().sort(() => Math.random() - 0.5);
    const actors = Array.from(chibiChars).map((el, i) => {
      const side = i % 2 ? 1 : -1;
      const sx = (slots[i][0] / 100) * stage.width, sy = (slots[i][1] / 100) * stage.height;
      const lx = clamp(cx - 48 + side * (125 - i * 14), 6, stage.width - 102);
      const ly = Math.min(stage.height - 140, mouthY - 100);
      el.classList.remove("entered", "viewed", "popped", "inflating-source", "settling-slot");
      el.style.cssText = "left:0;top:0;opacity:0;transition:none;";
      return { el, i, side, slot: slots[i], sx, sy, lx, ly, start: FIRST + i * GAP, state: 0 };
    });
    seq = { t: 0, last: performance.now(), popped: false, lit: false, actors, btn, stage, cx, mouthY };
    seq.raf = requestAnimationFrame(step);
  }

  function step(now) {
    const s = seq;
    if (!s) return;
    s.t += Math.min(0.05, (now - s.last) / 1000);
    s.last = now;
    const t = s.t;
    if (t > SHAKE - 0.75) s.btn.classList.add("shaking");
    if (!s.popped && t >= POP) {
      s.popped = true;
      s.btn.classList.remove("shaking");
      s.btn.classList.add("lid-off");
      burstTree(now); // cây bung cùng lúc nhân vật chạy ra
    }

    let done = 0;
    s.actors.forEach((a) => {
      const u = t - a.start;
      if (u < 0 || a.state === 2) { if (a.state === 2) done++; return; }
      if (a.state === 0) { a.state = 1; a.el.classList.add("is-roaming"); }
      const x0 = s.cx - 48, y0 = s.mouthY - 50;
      let x, y, sc = 1, sq = 1, lean = 0, clip = "none";
      if (u < JUMP) {
        const p = u / JUMP;
        x = x0 + (a.lx - x0) * easeInOut(p);
        y = y0 + (a.ly - y0) * p - Math.sin(Math.PI * p) * 125;
        sc = 0.5 + 0.5 * easeOut(clamp(p * 1.8));
        lean = a.side * Math.sin(Math.PI * p) * 10;
        // Che phần còn nằm trong hộp để trông như chui ra thật
        const hidden = y + 136 - s.mouthY;
        if (p < 0.45 && hidden > 0) clip = `inset(-80px -40px ${hidden / sc}px -40px)`;
      } else if (u < JUMP + REST) {
        x = a.lx; y = a.ly;
        sq = 1 - Math.sin(((u - JUMP) / REST) * Math.PI) * 0.13; // nhún khi chạm đất
      } else {
        const p = clamp((u - JUMP - REST) / RUN), e = easeInOut(p), m = 1 - e;
        const bz = (p0, p1, p2, p3) => m * m * m * p0 + 3 * m * m * e * p1 + 3 * m * e * e * p2 + e * e * e * p3;
        const maxX = s.stage.width - 100;
        x = bz(a.lx, clamp(a.lx + a.side * 90, 4, maxX), clamp(a.sx - a.side * 80, 4, maxX), a.sx);
        y = bz(a.ly, a.ly - 40, a.sy + 110, a.sy);
        lean = clamp((a.sx - a.lx) / 12, -9, 9) * Math.sin(Math.PI * p);
        if (p >= 1) { settle(a); done++; return; }
      }
      a.el.style.opacity = clamp(u / 0.08);
      a.el.style.clipPath = clip;
      a.el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${lean}deg) scale(${sc * (2 - sq)}, ${sc * sq})`;
    });

    // Cả 5 người đã rời hộp -> chuyển dần sang nền hồng
    if (!s.lit && t > FIRST + 4 * GAP + 0.55) {
      s.lit = true;
      bubbleFinale.classList.add("bg-ready");
      ambientBubbleTimer = setInterval(() => {
        if (finaleStarted && !isGrandFinaleShown) spawnSoapBubble(14, 34, 4.8, 7.2);
      }, 750);
      timers.push(setTimeout(() => {
        xmasStage.classList.remove("active", "dark-ready", "exploding-pass");
        stopLoop();
      }, 1400));
    }
    if (done === s.actors.length) {
      bubbleFinale.classList.remove("is-arriving");
      seq = null;
      return;
    }
    s.raf = requestAnimationFrame(step);
  }

  // Đặt đúng vào vị trí cuối, không bị nhảy khung
  function settle(a) {
    a.state = 2;
    a.el.classList.remove("is-roaming");
    a.el.style.cssText = `left:${a.slot[0]}%;top:${a.slot[1]}%;transition:none;animation-delay:${a.i * 0.18}s`;
    a.el.classList.add("entered");
    void a.el.offsetWidth;
    a.el.style.transition = "";
  }

  /* ---------- Điều khiển màn ---------- */
  function setHint() {
    const left = 5 - opened.size;
    xmasHint.textContent = opened.size ? `Còn ${left} hộp quà nữa thôi…` : "Mở quà đi nào, Linh Chi!";
  }
  function clearSequence() {
    if (seq) cancelAnimationFrame(seq.raf);
    seq = null;
    timers.forEach(clearTimeout);
    timers = [];
    bubbleFinale.classList.remove("is-arriving");
  }

  openXmasStage = function () {
    clearSequence();
    opened.clear();
    locked = false;
    burstStart = 0;
    setHint();
    xmasGiftBtns.forEach((b) => {
      b.classList.remove("is-open", "empty-shake", "hero", "shaking", "lid-off");
      b.style.transform = "";
    });
    xmasStage.classList.remove("exploding-pass", "hero-time");
    xmasStage.classList.add("active");
    xmasStage.setAttribute("aria-hidden", "false");
    navBar.style.display = "none";
    progressDots.style.display = "none";
    document.querySelector(".slide.active")?.classList.add("xmas-leaving");
    buildData();
    resize();
    startLoop();
    requestAnimationFrame(() => requestAnimationFrame(() => xmasStage.classList.add("dark-ready")));
    timers.push(setTimeout(() => slides.forEach((s) => s.classList.remove("active", "xmas-leaving")), 680));
  };

  returnToXmasFromFinale = function () {
    finaleStarted = false;
    isGrandFinaleShown = false;
    clearInterval(ambientBubbleTimer);
    clearAllSequenceTimers();
    stopBirthdayFireworks();
    isTypingWish = false;
    activeSourceChar = null;
    currentOpenPerson = null;
    activeChibiRunner.classList.remove("active", "is-running", "fade-into-mist");
    headEnvelope?.classList.remove("pop-out", "flap-open", "bloom-expand");
    bubbleFocusBackdrop.classList.remove("open", "blurred");
    fullscreenWishWrap.classList.remove("visible");
    wishTapHint.classList.remove("visible");
    wishPolaroid?.classList.remove("show");
    bubbleFinale.classList.remove("active", "bg-ready");
    finaleBirthdayBanner.classList.remove("show");
    finaleTopHeader.classList.remove("hide-ui");
    finaleWishTracker.classList.remove("hide-ui");
    risingBubblesLayer.innerHTML = "";
    viewedPeople.clear();
    updateTrackerUI();
    chibiChars.forEach((c) => {
      c.style.cssText = "";
      c.classList.remove("entered", "viewed", "popped", "inflating-source", "is-roaming");
    });
    openXmasStage();
  };

  xmasBackBtn.addEventListener("click", () => {
    if (locked) return;
    clearSequence();
    stopLoop();
    xmasStage.classList.remove("active", "dark-ready");
    xmasStage.setAttribute("aria-hidden", "true");
    slides.forEach((s) => s.classList.remove("xmas-leaving"));
    navBar.style.display = "";
    progressDots.style.display = "";
    goToSlide(slides.length - 1);
  });

  function smoke(btn) {
    const s = xmasStage.getBoundingClientRect(), b = btn.getBoundingClientRect();
    for (let i = 0; i < 9; i++) {
      const p = document.createElement("span");
      const star = i % 3 === 0;
      p.className = "xmas-smoke-puff" + (star ? " is-star" : "");
      if (star) p.textContent = "✦";
      const d = star ? 14 : rand(16, 28);
      p.style.cssText = `width:${d}px;height:${d}px;left:${b.left - s.left + b.width / 2 + rand(-8, 8)}px;top:${b.top - s.top + 14}px;animation-delay:${i * 0.05}s`;
      p.style.setProperty("--sx", rand(-32, 32) + "px");
      xmasStage.appendChild(p);
      setTimeout(() => p.remove(), 1650);
    }
  }

  xmasGiftBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (locked || opened.has(btn.dataset.gift)) return;
      opened.add(btn.dataset.gift);
      setHint();
      if (opened.size < 5) {
        btn.classList.add("is-open", "empty-shake");
        smoke(btn);
      } else {
        xmasHint.textContent = "Ơ, hộp này đang động đậy…";
        launch(btn);
      }
    });
  });

  window.addEventListener("resize", () => {
    if (xmasStage.classList.contains("active")) resize();
  });
}

// ================= LẬT TRANG NHƯ TẠP CHÍ =================
let turnTimer = null;
const flatGoToSlide = goToSlide;
function endTurn() {
  clearTimeout(turnTimer);
  slides.forEach((s) => s.classList.remove("turning", "under", "turn-in", "turn-out"));
}
goToSlide = function (index) {
  const from = currentSlide;
  if (index === from || index < 0 || index >= slides.length) return flatGoToSlide(index);
  endTurn();
  flatGoToSlide(index);
  if (index > from) slides[from].classList.add("turning", "turn-out");
  else {
    slides[from].classList.add("under");
    slides[index].classList.add("turning", "turn-in");
  }
  turnTimer = setTimeout(endTurn, 870);
  if (index === 1) dropPolaroids(friendsPartIndex, 450);
};

// ================= POLAROID RƠI XUỐNG BÀN & KÉO ĐƯỢC =================
const boards = document.querySelectorAll(".scatter-board");
function dropPolaroids(part, wait) {
  boards[part].querySelectorAll(".polaroid").forEach((c, i) => {
    c.getAnimations().forEach((a) => a.cancel());
    c.style.translate = "";
    c.animate([
      { opacity: 0, scale: 1.7, rotate: (i % 2 ? 25 : -25) + "deg", translate: "0 -90px" },
      { opacity: 1, scale: 0.95, rotate: "0deg", translate: "0 4px", offset: 0.75 },
      { opacity: 1, scale: 1, rotate: "0deg", translate: "0 0" }
    ], { duration: 620, delay: wait + i * 230, easing: "cubic-bezier(.3,.7,.4,1)", fill: "backwards" });
  });
}
const basePart = setFriendsPart;
setFriendsPart = function (p) {
  const changed = p !== friendsPartIndex;
  basePart(p);
  if (changed) dropPolaroids(friendsPartIndex, 200);
};
let topZ = 10, dragged = false;
document.querySelectorAll(".polaroid").forEach((c) => {
  let start = null;
  ["touchstart", "touchmove", "touchend"].forEach((n) => c.addEventListener(n, (e) => e.stopPropagation(), { passive: true }));
  c.addEventListener("pointerdown", (e) => {
    const [x = 0, y = 0] = c.style.translate.split(" ").map(parseFloat).map((v) => v || 0);
    start = { px: e.clientX, py: e.clientY, x, y };
    dragged = false;
    c.style.zIndex = ++topZ;
    c.setPointerCapture(e.pointerId);
  });
  c.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dx = e.clientX - start.px, dy = e.clientY - start.py;
    if (Math.hypot(dx, dy) > 6) dragged = true;
    if (dragged) c.style.translate = `${start.x + dx}px ${start.y + dy}px`;
  });
  c.addEventListener("pointerup", () => (start = null));
  c.addEventListener("pointercancel", () => (start = null));
});
// vừa kéo xong thì không mở ảnh phóng to
friendsViewport.addEventListener("click", (e) => {
  if (dragged) e.stopPropagation();
  dragged = false;
}, true);

// ================= LAU SƯƠNG TAM ĐẢO =================
{
  const cv = document.getElementById("tamdaoCloudCanvas");
  const wipe = document.createElement("canvas");
  wipe.width = 240; wipe.height = 300;
  const g = wipe.getContext("2d");
  const cells = new Set();
  let last = null;
  window.applyWipe = (ctx, w, h) => {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(wipe, 0, 0, w, h);
    ctx.restore();
  };
  window.resetWipe = () => {
    g.clearRect(0, 0, 240, 300);
    cells.clear();
    last = null;
  };
  function dab(x, y) {
    const gr = g.createRadialGradient(x, y, 6, x, y, 32);
    gr.addColorStop(0, "rgba(0,0,0,.9)");
    gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr;
    g.fillRect(x - 32, y - 32, 64, 64);
    if (x >= 0 && x < 240 && y >= 0 && y < 300) cells.add(`${x / 30 | 0},${y / 30 | 0}`);
  }
  function move(e) {
    const r = cv.getBoundingClientRect();
    const p = [((e.clientX - r.left) / r.width) * 240, ((e.clientY - r.top) / r.height) * 300];
    const from = last || p;
    const n = Math.ceil(Math.hypot(p[0] - from[0], p[1] - from[1]) / 8) || 1;
    for (let i = 1; i <= n; i++) dab(from[0] + ((p[0] - from[0]) * i) / n, from[1] + ((p[1] - from[1]) * i) / n);
    last = p;
  }
  cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); last = null; move(e); });
  cv.addEventListener("pointermove", (e) => { if (cv.hasPointerCapture(e.pointerId)) move(e); });
  cv.addEventListener("pointerup", () => {
    if (cells.size >= 32) cv.dispatchEvent(new Event("mist-clear")); // lau được khoảng 40%
  });
  ["touchstart", "touchend"].forEach((n) => cv.addEventListener(n, (e) => e.stopPropagation(), { passive: true }));
}

// ================= BÁNH 18 NẾN -> PHÁO HOA -> ẢNH CHUNG =================
let cakeTimer = null;
const fireworksFinale = triggerGrandBirthdayFinale;
function removeCake() {
  clearTimeout(cakeTimer);
  bubbleFinale.querySelector(".cake-scene")?.remove();
}
function cakeSVG() {
  const candle = (x, y, i) =>
    `<g style="--d:${i * 70}ms"><rect x="${x - 2.5}" y="${y - 26}" width="5" height="26" rx="2" fill="${["#ff85a2", "#8fd3ff", "#ffe08a"][i % 3]}"/>
<g class="flame"><ellipse cx="${x}" cy="${y - 34}" rx="9" ry="13" fill="#ffb53a" opacity=".28"/><path d="M${x} ${y - 43}q8 11 0 16q-8-5 0-16z" fill="#ffd35a"/></g>
<circle class="puff" cx="${x}" cy="${y - 30}" r="4" fill="#ddd"/></g>`;
  const tier = (x, y, w, h, c) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}"/><path d="M${x} ${y + 12}q0-12 12-12h${w - 24}q12 0 12 12v8${"q-10 16-20 0".repeat(1)}H${x}z" fill="#fff6f0"/>` +
    Array.from({ length: Math.floor(w / 22) }, (_, i) => `<circle cx="${x + 14 + i * 22}" cy="${y + 20}" r="9" fill="#fff6f0"/>`).join("");
  let s = `<ellipse cx="170" cy="226" rx="160" ry="14" fill="#e9c9d6"/>` + tier(35, 150, 270, 72, "#f4799d");
  for (let i = 0; i < 10; i++) s += candle(i < 5 ? 45 + i * 13 : 243 + (i - 5) * 13, 154, i < 5 ? i : i + 8);
  s += tier(105, 90, 130, 62, "#ffa9c0");
  for (let i = 0; i < 8; i++) s += candle(114 + i * 16, 94, i + 5);
  return `<svg viewBox="0 0 340 242" role="img" aria-label="Bánh sinh nhật 18 nến">${s}
<text x="170" y="203" text-anchor="middle" font-size="24" font-style="italic" font-weight="700" font-family="Playfair Display,serif" fill="#fff">Linh Chi 18</text></svg>`;
}
triggerGrandBirthdayFinale = function () {
  removeCake();
  isGrandFinaleShown = true;
  clearInterval(ambientBubbleTimer);
  finaleTopHeader.classList.add("hide-ui");
  finaleWishTracker.classList.add("hide-ui");
  const scene = document.createElement("div");
  scene.className = "cake-scene";
  scene.innerHTML = `<h3>Nhắm mắt lại, ước một điều nhé…</h3>${cakeSVG()}<button type="button">Ước xong rồi, thổi nến 🌬️</button>`;
  bubbleFinale.appendChild(scene);
  const btn = scene.querySelector("button");
  btn.onclick = () => {
    btn.disabled = true;
    scene.classList.add("blown");
    cakeTimer = setTimeout(() => {
      scene.style.opacity = 0;
      fireworksFinale();
      cakeTimer = setTimeout(removeCake, 700);
    }, 2200);
  };
};
finaleBackBtn.addEventListener("click", removeCake);
finaleBirthdayBanner.insertAdjacentHTML("beforeend",
  `<img class="group-photo" src="anhnhom.jpg" onerror="this.onerror=null;this.src='anh4.jpg'" alt="Cả nhóm"><button type="button" class="replay-btn">Xem lại từ đầu ↺</button>`);
finaleBirthdayBanner.querySelector(".replay-btn").addEventListener("click", () => {
  removeCake();
  exitFinaleToLastSlide();
  goToSlide(0);
});

// ================= BẢO TÀNG LINH CHI (TRANG 3) - sửa ảnh trong file tranh.js =================
{
  const TRANH = [
  { anh: "anh9.jpg",  ten: "Thiếu nữ và nụ cười bí ẩn", nam: "2025", ghichu: "Các chuyên gia vẫn chưa biết cô ấy cười vì điều gì." },
  { anh: "anh10.jpg", ten: "Giây phút trước khi đói", nam: "2025", ghichu: "Tác phẩm hiếm: nhân vật còn đang hiền." },
  { anh: "anh11.jpg", ten: "Tạo dáng lần thứ 47", nam: "2025", ghichu: "46 bản nháp đã được bí mật tiêu huỷ." },
  { anh: "anh12.jpg", ten: "Chân dung người không hề diễn", nam: "2025", ghichu: "Chất liệu: sự tự tin trên nền ánh sáng đẹp." },
  { anh: "anh13.jpg", ten: "Nàng thơ giờ tan học", nam: "2025", ghichu: "Bảo tàng từ chối mọi lời hỏi mua." },
  { anh: "anh14.jpg", ten: "Khoảnh khắc mất hình tượng", nam: "2025", ghichu: "Trưng bày dù chủ nhân phản đối kịch liệt." },
  { anh: "anh15.jpg", ten: "Báu vật quốc gia", nam: "2025", ghichu: "Vui lòng không chạm vào má hiện vật." },
];
  const hall = document.getElementById("hall");
  const count = document.getElementById("hallCount");
  const room = (cls, html) => {
    const el = document.createElement("div");
    el.className = "exhibit " + cls;
    el.innerHTML = html;
    hall.appendChild(el);
    return el;
  };
  const go = (dir) => hall.scrollBy({ left: dir * hall.clientWidth, behavior: "smooth" });

  room("sign", `<h3>Bảo tàng<br>Linh Chi</h3><p>Nơi trưng bày những kiệt tác được sưu tầm.</p><button type="button" class="ticket">Bắt đầu</button>`)
    .querySelector(".ticket").onclick = () => go(1);

  TRANH.forEach((t, i) => {
    const name = t.ten || `Tác phẩm số ${i + 1}`;
    const el = room("", `<button type="button" class="frame"><img src="${t.anh}" alt="${name}" loading="lazy"></button>
<div class="plaque"><h3>${name}</h3><small>Tác phẩm số ${i + 1}${t.nam ? ", năm " + t.nam : ""}</small><p>${t.ghichu || ""}</p></div>`);
    const img = el.querySelector("img");
    img.onerror = () => (img.alt = "Chưa thấy file " + t.anh);
    el.querySelector(".frame").onclick = () => {
      modalImg.src = img.src;
      modalCaption.textContent = name;
      photoModal.classList.add("open");
    };
  });

  room("sign", `<div class="empty-frame">✦</div><p>Hết roi.</p>`);

  const rooms = [...hall.children];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const on = e.intersectionRatio >= 0.6;
      e.target.classList.toggle("lit", on);
      if (!on) return;
      const i = rooms.indexOf(e.target);
      count.textContent = i === 0 ? "Vuốt để tham quan" : i > TRANH.length ? "Hết phòng tranh" : `${i} / ${TRANH.length}`;
    });
  }, { root: hall, threshold: [0, 0.6] });
  rooms.forEach((r) => io.observe(r));
  document.getElementById("hallPrev").onclick = () => go(-1);
  document.getElementById("hallNext").onclick = () => go(1);
  // vuốt trong phòng tranh thì không lật trang tạp chí
  ["touchstart", "touchend"].forEach((n) => hall.addEventListener(n, (e) => e.stopPropagation(), { passive: true }));
}

