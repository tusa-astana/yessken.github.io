import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ConfettiService {
  createConfetti(x: number, y: number, count: number = 30): void {
    if (typeof window === 'undefined') return;

    const colors = ['#ff6b35', '#f7931e', '#ffc107', '#ff9800', '#ff5722', '#ff1744'];
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '9999';
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const confetti = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 8 + 4;
      const duration = Math.random() * 1500 + 1000;
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const velocity = Math.random() * 6 + 4;

      confetti.style.position = 'fixed';
      confetti.style.left = x + 'px';
      confetti.style.top = y + 'px';
      confetti.style.width = size + 'px';
      confetti.style.height = size + 'px';
      confetti.style.backgroundColor = color;
      confetti.style.borderRadius = '50%';
      confetti.style.pointerEvents = 'none';
      confetti.style.boxShadow = `0 0 ${size}px ${color}`;

      container.appendChild(confetti);

      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity - 2;

      let posX = x;
      let posY = y;
      let velY = vy;
      const startTime = Date.now();
      const gravity = 0.3;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
          confetti.remove();
          if (container.children.length === 0) container.remove();
          return;
        }

        posX += vx;
        velY += gravity;
        posY += velY;

        confetti.style.left = posX + 'px';
        confetti.style.top = posY + 'px';
        confetti.style.opacity = String(1 - progress);
        confetti.style.transform = `rotate(${progress * 360}deg) scale(${1 - progress * 0.3})`;

        requestAnimationFrame(animate);
      };

      animate();
    }
  }

  createParticles(x: number, y: number, emoji: string = '✨', count: number = 20): void {
    if (typeof window === 'undefined') return;

    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '9998';
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const distance = Math.random() * 100 + 50;
      const size = Math.random() * 20 + 10;
      const duration = Math.random() * 1000 + 1000;

      particle.textContent = emoji;
      particle.style.position = 'fixed';
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.fontSize = size + 'px';
      particle.style.pointerEvents = 'none';
      particle.style.filter = 'drop-shadow(0 0 10px rgba(255, 107, 53, 0.8))';

      container.appendChild(particle);

      const finalX = x + Math.cos(angle) * distance;
      const finalY = y + Math.sin(angle) * distance;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const currentX = x + (finalX - x) * progress;
        const currentY = y + (finalY - y) * progress;

        particle.style.left = currentX + 'px';
        particle.style.top = currentY + 'px';
        particle.style.opacity = String(1 - progress);
        particle.style.transform = `scale(${1 + progress * 0.5})`;

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          particle.remove();
          if (container.children.length === 0) container.remove();
        }
      };

      animate();
    }
  }
}
