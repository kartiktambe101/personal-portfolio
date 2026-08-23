// ===== ANIMATED BACKGROUND =====
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

const dots = [];
for (let i = 0; i < 60; i++) {
  dots.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.3,
    sx: (Math.random() - 0.5) * 0.3,
    sy: (Math.random() - 0.5) * 0.3,
    c: Math.random() > 0.5 ? '191,0,255' : '255,45,155'
  });
}

function drawBg() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach(d => {
    d.x += d.sx; d.y += d.sy;
    if (d.x < 0 || d.x > canvas.width) d.sx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.sy *= -1;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${d.c},0.6)`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = `rgba(${d.c},0.8)`;
    ctx.fill();
  });
  dots.forEach((a, i) => {
    dots.slice(i + 1).forEach(b => {
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(191,0,255,${(1 - dist / 130) * 0.12})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });
  });
  requestAnimationFrame(drawBg);
}
drawBg();

// ===== TYPED ROLE =====
const roles = [
  'DevOps Engineer (in progress)',
  'Linux & Git Practitioner',
  'Cloud Infrastructure Learner',
  'Community Builder',
  'Problem Solver'
];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-role');

function typeRole() {
  const current = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 40 : 80);
}
typeRole();

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.borderBottomColor = window.scrollY > 50
    ? 'rgba(191,0,255,0.3)'
    : 'rgba(191,0,255,0.2)';
});

// ===== CONTACT =====
function sendMessage() {
  const btn = document.querySelector('.contact-btn');
  btn.textContent = 'MESSAGE SENT ✓';
  btn.style.background = 'linear-gradient(135deg, #00ff88, #00b4d8)';
  setTimeout(() => {
    btn.textContent = 'SEND MESSAGE →';
    btn.style.background = '';
  }, 3000);
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.project-card, .feature-card, .stat-card, .roadmap-item, .skill-item');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, i * 80);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObs.observe(el);
});
