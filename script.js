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
  event.preventDefault(); // Chặn trình duyệt tải lại trang

  const userInput = passwordInput.value.trim();

  if (userInput === CORRECT_PASSWORD) {
    // Đúng mật khẩu -> Xóa dòng báo lỗi và làm mờ ẩn màn hình đăng nhập
    magazine.classList.add("unlocked");
    errorMsg.textContent = "";
    loginScreen.classList.add("hidden");
  } else {
    // Sai mật khẩu -> Hiện thông báo và rung nhẹ khung nhập
    errorMsg.textContent = "Sai mật khẩu rồi! Kiểm tra lại dãy ngày sinh nhé.";
    loginBox.classList.remove("shake");
    void loginBox.offsetWidth; // Đặt lại hiệu ứng để rung lại nếu sai tiếp
    loginBox.classList.add("shake");
    passwordInput.focus();
  }
});
// ================= BỔ SUNG: LOGIC LẬT TRANG & PHÓNG TO ẢNH =================
const slides = document.querySelectorAll(".slide");
const progressDots = document.getElementById("progressDots");
const navBar = document.getElementById("navBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNum = document.getElementById("pageNum");
const startBtn = document.getElementById("startBtn");

let currentSlide = 0;

// Tạo chấm tiến trình tự động theo số trang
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

  // Hiện thanh điều hướng từ Trang 2 trở đi (vẫn bấm "Trang trước" để về Trang 1 được)
  navBar.classList.toggle("visible", currentSlide > 0);
  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === slides.length - 1;
  pageNum.textContent = `0${currentSlide + 1} / 0${slides.length}`;
}

// Bấm nút ở Trang 1 -> Lật sang Trang 2
if (startBtn) {
  startBtn.addEventListener("click", () => goToSlide(1));
}

// Bấm nút Trang trước / Trang sau
prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

// Hỗ trợ vuốt trái / phải trên điện thoại để lật trang
let touchStartX = 0;
magazine.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

magazine.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 50) {
    if (diff < 0) goToSlide(currentSlide + 1); // Vuốt sang trái -> Trang sau
    else goToSlide(currentSlide - 1);          // Vuốt sang phải -> Trang trước
  }
}, { passive: true });

// Bấm vào ảnh Polaroid bất kỳ để phóng to xem rõ ghi chú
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
// ================= BỔ SUNG: LOGIC XẾP CHỒNG -> XOAY TRÒN 3D (TRANG 3) =================
const cuteStage = document.getElementById("cuteStage");
const cuteItems = document.querySelectorAll("#cuteTrack .carousel-item");
const carPrev = document.getElementById("carPrev");
const carNext = document.getElementById("carNext");
const cuteCaptionBox = document.getElementById("cuteCaptionBox");
const cuteCaptionText = document.getElementById("cuteCaptionText");
const carCounter = document.getElementById("carCounter");

let isCarouselExpanded = false;
let activeCarIndex = 0;

function renderCuteCarousel() {
  const total = cuteItems.length;
  if (total === 0) return;

  cuteItems.forEach((item, i) => {
    if (!isCarouselExpanded) {
      // TRẠNG THÁI 1: Xếp chồng thành xấp ở giữa (chỉ lộ 4 tấm trên cùng cho gọn)
      if (i === 0) {
        item.style.transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
        item.style.opacity = "1";
        item.style.filter = "blur(0px)";
        item.style.zIndex = "10";
      } else if (i <= 3) {
        const angles = [0, -7, 6, -4];
        const offsetsX = [0, -10, 10, -5];
        const offsetsY = [0, 6, 8, 12];
        item.style.transform = `translate3d(${offsetsX[i]}px, ${offsetsY[i]}px, -${i * 10}px) rotate(${angles[i]}deg) scale(${1 - i * 0.03})`;
        item.style.opacity = "0.92";
        item.style.filter = "blur(0px)";
        item.style.zIndex = String(10 - i);
      } else {
        item.style.transform = "translate3d(0, 12px, -40px) scale(0.88)";
        item.style.opacity = "0";
        item.style.filter = "blur(0px)";
        item.style.zIndex = "1";
      }
      return;
    }

    // TRẠNG THÁI 2: Bung thành vòng tròn 3D (nửa sau khuất dần vào trong)
    let offset = (i - activeCarIndex + total) % total;
    if (offset > total / 2) offset -= total; // Tính khoảng cách ngắn nhất trên vòng tròn

    if (offset === 0) {
      // Ảnh chính giữa: rõ nét, phóng to nhất
      item.style.transform = "translate3d(0, 0, 70px) scale(1.03) rotateY(0deg)";
      item.style.opacity = "1";
      item.style.filter = "blur(0px)";
      item.style.zIndex = "25";
      item.style.pointerEvents = "auto";
    } else if (offset === -1 || offset === 1) {
      // 2 ảnh ngay sát 2 bên: thu nhỏ, lùi nhẹ và làm mờ để chạm chọn
      const dir = offset; // -1 (trái) hoặc 1 (phải)
      item.style.transform = `translate3d(${dir * 125}px, 6px, -40px) scale(0.78) rotateY(${-dir * 22}deg)`;
      item.style.opacity = "0.75";
      item.style.filter = "blur(2.5px)";
      item.style.zIndex = "18";
      item.style.pointerEvents = "auto";
    } else if (offset === -2 || offset === 2) {
      // 2 ảnh vòng ra phía sau tạo độ cong hình tròn mờ dần
      const dir = offset > 0 ? 1 : -1;
      item.style.transform = `translate3d(${dir * 75}px, 14px, -150px) scale(0.58) rotateY(${-dir * 42}deg)`;
      item.style.opacity = "0.22";
      item.style.filter = "blur(5px)";
      item.style.zIndex = "8";
      item.style.pointerEvents = "none";
    } else {
      // Nửa vòng tròn khuất hẳn bên trong
      item.style.transform = "translate3d(0, 18px, -230px) scale(0.42)";
      item.style.opacity = "0";
      item.style.filter = "blur(6px)";
      item.style.zIndex = "1";
      item.style.pointerEvents = "none";
    }
  });

  // Cập nhật ghi chú & số thứ tự ảnh
  if (isCarouselExpanded) {
    const currentItem = cuteItems[activeCarIndex];
    cuteCaptionText.textContent = currentItem.dataset.caption || "";
    carCounter.textContent = `${activeCarIndex + 1} / ${total}`;
  }
}

function rotateCarousel(step) {
  const total = cuteItems.length;
  activeCarIndex = (activeCarIndex + step + total) % total;
  renderCuteCarousel();
}

const cuteBackdrop = document.getElementById("cuteBackdrop");
let isCarSwiping = false;

// Hàm thu gọn vòng xoay trở về trạng thái xếp chồng ban đầu
function collapseCuteCarousel() {
  if (!isCarouselExpanded) return;
  isCarouselExpanded = false;
  activeCarIndex = 0;
  cuteStage.classList.remove("expanded");
  cuteCaptionBox.classList.remove("visible");
  cuteBackdrop.classList.remove("visible");
  renderCuteCarousel();
}

// Chạm vào xấp ảnh lần đầu -> Bung ra & làm mờ xung quanh
// Chạm vào khoảng trống ngoài ảnh khi đã bung -> Thu gọn lại
cuteStage.addEventListener("click", () => {
  if (isCarSwiping) {
    isCarSwiping = false;
    return;
  }

  if (!isCarouselExpanded) {
    isCarouselExpanded = true;
    cuteStage.classList.add("expanded");
    cuteCaptionBox.classList.add("visible");
    cuteBackdrop.classList.add("visible");
    renderCuteCarousel();
  } else {
    collapseCuteCarousel();
  }
});

// Chạm vào vùng nền mờ xung quanh -> Thu gọn lại
cuteBackdrop.addEventListener("click", collapseCuteCarousel);

// Chặn bấm nhầm vào khung ghi chú làm đóng vòng xoay
cuteCaptionBox.addEventListener("click", (e) => e.stopPropagation());

// Chạm thẳng vào ảnh mờ bên trái/phải để xoay ra giữa; chạm ảnh giữa để phóng to
cuteItems.forEach((item, i) => {
  item.addEventListener("click", (e) => {
    if (!isCarouselExpanded) return;
    e.stopPropagation();

    const total = cuteItems.length;
    let offset = (i - activeCarIndex + total) % total;
    if (offset > total / 2) offset -= total;

    if (offset === -1) {
      rotateCarousel(-1);
    } else if (offset === 1) {
      rotateCarousel(1);
    } else if (offset === 0 && typeof photoModal !== "undefined") {
      modalImg.src = item.querySelector("img").src;
      modalCaption.textContent = item.dataset.caption || "";
      photoModal.classList.add("open");
    }
  });
});

// Bấm 2 nút mũi tên < >
carPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  rotateCarousel(-1);
});

carNext.addEventListener("click", (e) => {
  e.stopPropagation();
  rotateCarousel(1);
});

// Vuốt trực tiếp trên cụm ảnh để xoay
let carTouchStartX = 0;
cuteStage.addEventListener("touchstart", (e) => {
  e.stopPropagation();
  isCarSwiping = false;
  carTouchStartX = e.changedTouches[0].screenX;
}, { passive: true });

cuteStage.addEventListener("touchend", (e) => {
  e.stopPropagation();
  if (!isCarouselExpanded) return;
  const diff = e.changedTouches[0].screenX - carTouchStartX;
  if (Math.abs(diff) > 35) {
    isCarSwiping = true;
    if (diff < 0) rotateCarousel(1);
    else rotateCarousel(-1);
  }
}, { passive: true });

// Khởi tạo trạng thái xếp chồng ban đầu
renderCuteCarousel();
// ================= BỔ SUNG: LOGIC XEM VIDEO FULL MÀN HÌNH (TRANG 4) =================
const videoModal = document.getElementById("videoModal");
const fullVideo = document.getElementById("fullVideo");
const closeVideoBtn = document.getElementById("closeVideoBtn");

document.querySelectorAll(".video-strip").forEach((strip) => {
  strip.addEventListener("click", () => {
    const videoSrc = strip.dataset.video;
    const title = strip.dataset.title || "";

    fullVideo.src = videoSrc;
    videoModal.classList.add("open");
    fullVideo.play().catch(() => {});
  });
});

function closeFullVideo() {
  fullVideo.pause();
  fullVideo.removeAttribute("src"); // Dừng hẳn âm thanh và giải phóng video
  fullVideo.load();
  videoModal.classList.remove("open");
}

closeVideoBtn.addEventListener("click", closeFullVideo);

// Bấm ra vùng đen bên ngoài video cũng tự đóng
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) {
    closeFullVideo();
  }
});
// ================= BỔ SUNG: MÀN KẾT BONG BÓNG LỜI CHÚC & PHÁO HOA SINH NHẬT =================
const bubbleFinale = document.getElementById("bubbleFinale");
const finaleBackBtn = document.getElementById("finaleBackBtn");
const risingBubblesLayer = document.getElementById("risingBubblesLayer");
const nameBubbles = document.querySelectorAll(".name-bubble");
const bubbleFocusBackdrop = document.getElementById("bubbleFocusBackdrop");
const activeWishBubble = document.getElementById("activeWishBubble");
const expandingBubbleName = document.getElementById("expandingBubbleName");
const wishScrollArea = document.getElementById("wishScrollArea");
const wishTypeText = document.getElementById("wishTypeText");
const wishTapHint = document.getElementById("wishTapHint");
const finaleTopHeader = document.getElementById("finaleTopHeader");
const finaleWishTracker = document.getElementById("finaleWishTracker");
const trackerDots = document.querySelectorAll("#trackerDots .tracker-dot");
const trackerLabel = document.getElementById("trackerLabel");
const finaleBirthdayBanner = document.getElementById("finaleBirthdayBanner");
const fireworksCanvas = document.getElementById("fireworksCanvas");

let finaleStarted = false;
let isGrandFinaleShown = false;
let ambientBubbleTimer = null;
let fireworksBurstTimer = null;
let fireworksAnimFrame = null;

// Lưu danh sách những người đã được xem (phải đủ cả 5 người khác nhau mới nổ)
const viewedPeople = new Set();
let activeSourceBubble = null;
let currentOpenPerson = null;
let currentFullWish = "";
let typingTimer = null;
let inflateRevealTimer = null;
let isTypingWish = false;
let isScrollingWish = false;
let isClosingBubble = false;

// Mở khóa nút ở trang cuối thành "Tiếp tục →"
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

// Chỉ khi đang ở Trang 4 và bấm "Tiếp tục →" mới bắt đầu hiệu ứng bong bóng
nextBtn.addEventListener("click", () => {
  if (currentSlide === slides.length - 1 && readyForFinale && !finaleStarted) {
    startBubbleFinale();
  }
});

// Xử lý nút "← Quay lại" ở màn kết
finaleBackBtn.addEventListener("click", () => {
  if (isClosingBubble) return;

  // Trường hợp 1: Đã hiện Happy Birthday -> Quay lại trang 5 quả bong bóng lời chúc
  if (isGrandFinaleShown) {
    returnToWishBubblesScreen();
    return;
  }

  // Trường hợp 2: Đang ở trang 5 quả bong bóng -> Quay lại Trang 4 (Linh Chi & bố)
  exitFinaleToLastSlide();
});

function updateTrackerUI() {
  const count = viewedPeople.size;
  trackerDots.forEach((dot, i) => {
    dot.classList.toggle("done", i < count);
  });
  trackerLabel.textContent = `Đã mở ${count} / ${nameBubbles.length}`;
}

function returnToWishBubblesScreen() {
  isGrandFinaleShown = false;
  finaleBirthdayBanner.classList.remove("show");
  stopBirthdayFireworks();

  // Hiện lại tiêu đề & thanh tiến độ
  finaleTopHeader.classList.remove("hide-ui");
  finaleWishTracker.classList.remove("hide-ui");

  // Reset trạng thái đã mở để thoải mái bấm xem lại từng lời chúc
  viewedPeople.clear();
  updateTrackerUI();

  // Khôi phục lại 5 quả bong bóng
  nameBubbles.forEach((b) => {
    b.classList.remove("popped", "viewed", "inflating-source");
    b.classList.add("entered");
  });

  clearInterval(ambientBubbleTimer);
  ambientBubbleTimer = setInterval(() => {
    spawnSoapBubble(14, 38, 4.5, 7.0);
  }, 650);
}

function exitFinaleToLastSlide() {
  finaleStarted = false;
  isGrandFinaleShown = false;
  clearInterval(ambientBubbleTimer);
  stopBirthdayFireworks();

  bubbleFinale.classList.remove("active", "bg-ready");
  finaleBirthdayBanner.classList.remove("show");
  finaleTopHeader.classList.remove("hide-ui");
  finaleWishTracker.classList.remove("hide-ui");
  risingBubblesLayer.innerHTML = "";

  viewedPeople.clear();
  updateTrackerUI();

  nameBubbles.forEach((b) => {
    b.classList.remove("entered", "viewed", "popped", "inflating-source");
  });

  // Hiện lại thanh điều hướng & chấm tiến trình của tạp chí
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

function startBubbleFinale() {
  finaleStarted = true;
  isGrandFinaleShown = false;
  bubbleFinale.classList.add("active");

  // Ẩn thanh điều hướng dưới đáy của tạp chí
  navBar.style.display = "none";
  progressDots.style.display = "none";

  // Đợt bong bóng trong suốt bay lên dày đặc để chuyển sang nền trắng hồng sáng
  for (let i = 0; i < 34; i++) {
    setTimeout(() => {
      spawnSoapBubble(18, 68, 2.6, 4.4);
    }, i * 55);
  }

  // Làm mờ màn hình cũ và hiện dần nền trắng hồng sáng trong lành
  requestAnimationFrame(() => {
    bubbleFinale.classList.add("bg-ready");
  });

  // Giữ vài bong bóng nhẹ trôi lơ lửng ở nền sau
  ambientBubbleTimer = setInterval(() => {
    spawnSoapBubble(14, 38, 4.5, 7.0);
  }, 650);

  // Sau 1.7s: 5 quả bong bóng Minh, Ngân, Quý, Kiên, Huy bay vào lần lượt ở vị trí ngẫu nhiên
  const baseSlots = [
    { top: 24, left: 13 },
    { top: 27, left: 60 },
    { top: 46, left: 36 },
    { top: 62, left: 14 },
    { top: 65, left: 59 }
  ];
  const shuffledSlots = baseSlots.sort(() => Math.random() - 0.5);

  nameBubbles.forEach((bubble, idx) => {
    const slot = shuffledSlots[idx];
    const jitterTop = slot.top + (Math.random() * 4 - 2);
    const jitterLeft = slot.left + (Math.random() * 4 - 2);

    bubble.style.top = jitterTop + "%";
    bubble.style.left = jitterLeft + "%";
    bubble.style.animationDelay = (idx * 0.35) + "s";

    setTimeout(() => {
      if (finaleStarted && !isGrandFinaleShown) {
        bubble.classList.add("entered");
      }
    }, 1700 + idx * 340);
  });
}

// Hiệu ứng viết chữ từng ký tự
function startTypewriter(text) {
  clearInterval(typingTimer);
  currentFullWish = text;
  wishTypeText.textContent = "";
  wishTypeText.classList.add("typing");
  wishScrollArea.scrollTop = 0;
  isTypingWish = true;
  wishTapHint.textContent = "Chạm vào bóng để hiện hết lời chúc ✨";

  let charIndex = 0;
  typingTimer = setInterval(() => {
    charIndex++;
    wishTypeText.textContent = currentFullWish.slice(0, charIndex);
    wishScrollArea.scrollTop = wishScrollArea.scrollHeight;

    if (charIndex >= currentFullWish.length) {
      finishTypewriter();
    }
  }, 32);
}

function finishTypewriter() {
  clearTimeout(inflateRevealTimer);
  clearInterval(typingTimer);
  expandingBubbleName.classList.add("faded");
  wishScrollArea.classList.add("visible");
  wishTapHint.classList.add("visible");
  wishTypeText.textContent = currentFullWish;
  wishTypeText.classList.remove("typing");
  isTypingWish = false;
  wishTapHint.textContent = "Chạm ra ngoài để thu nhỏ 🫧";
}

// Chạm vào 1 trong 5 quả bong bóng -> Phình to dần dần từ đúng vị trí quả bóng đó
nameBubbles.forEach((bubble) => {
  bubble.addEventListener("click", () => {
    if (isClosingBubble || activeSourceBubble || isGrandFinaleShown) return;

    const person = bubble.dataset.person;
    const wish = bubble.dataset.wish || "";
    const finaleRect = bubbleFinale.getBoundingClientRect();
    const bRect = bubble.getBoundingClientRect();

    activeSourceBubble = bubble;
    currentOpenPerson = person;
    currentFullWish = wish;
    isTypingWish = true;

    const startLeft = bRect.left - finaleRect.left;
    const startTop = bRect.top - finaleRect.top;
    const startSize = bRect.width;

    activeWishBubble.style.transition = "none";
    activeWishBubble.style.left = startLeft + "px";
    activeWishBubble.style.top = startTop + "px";
    activeWishBubble.style.width = startSize + "px";
    activeWishBubble.style.height = startSize + "px";

    expandingBubbleName.textContent = person;
    expandingBubbleName.classList.remove("faded");
    wishScrollArea.classList.remove("visible");
    wishTapHint.classList.remove("visible");
    wishTypeText.textContent = "";

    bubble.classList.add("inflating-source");
    bubbleFocusBackdrop.classList.remove("blurred");
    bubbleFocusBackdrop.classList.add("open");

    void activeWishBubble.offsetWidth;
    const targetSize = Math.min(finaleRect.width * 0.82, 326);
    const targetLeft = (finaleRect.width - targetSize) / 2;
    const targetTop = (finaleRect.height - targetSize) / 2 - 8;

    bubbleFocusBackdrop.classList.add("blurred");
    activeWishBubble.style.transition =
      "left 0.95s cubic-bezier(0.22, 1, 0.36, 1), " +
      "top 0.95s cubic-bezier(0.22, 1, 0.36, 1), " +
      "width 0.95s cubic-bezier(0.22, 1, 0.36, 1), " +
      "height 0.95s cubic-bezier(0.22, 1, 0.36, 1)";
    activeWishBubble.style.left = targetLeft + "px";
    activeWishBubble.style.top = targetTop + "px";
    activeWishBubble.style.width = targetSize + "px";
    activeWishBubble.style.height = targetSize + "px";

    clearTimeout(inflateRevealTimer);
    inflateRevealTimer = setTimeout(() => {
      expandingBubbleName.classList.add("faded");
      wishScrollArea.classList.add("visible");
      wishTapHint.classList.add("visible");
      startTypewriter(wish);
    }, 520);
  });
});

wishScrollArea.addEventListener("touchstart", () => {
  isScrollingWish = false;
}, { passive: true });

wishScrollArea.addEventListener("touchmove", () => {
  isScrollingWish = true;
}, { passive: true });

activeWishBubble.addEventListener("click", (e) => {
  e.stopPropagation();
  if (isClosingBubble) return;
  if (isScrollingWish) {
    isScrollingWish = false;
    return;
  }

  if (isTypingWish) {
    finishTypewriter();
  } else {
    closeActiveWishBubble();
  }
});

bubbleFocusBackdrop.addEventListener("click", () => {
  if (!isClosingBubble) {
    closeActiveWishBubble();
  }
});

function closeActiveWishBubble() {
  if (!activeSourceBubble || isClosingBubble) return;
  isClosingBubble = true;

  clearTimeout(inflateRevealTimer);
  clearInterval(typingTimer);
  isTypingWish = false;

  wishScrollArea.classList.remove("visible");
  wishTapHint.classList.remove("visible");
  expandingBubbleName.classList.remove("faded");
  bubbleFocusBackdrop.classList.remove("blurred");

  const finaleRect = bubbleFinale.getBoundingClientRect();
  const bRect = activeSourceBubble.getBoundingClientRect();
  const returnLeft = bRect.left - finaleRect.left;
  const returnTop = bRect.top - finaleRect.top;
  const returnSize = bRect.width;

  activeWishBubble.style.transition =
    "left 0.65s cubic-bezier(0.22, 1, 0.36, 1), " +
    "top 0.65s cubic-bezier(0.22, 1, 0.36, 1), " +
    "width 0.65s cubic-bezier(0.22, 1, 0.36, 1), " +
    "height 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
  activeWishBubble.style.left = returnLeft + "px";
  activeWishBubble.style.top = returnTop + "px";
  activeWishBubble.style.width = returnSize + "px";
  activeWishBubble.style.height = returnSize + "px";

  setTimeout(() => {
    bubbleFocusBackdrop.classList.remove("open");
    activeSourceBubble.classList.remove("inflating-source");
    activeSourceBubble.classList.add("viewed");

    if (currentOpenPerson) {
      viewedPeople.add(currentOpenPerson);
      currentOpenPerson = null;
    }

    updateTrackerUI();
    activeSourceBubble = null;
    isClosingBubble = false;

    // Kiểm tra đã xem đủ cả 5 người khác nhau chưa
    if (viewedPeople.size === nameBubbles.length) {
      setTimeout(triggerGrandBirthdayFinale, 380);
    }
  }, 660);
}

// Nổ 5 quả bong bóng + Bắn pháo hoa + Hiện chữ Happy Birthday Linh Chi
function triggerGrandBirthdayFinale() {
  isGrandFinaleShown = true;
  clearInterval(ambientBubbleTimer);

  finaleTopHeader.classList.add("hide-ui");
  finaleWishTracker.classList.add("hide-ui");

  nameBubbles.forEach((b, i) => {
    setTimeout(() => {
      b.classList.add("popped");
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

// Hiệu ứng bắn pháo hoa sinh nhật nhẹ nhàng trên nền trắng hồng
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
// ================= BỔ SUNG: LƯỚT 2 PHẦN ẢNH TRONG TRANG BẠN BÈ =================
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

// Khởi tạo trạng thái ban đầu
setFriendsPart(0);

// Chuyển phần khi bấm mũi tên hoặc chấm tròn nhỏ
friendsPrevPart.addEventListener("click", () => setFriendsPart(0));
friendsNextPart.addEventListener("click", () => setFriendsPart(1));
friendDots.forEach((dot) => {
  dot.addEventListener("click", () => setFriendsPart(Number(dot.dataset.part)));
});

// Vuốt ngang bên trong vùng ảnh bạn bè -> Chỉ chuyển Phần 1 <-> Phần 2, không lật sang trang khác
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
    if (diff < 0) setFriendsPart(1); // Vuốt sang trái -> Sang phần 2
    else setFriendsPart(0);          // Vuốt sang phải -> Về phần 1
  }
}, { passive: true });

// Tránh mở nhầm khung phóng to ảnh ngay lúc vừa vuốt xong
friendsViewport.addEventListener("click", (e) => {
  if (isFriendsSwiping) {
    e.stopPropagation();
    isFriendsSwiping = false;
  }
}, true);
