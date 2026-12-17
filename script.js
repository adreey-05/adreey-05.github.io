const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();


// Cosmic starfield: layered stars, gentle twinkle and occasional shooting stars.
(() => {
  const canvas = document.getElementById('galaxyCanvas');
  const ctx = canvas?.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canvas || !ctx || reduced) return;

  let w = 0, h = 0, stars = [], meteors = [], raf = 0;
  const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5);

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    const scale = dpr();
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    const count = Math.min(190, Math.max(75, Math.round((w * h) / 8500)));
    stars = Array.from({length: count}, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: Math.random() * 1.25 + .25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * .018 + .004,
      tint: Math.random() > .82 ? '112, 210, 224' : '224, 225, 255'
    }));
  }

  function addMeteor() {
    if (meteors.length < 2 && Math.random() < .012) {
      const startX = Math.random() * w * .9 + w * .05;
      const startY = Math.random() * h * .35;
      meteors.push({x:startX,y:startY,vx:-4-Math.random()*3,vy:2+Math.random()*2,life:0,max:34+Math.random()*18});
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    stars.forEach(s => {
      s.phase += s.speed;
      const alpha = .22 + (Math.sin(s.phase) + 1) * .27;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.tint},${alpha})`;
      ctx.fill();
    });

    addMeteor();
    meteors = meteors.filter(m => m.life < m.max);
    meteors.forEach(m => {
      m.x += m.vx; m.y += m.vy; m.life++;
      const fade = 1 - m.life / m.max;
      const tail = 70;
      const gradient = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail / 5, m.y - m.vy * tail / 5);
      gradient.addColorStop(0, `rgba(207,224,255,${fade * .8})`);
      gradient.addColorStop(1, 'rgba(143,119,255,0)');
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(m.x - m.vx * tail / 5, m.y - m.vy * tail / 5);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    });

    raf = requestAnimationFrame(draw);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else draw();
  });
  window.addEventListener('resize', resize, {passive:true});
  resize();
  draw();
})();


// Restored cursor glow and luminous pointer dot (desktop / trackpad).
(() => {
  const glow = document.getElementById('cursorGlow');
  const dot = document.getElementById('cursorDot');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!glow || !dot || !finePointer || reduced) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let glowX = targetX, glowY = targetY;
  let frame = 0;

  window.addEventListener('pointermove', event => {
    targetX = event.clientX;
    targetY = event.clientY;
    dot.style.left = `${targetX}px`;
    dot.style.top = `${targetY}px`;
  }, { passive: true });

  function animateCursor() {
    glowX += (targetX - glowX) * .12;
    glowY += (targetY - glowY) * .12;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    frame = requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else animateCursor();
  });

  document.querySelectorAll('a, button, .career-card, .future-card, .evidence-card').forEach(el => {
    el.addEventListener('pointerenter', () => {
      glow.style.width = '370px';
      glow.style.height = '370px';
      dot.style.transform = 'translate(-50%,-50%) scale(1.8)';
    });
    el.addEventListener('pointerleave', () => {
      glow.style.width = '300px';
      glow.style.height = '300px';
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
})();


// Text interaction: nearby letters gently move away from the pointer.
(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  const selectors = [
    '.hero h1', '.section-heading h2', 'h3', '.nav-links a',
    '.header-cta', '.button', '.text-link', '.profile-name',
    '.profile-role', '.eyebrow', '.career-number', '.future-index'
  ].join(',');

  const targets = [...document.querySelectorAll(selectors)];
  const letters = [];

  // Wrap text characters without changing the original wording or markup.
  targets.forEach(el => {
    if (el.dataset.textMotionReady) return;
    el.dataset.textMotionReady = 'true';

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.trim()) nodes.push(walker.currentNode);
    }

    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      [...node.nodeValue].forEach(char => {
        const span = document.createElement('span');
        span.className = 'cursor-letter';
        span.textContent = char;
        if (char === ' ') span.classList.add('letter-space');
        fragment.appendChild(span);
        letters.push(span);
      });
      node.parentNode.replaceChild(fragment, node);
    });
  });

  let pointerX = -1000, pointerY = -1000, raf = 0;
  const radius = 72;

  function updateLetters() {
    letters.forEach(letter => {
      const rect = letter.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - pointerX;
      const dy = cy - pointerY;
      const distance = Math.hypot(dx, dy);

      if (distance < radius && distance > 0) {
        const strength = (1 - distance / radius) * 7;
        const x = (dx / distance) * strength;
        const y = (dy / distance) * strength;
        letter.style.transform = `translate(${x}px, ${y}px)`;
        letter.classList.add('letter-active');
      } else {
        letter.style.transform = '';
        letter.classList.remove('letter-active');
      }
    });
    raf = 0;
  }

  window.addEventListener('pointermove', event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!raf) raf = requestAnimationFrame(updateLetters);
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointerX = -1000;
    pointerY = -1000;
    if (!raf) raf = requestAnimationFrame(updateLetters);
  });
})();
