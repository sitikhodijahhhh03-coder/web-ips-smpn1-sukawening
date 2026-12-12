// =========================================================
// SMPN 1 Sukawening — Media Pembelajaran IPS Interaktif
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollReveal();
  initTabs();
  initYouTubeLoader();
  initAccordionAndFlipCards();
  initMascot();
  initQuiz();
});

/* ---------------------------------------------------------
   1. Navigasi Mobile & Scroll Spy
--------------------------------------------------------- */
function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const updateActive = () => {
    const hasHash = Array.from(links).some((l) =>
      (l.getAttribute("href") || "").startsWith("#")
    );
    if (!hasHash) return;

    const pos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (pos >= top && pos < top + height) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      }
    });
  };

  window.addEventListener("scroll", updateActive, { passive: true });
  updateActive();
}

/* ---------------------------------------------------------
   2. Animasi Muncul Saat Scroll (Fade-Up)
--------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".fade-up");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   3. Tab Interaktif Bagian 2
--------------------------------------------------------- */
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      panels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(targetId)?.classList.add("active");
    });
  });
}

/* ---------------------------------------------------------
   4. Pemutar YouTube TV Kartun
--------------------------------------------------------- */
function initYouTubeLoader() {
  const input = document.getElementById("youtubeInput");
  const btn = document.getElementById("loadYoutubeBtn");
  const iframe = document.getElementById("youtubeIframe");
  if (!input || !btn || !iframe) return;

  const extractId = (url) => {
    const t = url.trim();
    if (!t) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(t)) return t;
    try {
      const u = new URL(t);
      if (u.hostname.includes("youtu.be")) return u.pathname.slice(1).split("/")[0];
      if (u.searchParams.has("v")) return u.searchParams.get("v");
      const m = u.pathname.match(/\/(embed|shorts)\/([a-zA-Z0-9_-]{11})/);
      if (m) return m[2];
    } catch {
      return null;
    }
    return null;
  };

  const load = () => {
    const id = extractId(input.value);
    if (!id) {
      alert("Link YouTube kurang tepat ya! Contoh: https://youtu.be/... atau https://www.youtube.com/watch?v=...");
      return;
    }
    iframe.src = `https://www.youtube.com/embed/${id}?rel=0`;
    input.value = "";
  };

  btn.addEventListener("click", load);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      load();
    }
  });
}

/* ---------------------------------------------------------
   5. Accordion & Flip Card Materi
--------------------------------------------------------- */
function initAccordionAndFlipCards() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.querySelectorAll(".flip-card").forEach((card) => {
    const toggleFlip = () => card.classList.toggle("flipped");
    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  });
}

/* ---------------------------------------------------------
   6. Maskot Pojok Layar
--------------------------------------------------------- */
function initMascot() {
  const btn = document.getElementById("mascotBtn");
  const textEl = document.getElementById("mascotText");
  if (!btn || !textEl) return;

  const messages = [
    "Yuk belajar Interaksi Sosial! 🌟",
    "Jangan lupa isi absen dulu ya! ✅",
    "Klik kartu Syarat Interaksi biar bisa dibalik! 🔄",
    "Semangat mengerjakan Tantangan Kuis! 🏆",
    "Jadilah siswa Sekolah HEBAT! 🌿"
  ];
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % messages.length;
    textEl.textContent = messages[idx];
  });
}

/* ---------------------------------------------------------
   7. Efek Suara & Konfeti
--------------------------------------------------------- */
function playSound(isCorrect) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (isCorrect) {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(280, ctx.currentTime);
      osc.frequency.setValueAtTime(220, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.26);
    }
  } catch {
    // Abaikan jika browser memblokir audio
  }
}

function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#10B981", "#3B82F6", "#FBBF24", "#F43F5E", "#A855F7"];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * canvas.width,
    y: -15 - Math.random() * 80,
    w: 7 + Math.random() * 6,
    h: 10 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vRot: (Math.random() - 0.5) * 0.2
  }));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame += 1;
    if (frame < 95) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

/* ---------------------------------------------------------
   8. Tantangan Kuis Interaksi Sosial (5 Soal)
--------------------------------------------------------- */
const quizData = [
  {
    q: "Hubungan timbal balik yang dinamis antara individu dengan individu, individu dengan kelompok, maupun kelompok dengan kelompok disebut...",
    options: ["A. Kontak sosial", "B. Interaksi sosial", "C. Komunikasi sosial", "D. Mobilitas sosial"],
    correct: 1
  },
  {
    q: "Rani mengirim pesan WhatsApp kepada Dinda untuk menanyakan tugas kelompok IPS, lalu Dinda membalasnya. Peristiwa tersebut termasuk syarat interaksi sosial berupa...",
    options: [
      "A. Kontak primer dan simpati",
      "B. Kontak sekunder dan komunikasi",
      "C. Kontak langsung dan sugesti",
      "D. Identifikasi dan komunikasi"
    ],
    correct: 1
  },
  {
    q: "Siswa kelas VII SMPN 1 Sukawening bergotong royong membersihkan taman sekolah dalam program Jumat Bersih. Kegiatan tersebut merupakan contoh bentuk interaksi sosial asosiatif yaitu...",
    options: ["A. Kontravensi", "B. Akomodasi", "C. Kerja sama", "D. Persaingan"],
    correct: 2
  },
  {
    q: "Perasaan tidak suka atau keraguan terhadap seseorang yang masih disembunyikan di dalam hati dan belum menimbulkan bentrokan terbuka disebut...",
    options: ["A. Konflik", "B. Kompetisi", "C. Akomodasi", "D. Kontravensi"],
    correct: 3
  },
  {
    q: "Ketika melihat teman sekelasnya tertimpa musibah banjir, seluruh siswa menggalang dana bantuan dan mengantarkannya langsung ke rumah teman tersebut. Sikap ini didorong oleh faktor...",
    options: ["A. Imitasi", "B. Sugesti", "C. Empati", "D. Identifikasi"],
    correct: 2
  }
];

function initQuiz() {
  const listEl = document.getElementById("quizList");
  const liveScoreEl = document.getElementById("quizLiveScore");
  const checkBtn = document.getElementById("checkScoreBtn");
  const resetBtn = document.getElementById("resetQuizBtn");
  const summaryEl = document.getElementById("quizSummary");
  if (!listEl) return;

  let answers = Array(quizData.length).fill(null);

  const updateLiveScore = () => {
    const correctCount = answers.reduce(
      (acc, ans, idx) => acc + (ans === quizData[idx].correct ? 1 : 0),
      0
    );
    liveScoreEl.textContent = `Skor: ${correctCount * 20} / 100`;
  };

  const renderQuiz = () => {
    answers = Array(quizData.length).fill(null);
    summaryEl.classList.add("hidden");
    updateLiveScore();

    listEl.innerHTML = quizData
      .map(
        (item, qIdx) => `
      <div class="quiz-q-card" data-q="${qIdx}">
        <div class="quiz-q-title">${qIdx + 1}. ${item.q}</div>
        <div class="quiz-opts">
          ${item.options
            .map(
              (opt, oIdx) => `
            <button type="button" class="quiz-opt-btn" data-q="${qIdx}" data-o="${oIdx}">
              ${opt}
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    listEl.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.o);
        if (answers[qIdx] !== null) return;

        answers[qIdx] = oIdx;
        const isCorrect = oIdx === quizData[qIdx].correct;

        const siblings = listEl.querySelectorAll(`.quiz-opt-btn[data-q="${qIdx}"]`);
        siblings.forEach((sib, sIdx) => {
          sib.disabled = true;
          if (sIdx === quizData[qIdx].correct) sib.classList.add("is-correct");
          else if (sIdx === oIdx && !isCorrect) sib.classList.add("is-wrong");
        });

        playSound(isCorrect);
        if (isCorrect) launchConfetti();
        updateLiveScore();
      });
    });
  };

  checkBtn.addEventListener("click", () => {
    const answeredCount = answers.filter((a) => a !== null).length;
    if (answeredCount < quizData.length) {
      alert(`Masih ada ${quizData.length - answeredCount} soal yang belum dijawab ya! Yuk selesaikan dulu.`);
      return;
    }

    const correctCount = answers.reduce(
      (acc, ans, idx) => acc + (ans === quizData[idx].correct ? 1 : 0),
      0
    );
    const totalScore = correctCount * 20;

    let msg = "Yuk baca lagi kartu materinya sebentar, lalu coba lagi! 💪";
    let title = "Semangat Belajar! 📚";
    if (totalScore === 100) {
      title = "Sempurna! Juara IPS SMPN 1 Sukawening! 🏆🎉";
      msg = "Keren banget! Kamu menjawab semua soal dengan benar!";
      launchConfetti();
    } else if (totalScore >= 80) {
      title = "Hebat Sekali! ⭐";
      msg = "Pemahamanmu tentang Interaksi Sosial sudah sangat mantap!";
      launchConfetti();
    } else if (totalScore >= 60) {
      title = "Bagus! Terus Tingkatkan 👍";
      msg = "Sudah cukup baik, yuk ulangi sekali lagi supaya dapat nilai 100!";
    }

    summaryEl.classList.remove("hidden");
    summaryEl.innerHTML = `
      <h3>${title}</h3>
      <p style="font-size: 1.25rem; font-weight: 700; margin: 8px 0;">Skor Akhir Kamu: ${totalScore} / 100 (${correctCount} dari ${quizData.length} benar)</p>
      <p>${msg}</p>
    `;
    summaryEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  resetBtn.addEventListener("click", renderQuiz);
  renderQuiz();
}
