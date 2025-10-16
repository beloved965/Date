const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');

function createConfettiBurst(count = 32) {
  const colors = ['#ffd4d4', '#ffd1e6', '#bce7ff', '#a3ff3c', '#fff4b1', '#c7d3ff'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.left = (window.innerWidth / 2 - 40 + (Math.random() - 0.5) * 200) + 'px';
    el.style.top = (window.innerHeight / 2 - 40 + (Math.random() - 0.5) * 120) + 'px';
    const rot = Math.random() * 360;
    el.style.transform = `rotate(${rot}deg)`;
    document.body.appendChild(el);

    const dx = (Math.random() - 0.5) * 800;
    const dy = 800 + Math.random() * 300;
    const duration = 1200 + Math.random() * 900;
    el.animate(
      [
        { transform: `translate(0px,0px) rotate(${rot}deg)`, opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) rotate(${rot + 720}deg)`, opacity: 0 }
      ],
      { duration, easing: 'cubic-bezier(.2,.8,.2,1)' }
    );
    setTimeout(() => el.remove(), duration + 50);
  }
}

function createFloatingHearts(count = 10) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-40px';
    heart.style.fontSize = 20 + Math.random() * 20 + 'px';
    heart.style.opacity = 0.8;
    heart.style.zIndex = 9999;
    document.body.appendChild(heart);

    const rise = heart.animate(
      [
        { transform: 'translateY(0) scale(1)', opacity: 1 },
        { transform: `translateY(-120vh) scale(${0.5 + Math.random()})`, opacity: 0 }
      ],
      { duration: 4000 + Math.random() * 2000, easing: 'ease-out' }
    );

    rise.onfinish = () => heart.remove();
  }
}

yesBtn.addEventListener('click', () => {
  message.textContent = "Yay! ❤️ I can't wait! Where do you want to go, princess? ❤️";
  yesBtn.disabled = true;
  noBtn.disabled = true;
  yesBtn.style.transform = 'scale(0.98)';
  createConfettiBurst(40);
  createFloatingHearts(20); // 💖 floating hearts
});

noBtn.addEventListener('click', () => {
  const apologies = [
    "No worries — I understand 😢",
    "Okay! Maybe another time 😭",
    "Aww… that makes me sad 😔💔"
  ];
  message.textContent = apologies[Math.floor(Math.random() * apologies.length)];
  
  // gentle shake effect
  noBtn.animate(
    [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-8px)' },
      { transform: 'translateX(8px)' },
      { transform: 'translateX(0)' }
    ],
    { duration: 420, iterations: 1 }
  );

  // small crying emoji floating up 😢
  const cry = document.createElement('div');
  cry.textContent = '😢';
  cry.style.position = 'fixed';
  cry.style.left = (noBtn.getBoundingClientRect().left + noBtn.offsetWidth / 2) + 'px';
  cry.style.top = (noBtn.getBoundingClientRect().top - 10) + 'px';
  cry.style.fontSize = '2rem';
  cry.style.zIndex = 9999;
  document.body.appendChild(cry);

  cry.animate(
    [
      { transform: 'translateY(0)', opacity: 1 },
      { transform: 'translateY(-80px)', opacity: 0 }
    ],
    { duration: 1500, easing: 'ease-out' }
  ).onfinish = () => cry.remove();
});

window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'y') yesBtn.click();
  if (e.key.toLowerCase() === 'n') noBtn.click();
});

let idleTimer = setTimeout(() => {
  message.textContent = 'Tap a button to answer — I’m excited either way. 😊';
}, 7000);

['click', 'mousemove', 'keydown', 'touchstart'].forEach(ev =>
  window.addEventListener(ev, () => clearTimeout(idleTimer))
);
