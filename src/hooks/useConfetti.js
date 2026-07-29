import { useCallback } from 'react';

const COLORS = ['#ff5fa2', '#D4AF37', '#f43f5e', '#fda4af', '#ec4899', '#ff6b9e'];

function createParticle(x, y) {
  const el = document.createElement('div');
  el.style.cssText = `
    position: fixed;
    width: ${6 + Math.random() * 8}px;
    height: ${6 + Math.random() * 8}px;
    background: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
    border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
    left: ${x}px;
    top: ${y}px;
    pointer-events: none;
    z-index: 9999;
    opacity: 1;
  `;
  document.body.appendChild(el);
  const angle = Math.random() * Math.PI * 2;
  const vel = 4 + Math.random() * 8;
  const vx = Math.cos(angle) * vel;
  let vy = Math.sin(angle) * vel - 4;
  let gravity = 0.15;
  let opacity = 1;
  const animate = () => {
    el.style.left = `${parseFloat(el.style.left) + vx}px`;
    el.style.top = `${parseFloat(el.style.top) + vy}px`;
    vy += gravity;
    gravity += 0.08;
    opacity -= 0.02;
    el.style.opacity = Math.max(0, opacity);
    el.style.transform = `rotate(${Math.random() * 360}deg)`;
    if (opacity > 0) requestAnimationFrame(animate);
    else el.remove();
  };
  requestAnimationFrame(animate);
}

function createHeartRain() {
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.textContent = '❤';
      el.style.cssText = `
        position: fixed;
        font-size: ${12 + Math.random() * 18}px;
        left: ${Math.random() * 100}vw;
        top: -30px;
        pointer-events: none;
        z-index: 9999;
        color: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
      `;
      document.body.appendChild(el);
      const fall = () => {
        const top = parseFloat(el.style.top);
        if (top > window.innerHeight + 20) { el.remove(); return; }
        el.style.top = `${top + 1 + Math.random() * 2}px`;
        el.style.left = `${parseFloat(el.style.left) + (Math.random() - 0.5) * 2}px`;
        el.style.opacity = Math.max(0, 1 - top / window.innerHeight);
        requestAnimationFrame(fall);
      };
      requestAnimationFrame(fall);
    }, i * 80);
  }
}

export default function useConfetti() {
  const firework = useCallback((x, y) => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => createParticle(x, y), i * 20);
    }
  }, []);

  const heartRain = useCallback(() => {
    createHeartRain();
  }, []);

  const burst = useCallback((x, y) => {
    for (let i = 0; i < 25; i++) {
      setTimeout(() => createParticle(x, y), i * 15);
    }
  }, []);

  return { firework, heartRain, burst };
}
