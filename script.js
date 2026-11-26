// ==========================================
// KODE UTAMA WEB ULANG TAHUN & KUIS BERTAHAP
// ==========================================
const MY_WHATSAPP_NUMBER = "6288220725795";

const GIFT_PRIZES = [
  {
    hint: "Hint: Urusan Perut",
    clue: "Bebas pilih menu & tempat makan favorit...",
    title: "Traktiran Makan Bebas Pilih 🍜",
    desc: "Berlaku buat makan di tempat favorit kamu kapan aja tanpa mikir tanggal tua"
  },
  {
    hint: "Hint: Waktu & Jalan",
    clue: "Satu hari penuh khusus buat kita berdua jalan tanpa mikirin jam pulang...",
    title: "Full Day Quality Time & Jalan Bareng 🛵",
    desc: "Seharian penuh eksplor tempat seru atau sekedar muter muter santai berdua!"
  },
  {
    hint: "Hint: Nongkrong Santai",
    clue: "Temen ngobrol sore sambil ngopi santai...",
    title: "Matcha + Cemilan Favorit 🍵",
    desc: "Vocher khusus temen ngobrol santai atau nongkrong sore."
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "1. Di mana spot pertama kali kita ketemu lagi pas udah masuk kampus?",
    options: ["Kantin Belakang", "Meja Biru (Mebir)", "Lab Komputer", "Parkiran Kampus"],
    correctIndex: 1,
    feedbackCorrect: "Bener banget! Mebir emang saksi bisu kita ketemu lagi.",
    feedbackWrong: "Kurang tepat! Jawabannya Meja Biru (Mebir)."
  },
  {
    question: "2. Dulu waktu kecil, sampai kelas berapa kita main bareng terus?",
    options: ["TK Besar", "Kelas 2 SD", "Kelas 4 SD", "Kelas 6 SD"],
    correctIndex: 1,
    feedbackCorrect: "Inget aja! Pas kelas 2 SD kita sempat pisah rumah.",
    feedbackWrong: "Hampir bener, dulu kita pisahnya pas kelas 2 SD!"
  },
  {
    question: "3. Di semester berapa obrolan kita mulai nyambung lagi?",
    options: ["Semester 4 Awal", "Semester 5", "Semester 6 Akhir", "Baru Kemarin"],
    correctIndex: 2,
    feedbackCorrect: "Tepat! Akhir semester 6 jadi titik balik kita deket lagi.",
    feedbackWrong: "Bukan itu—kita mulai ngobrol lagi di akhir semester 6!"
  }
];

// 1. LAYAR KUNCI PEMBUKA
document.getElementById("unlock-btn").addEventListener("click", () => {
  const lockScreen = document.getElementById("lock-screen");
  const mainContent = document.getElementById("main-content");
  lockScreen.classList.add("fade-out");
  mainContent.classList.remove("hidden");
  setTimeout(() => lockScreen.style.display = "none", 600);
  startConfetti();
});

// 2. TIMELINE / LOG PERJALANAN
function unlockNextStep(stepNumber, btnElement) {
  const nextCard = document.querySelector(`.timeline-card[data-step="${stepNumber}"]`);
  if (nextCard) {
    nextCard.classList.remove("locked");
    nextCard.classList.add("active");
    btnElement.style.display = "none";
    document.getElementById("timeline-progress").textContent = `Bab ${stepNumber} dari 4`;
    nextCard.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// BUKA TAHAP 2 (Klarifikasi Status & Kuis)
function unlockStage2(btnElement) {
  btnElement.style.display = "none";
  document.getElementById("timeline-progress").textContent = "Selesai! Lanjut ke Kuis 👇";
  
  const stage2 = document.getElementById("stage-2-zone");
  stage2.classList.remove("is-locked");
  startConfetti();
  
  setTimeout(() => {
    stage2.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 400);
}

// 3. KUIS MEMORI
let currentQuizIndex = 0;
let quizScore = 0;

function renderQuiz() {
  const qData = QUIZ_QUESTIONS[currentQuizIndex];
  document.getElementById("quiz-q-text").textContent = qData.question;
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("next-quiz-btn").classList.add("hidden");

  const optionsContainer = document.getElementById("quiz-options");
  optionsContainer.innerHTML = "";

  qData.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = optText;
    btn.onclick = () => handleQuizAnswer(idx, btn);
    optionsContainer.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIndex, clickedBtn) {
  const qData = QUIZ_QUESTIONS[currentQuizIndex];
  const allBtns = document.querySelectorAll(".quiz-opt-btn");
  const feedbackEl = document.getElementById("quiz-feedback");

  allBtns.forEach(b => b.disabled = true);

  if (selectedIndex === qData.correctIndex) {
    clickedBtn.classList.add("correct");
    feedbackEl.style.color = "#34D399";
    feedbackEl.textContent = qData.feedbackCorrect;
    quizScore++;
  } else {
    clickedBtn.classList.add("wrong");
    allBtns[qData.correctIndex].classList.add("correct");
    feedbackEl.style.color = "#FCA5A5";
    feedbackEl.textContent = qData.feedbackWrong;
  }

  document.getElementById("quiz-score-badge").textContent = `Skor: ${quizScore}/${QUIZ_QUESTIONS.length}`;

  if (currentQuizIndex < QUIZ_QUESTIONS.length - 1) {
    document.getElementById("next-quiz-btn").classList.remove("hidden");
  } else {
    feedbackEl.textContent += " 🎉 Kuis Selesai! Pesan & Hadiah Terbuka!";
    const stage3 = document.getElementById("stage-3-zone");
    stage3.classList.remove("is-locked");
    startConfetti();
    
    setTimeout(() => {
      stage3.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 500);
  }
}

function nextQuestion() {
  currentQuizIndex++;
  renderQuiz();
}

renderQuiz();

// 4. AMPLOP SURAT DIGITAL
function openEnvelope() {
  document.getElementById("envelope-closed").classList.add("hidden");
  document.getElementById("letter-paper").classList.remove("hidden");
  startConfetti();
}

// 5. KARTU HADIAH (INTIP DULU -> PILIH SATU FINAL) & WHATSAPP
let giftPicked = false;
let selectedPrize = null;

function renderGiftCards() {
  const container = document.getElementById("gift-cards-container");
  if (!container) return;

  container.innerHTML = "";

  GIFT_PRIZES.forEach((prize, index) => {
    const card = document.createElement("div");
    card.className = "gift-card";
    card.dataset.index = index;
    card.innerHTML = `
      <span class="gift-hint-badge">${prize.hint}</span>
      <span class="gift-mystery">🎁</span>
      <span class="gift-clue">${prize.clue}</span>
      <button type="button" class="gift-open-btn">Intip Isi Kartu</button>
    `;

    card.addEventListener("click", (e) => {
      if (giftPicked) return;
      if (!e.target.classList.contains("gift-select-btn")) {
        revealGiftCard(index, card);
      }
    });

    container.appendChild(card);
  });
}

function revealGiftCard(index, cardElement) {
  if (giftPicked || cardElement.classList.contains("revealed")) return;

  const prize = GIFT_PRIZES[index];
  cardElement.classList.add("revealed");
  cardElement.innerHTML = `
    <span class="gift-hint-badge">${prize.hint}</span>
    <strong class="gift-revealed-title">${prize.title}</strong>
    <p class="gift-revealed-desc">${prize.desc}</p>
    <button type="button" class="gift-select-btn" onclick="confirmGift(${index}, event)">
      Pilih Hadiah Ini ✨
    </button>
  `;
}

function confirmGift(index, event) {
  event.stopPropagation();
  if (giftPicked) return;

  giftPicked = true;
  selectedPrize = GIFT_PRIZES[index];

  const allCards = document.querySelectorAll(".gift-card");
  allCards.forEach((c) => {
    const idx = Number(c.dataset.index);
    if (idx === index) {
      c.classList.add("selected");
      c.innerHTML = `
        <span class="gift-hint-badge">${selectedPrize.hint}</span>
        <span class="gift-mystery">🎉</span>
        <strong>${selectedPrize.title}</strong>
        <span class="gift-picked-label">Pilihan Finalmu!</span>
      `;
    } else {
      c.classList.add("disabled");
      const btn = c.querySelector(".gift-select-btn, .gift-open-btn");
      if (btn) btn.disabled = true;
    }
  });

  document.getElementById("voucher-title").textContent = selectedPrize.title;
  document.getElementById("voucher-desc").textContent = selectedPrize.desc;
  document.getElementById("voucher-result").classList.remove("hidden");
  startConfetti();
}

function sendToWhatsApp() {
  if (!selectedPrize) return;
  const message = `Halo! Aku udah buka web ulang tahun buatan kamu 🍈\n\nAku dapet hadiah: *${selectedPrize.title}*\n(${selectedPrize.desc})\n\nKapan nih kita klaim hadiahnya? 😆`;
  const waUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
}

renderGiftCards();

// ==========================================
// 6. PEMUTAR LAGU MP3 LOKAL ("Biru.mp3")
// ==========================================
const bgAudio = document.getElementById("bg-audio");
let isPlaying = false;

document.getElementById("music-toggle").addEventListener("click", () => {
  const icon = document.getElementById("music-icon");
  const label = document.getElementById("music-label");

  if (!isPlaying) {
    bgAudio.play().then(() => {
      isPlaying = true;
      icon.textContent = "🔊";
      label.textContent = "Musik Aktif";
    }).catch(error => {
      console.log("Gagal memutar audio:", error);
      alert("Pastikan file Biru.mp3 ada di folder yang sama dengan index.html!");
    });
  } else {
    bgAudio.pause();
    isPlaying = false;
    icon.textContent = "🔇";
    label.textContent = "Putar Nada";
  }
});

// 7. CONFETTI ANIMATION
function startConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#34D399", "#6EE7B7", "#059669", "#60A5FA", "#FFFFFF"];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 7 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: Math.random() * 3 + 2
  }));
  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });
    frame++;
    if (frame < 160) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  animate();
}