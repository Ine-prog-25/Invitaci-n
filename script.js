// === 🎊 CONFETI DORADO ELEGANTE ===
const canvas = document.getElementById('confettiCanvas');
const ctx = canvas.getContext('2d');
let W, H, pieces = [];

function resize() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
window.addEventListener('resize', resize);
resize();

// 🎨 Tonos dorados y metálicos con más variedad
const colors = ['#f5c542', '#ffd700', '#fff3b0', '#e6e6e6', '#a44cc3'];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function makePieces() {
  pieces = [];
  for (let i = 0; i < 100; i++) {
    pieces.push({
      x: rand(0, W),
      y: rand(-H, 0),
      w: rand(5, 12),
      h: rand(6, 10),
      dx: rand(-0.6, 0.6),
      dy: rand(1, 2.8),
      rot: rand(0, Math.PI * 2),
      dr: rand(-0.03, 0.03),
      c: colors[Math.floor(rand(0, colors.length))]
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (const p of pieces) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();

    p.x += p.dx;
    p.y += p.dy;
    p.rot += p.dr;

    // Reinicia si cae fuera de pantalla
    if (p.y > H + 20) {
      p.y = -20;
      p.x = rand(0, W);
      p.dy = rand(1, 2.8);
    }
  }
  requestAnimationFrame(draw);
}

makePieces();
draw();

// === ✨ ANIMACIÓN DE ENTRADA SUAVE ===
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transition = 'opacity 1s ease, transform 1s ease';
    el.style.transitionDelay = `${i * 0.15}s`;
    el.style.opacity = 1;
    el.style.transform = 'none';
  });
});

// === 🎵 CONTROL DE MÚSICA ===
const btnMusica = document.getElementById('btnMusica');
const musica = document.getElementById('musica');
let reproduciendo = false;
const inicio = 12; // segundo desde el que querés que empiece

musica.addEventListener('loadedmetadata', () => {
  if (musica.duration > inicio) {
    musica.currentTime = inicio;
  }
});

btnMusica.addEventListener('click', () => {
  if (!reproduciendo) {
    musica.play();
    reproduciendo = true;
    btnMusica.textContent = '🎵';
    btnMusica.classList.add('active');
  } else {
    musica.pause();
    reproduciendo = false;
    btnMusica.textContent = '🔇';
    btnMusica.classList.remove('active');
  }
});

// 🔈 Reproducción automática al primer toque
document.body.addEventListener('click', function autoPlay() {
  musica.play().then(() => {
    reproduciendo = true;
    btnMusica.textContent = '🎵';
    btnMusica.classList.add('active');
    document.body.removeEventListener('click', autoPlay);
  }).catch(() => {});
});