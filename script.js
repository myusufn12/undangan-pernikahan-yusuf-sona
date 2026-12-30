// ===== 1. NAMA TAMU OTOMATIS (?untuk=... atau ?to=...) =====
const guestNameEl = document.getElementById('guestName');
if (guestNameEl) {
  const params = new URLSearchParams(window.location.search);
  const namaTamu = params.get('untuk') || params.get('to');
  if (namaTamu) {
    guestNameEl.textContent = namaTamu;
  }
}

// ===== 2. BUKA UNDANGAN DI TAB YANG SAMA & PUTAR MUSIK =====
const btnBuka = document.getElementById('btnBuka');
const cover = document.getElementById('cover');
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
let isPlaying = false;

btnBuka.addEventListener('click', () => {
  // Tutup cover dengan animasi & buka kunci scroll
  cover.classList.add('hide');
  document.body.classList.remove('locked');
  musicBtn.classList.add('show');

  // Putar musik latar otomatis
  bgMusic.play().then(() => {
    isPlaying = true;
    musicBtn.textContent = '🎵';
  }).catch(() => {});

  // Pastikan posisi mulai dari paling atas
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Kontrol tombol putar / jeda musik
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = '🔇';
    isPlaying = false;
  } else {
    bgMusic.play().then(() => {
      musicBtn.textContent = '🎵';
      isPlaying = true;
    }).catch(() => {});
  }
});

// ===== 3. ANIMASI SMOOTH SAAT SCROLL KE BAWAH =====
const revealSections = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, {
  threshold: 0.15
});

revealSections.forEach((sec) => observer.observe(sec));

// ===== 4. FUNGSI SALIN NO. REKENING =====
function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const oldText = btn.textContent;
    btn.textContent = '✓ Tersalin!';
    setTimeout(() => { btn.textContent = oldText; }, 2000);
  });
}

// ===== 5. HITUNG MUNDUR HARI-H (04 Februari 2027, 09:00 WIB) =====
const targetDate = new Date('February 4, 2027 09:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (distance <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ===== 6. MUSIK BERHENTI OTOMATIS SAAT PINDAH TAB, SWITCH APLIKASI, ATAU TUTUP PAGE =====
let pausedAutomatically = false;

function pauseMusicAuto() {
  if (isPlaying && !bgMusic.paused) {
    bgMusic.pause();
    pausedAutomatically = true;
  }
}

function resumeMusicAuto() {
  if (pausedAutomatically && isPlaying) {
    bgMusic.play().then(() => {
      musicBtn.textContent = '🎵';
    }).catch(() => {});
    pausedAutomatically = false;
  }
}

// 1. Pindah tab, minimize browser, atau kunci layar HP
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pauseMusicAuto();
  } else {
    resumeMusicAuto();
  }
});

// 2. Switch aplikasi (HP: geser ke app lain, Laptop: Alt+Tab / klik aplikasi lain)
window.addEventListener('blur', pauseMusicAuto);
window.addEventListener('focus', resumeMusicAuto);

// 3. Halaman benar-benar ditutup atau berpindah link
window.addEventListener('pagehide', () => {
  if (bgMusic) {
    bgMusic.pause();
  }
});