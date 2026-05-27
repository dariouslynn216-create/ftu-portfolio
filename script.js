// ==========================================================================
// 1. TƯƠNG TÁC SÓNG NƯỚC BỂ BƠI (ELEGANT WATER RIPPLE EFFECT ON CANVAS)
// ==========================================================================
const canvas = document.getElementById('water-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// Ripple particle array
let ripples = [];

class Ripple {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 1;
    this.maxRadius = Math.random() * 90 + 70;
    this.opacity = 1;
    this.speed = Math.random() * 1.5 + 1.2;
    // Semi-translucent soft white/cyan lines for high-end feel
    this.color = Math.random() > 0.5 ? 'rgba(14, 165, 233, 0.25)' : 'rgba(255, 255, 255, 0.35)';
  }

  update() {
    this.radius += this.speed;
    this.opacity = 1 - (this.radius / this.maxRadius);
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1.5 * this.opacity; // thin elegant lines
    ctx.stroke();
    
    // Very subtle inner echo ring
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius * 0.75, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 0.8 * this.opacity;
    ctx.stroke();
  }
}

// Mouse movement triggers waves elegantly (throttled)
window.addEventListener('mousemove', (e) => {
  if (Math.random() < 0.12) { 
    ripples.push(new Ripple(e.clientX, e.clientY));
  }
});

// Automatic subtle ripples around floating spheres and avatar to simulate liquid movement
setInterval(() => {
  const shiroEl = document.getElementById('dec-shiro');
  const avatarEl = document.getElementById('hero-avatar');

  if (avatarEl) {
    const rect = avatarEl.getBoundingClientRect();
    ripples.push(new Ripple(rect.left + rect.width / 2, rect.top + rect.height / 2));
  }
  if (shiroEl && window.innerWidth > 900) {
    const rect = shiroEl.getBoundingClientRect();
    ripples.push(new Ripple(rect.left + rect.width / 2, rect.top + rect.height / 2));
  }
}, 3000);

// Animation Loop
function animateWater() {
  ctx.clearRect(0, 0, width, height);

  ripples = ripples.filter(ripple => {
    ripple.update();
    if (ripple.opacity > 0) {
      ripple.draw();
      return true;
    }
    return false;
  });

  requestAnimationFrame(animateWater);
}
animateWater();


// ==========================================================================
// 2. ĐIỀU HƯỚNG TABS & TIẾN TRÌNH KỸ NĂNG (TABS & ELEGANT LOADER)
// ==========================================================================
function switchTab(tabId) {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.remove('active');
  });

  // Highlight active nav item
  const activeBtn = Array.from(navItems).find(btn => btn.getAttribute('onclick').includes(tabId));
  if (activeBtn) activeBtn.classList.add('active');

  const panes = document.querySelectorAll('.tab-pane');
  panes.forEach(pane => {
    pane.classList.remove('active');
  });

  const activePane = document.getElementById(tabId);
  if (activePane) {
    activePane.classList.add('active');
    activePane.scrollTop = 0;
  }

  // Synthesize modern soft touch tone
  playSoftTouchSound();

  // Animate modern linear progress bars when entering Skills tab
  if (tabId === 'ky-nang') {
    const progressFills = document.querySelectorAll('.crayon-progress-fill');
    progressFills.forEach(fill => {
      const targetWidth = fill.style.width || '0%';
      fill.style.width = '0%';
      setTimeout(() => {
        fill.style.width = targetWidth;
      }, 100);
    });
  }
}


// ==========================================================================
// 3. TOAST NOTIFICATION CONTAINER (HIGH-END SPEECH ALTERNATIVE)
// ==========================================================================
const toastContainer = document.getElementById('toast-container');

function showToast(avatarEmoji, title, message) {
  // Clear any existing toasts to prevent cluttering
  const activeToasts = document.querySelectorAll('.glass-toast');
  activeToasts.forEach(t => {
    t.classList.add('hide');
    setTimeout(() => t.remove(), 400);
  });

  const toast = document.createElement('div');
  toast.className = 'glass-toast';
  
  toast.innerHTML = `
    <div class="toast-avatar">${avatarEmoji}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `;
  
  toastContainer.appendChild(toast);

  // Auto remove after 4.5 seconds
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4500);
}

// Character click handler (Easter Eggs)
function characterSpeak(charId) {
  let emoji = '🔮';
  let title = 'Hộp thoại';
  let message = '';

  if (charId === 'shiro') {
    emoji = '🐶';
    title = 'Bạch Tuyết Shiro';
    const quotes = [
      "Gâu gâu! Mình đang bơi trong bong bóng nước thủy tinh nè! 🐾",
      "Gâu! Chị Khánh Linh đạt IELTS 7.5 và HSK 5 siêu đỉnh luôn!",
      "Gâu gâu! Cậu có muốn thử bật nhạc ở góc dưới màn hình không?"
    ];
    message = quotes[Math.floor(Math.random() * quotes.length)];
  } else if (charId === 'buriburi') {
    emoji = '🐷';
    title = 'Buriburi Zaemon';
    const quotes = [
      "Ta là người hùng cứu thế! Quả cầu thủy tinh mờ này sang trọng ghê...",
      "Chữ ký của ta trị giá 10 tỷ yên, nhưng hôm nay miễn phí cho bạn đó!",
      "Hồ bơi nước ngọc bích này thật là đẳng cấp, ô hô hô!"
    ];
    message = quotes[Math.floor(Math.random() * quotes.length)];
  } else if (charId === 'action') {
    emoji = '🦸‍♂️';
    title = 'Action Kamen';
    const quotes = [
      "Oa ha ha ha! Sức mạnh chính nghĩa! Action Beam! 💥",
      "Khánh Linh là một cộng sự truyền thông vô cùng xuất sắc đấy!",
      "Hãy dũng cảm tiến về phía trước! Oa ha ha ha!"
    ];
    message = quotes[Math.floor(Math.random() * quotes.length)];
  }

  showToast(emoji, title, message);
  playSoftTouchSound();

  // Dynamic 3D spin on sphere
  const sphere = document.getElementById(`dec-${charId}`);
  if (sphere) {
    sphere.style.transform = 'scale(1.15) rotate(360deg)';
    ripples.push(new Ripple(
      sphere.getBoundingClientRect().left + 30,
      sphere.getBoundingClientRect().top + 30
    ));
    setTimeout(() => {
      sphere.style.transform = '';
    }, 600);
  }
}

// Welcome Toast on First Load
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    showToast(
      '👋', 
      'Nguyễn Khánh Linh', 
      'Chào mừng nhà tuyển dụng ghé thăm portfolio kính mờ cao cấp của mình! Hãy khám phá nhé!'
    );
  }, 1200);
});

// Click Avatar triggers sweet dynamic quote toast
const heroAvatar = document.getElementById('hero-avatar');
if (heroAvatar) {
  heroAvatar.addEventListener('click', () => {
    const quotes = [
      "Mình có thể thực tập cả mảng Marketing và Truyền thông Quốc tế đấy! 📈",
      "IELTS 7.5 và HSK 5 giúp mình tự tin làm việc trong môi trường đa quốc gia!",
      "Hãy nhấp vào nút 'Tải CV Bản Gốc' để lưu trữ thông tin đầy đủ nhất nhé! 📂",
      "Cảm ơn bạn đã ghé thăm hồ bơi thủy tinh của Linh! ✨🐳"
    ];
    showToast('✨', 'Khánh Linh chia sẻ', quotes[Math.floor(Math.random() * quotes.length)]);
    
    // Splash ripple effect at avatar center
    const rect = heroAvatar.getBoundingClientRect();
    ripples.push(new Ripple(rect.left + rect.width / 2, rect.top + rect.height / 2));
    playSoftTouchSound();
  });
}


// ==========================================================================
// 4. TRÌNH PHÁT NHẠC THỦY TINH TỐI GIẢN (GLASS WIDGET MUSIC CONTROLLER)
// ==========================================================================
const bgAudio = document.getElementById('bg-audio');
const btnPlay = document.getElementById('btn-music-play');
const btnMute = document.getElementById('btn-music-mute');
const playerState = document.getElementById('player-state');
const visualizer = document.getElementById('music-visualizer');
const musicBars = visualizer.querySelectorAll('.music-bar');

let isPlaying = false;

function toggleMusic() {
  if (!isPlaying) {
    bgAudio.play().then(() => {
      isPlaying = true;
      btnPlay.innerText = '⏸';
      playerState.innerText = 'Playing';
      playerState.style.color = '#38bdf8'; // light blue active
      
      // Animate visualizer bars
      musicBars.forEach(bar => bar.classList.add('active'));
    }).catch(err => {
      console.log('Audio autoplay blocked.', err);
      // Fallback
      alert('Nhấn OK để cho phép tớ phát bản nhạc nền thư giãn này nhé! 🎵✨');
      bgAudio.play();
      isPlaying = true;
      btnPlay.innerText = '⏸';
      playerState.innerText = 'Playing';
      playerState.style.color = '#38bdf8';
      musicBars.forEach(bar => bar.classList.add('active'));
    });
  } else {
    bgAudio.pause();
    isPlaying = false;
    btnPlay.innerText = '▶';
    playerState.innerText = 'Paused';
    playerState.style.color = 'rgba(255,255,255,0.6)';
    musicBars.forEach(bar => bar.classList.remove('active'));
  }
  playSoftTouchSound();
}

function toggleMute() {
  if (bgAudio.muted) {
    bgAudio.muted = false;
    btnMute.innerText = '🔊';
  } else {
    bgAudio.muted = true;
    btnMute.innerText = '🔇';
  }
  playSoftTouchSound();
}


// ==========================================================================
// 5. HIỆU ỨNG CON TRỎ CHUỘT BONG BÓNG LẤP LÁNH (ELEGANT CLICK SPLASH)
// ==========================================================================
window.addEventListener('click', (e) => {
  const target = e.target;
  if (target.closest('.nav-item') || target.closest('.player-btn-circle') || target.closest('.water-decorator') || target.closest('.btn-premium')) {
    return;
  }

  // Create elegant glowing ripple particle
  const splash = document.createElement('div');
  splash.className = 'cursor-splash';
  splash.style.left = `${e.clientX}px`;
  splash.style.top = `${e.clientY}px`;
  
  document.body.appendChild(splash);

  setTimeout(() => {
    splash.remove();
  }, 600);

  // Add water ripple source
  ripples.push(new Ripple(e.clientX, e.clientY));
});

// Synthesized clean high-end touch sine sound
function playSoftTouchSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.type = 'sine';
    
    // Sleek upward bell sweep
    osc.frequency.setValueAtTime(350, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.12);
    
    // Very quiet, gentle touch
    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.12);
  } catch (e) {
    console.log('Audio Context Blocked', e);
  }
}


// ==========================================================================
// 6. XỬ LÝ GỬI THƯ LIÊN HỆ (GLASS SUCCESS POPUP ENVELOPE)
// ==========================================================================
function handleFormSubmit(event) {
  event.preventDefault();
  
  const name = document.getElementById('user-name').value;
  const email = document.getElementById('user-email').value;

  // Synthesize success chime sound
  playSoftTouchSound();
  setTimeout(playSoftTouchSound, 80);
  setTimeout(playSoftTouchSound, 160);

  // Trigger celebration waves in the pool
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      ripples.push(new Ripple(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      ));
    }, i * 150);
  }

  // Create an ultra-premium glass success dialog
  const popup = document.createElement('div');
  popup.style.position = 'fixed';
  popup.style.top = '50%';
  popup.style.left = '50%';
  popup.style.transform = 'translate(-50%, -50%) scale(0.9)';
  popup.style.zIndex = '99999';
  popup.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
  popup.style.opacity = '0';
  
  popup.innerHTML = `
    <div class="glass-card" style="max-width: 440px; text-align: center; border-radius: 24px; padding: 3rem 2rem;">
      <span style="font-size: 3rem; display: block; margin-bottom: 1.2rem; filter: drop-shadow(0 4px 10px rgba(14,165,233,0.25));">✉️</span>
      <h3 class="glass-title" style="font-size: 1.6rem; margin-bottom: 12px; font-weight: 700;">Gửi Thông Tin Thành Công</h3>
      <p style="font-size: 0.98rem; line-height: 1.6; color: #475569; margin-bottom: 2rem;">
        Cảm ơn <strong>${name}</strong>! Lời nhắn của bạn đã được gửi thành công đến hòm thư của chị Khánh Linh. Chị ấy sẽ nhanh chóng liên hệ lại với bạn qua địa chỉ <strong>${email}</strong>.
      </p>
      <button class="btn-premium btn-primary" id="btn-popup-close" style="padding: 10px 24px; font-size: 0.95rem; font-weight: 600;">
        <span>Hoàn thành</span>
      </button>
    </div>
  `;
  
  document.body.appendChild(popup);
  
  // Fade in
  setTimeout(() => {
    popup.style.transform = 'translate(-50%, -50%) scale(1)';
    popup.style.opacity = '1';
  }, 50);

  // Close handler
  const closeBtn = popup.querySelector('#btn-popup-close');
  closeBtn.onclick = () => {
    playSoftTouchSound();
    popup.style.transform = 'translate(-50%, -50%) scale(0.9)';
    popup.style.opacity = '0';
    setTimeout(() => {
      popup.remove();
    }, 400);
    // Reset form
    document.querySelector('.letter-form').reset();
  };
}
