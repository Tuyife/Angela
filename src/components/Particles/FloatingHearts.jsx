import { useEffect, useRef } from 'react';
import styles from './FloatingHearts.module.css';

export default function FloatingHearts() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const hearts = [];
    const colors = [
      'rgba(244, 63, 94, 0.22)',
      'rgba(236, 72, 153, 0.18)',
      'rgba(253, 164, 175, 0.14)'
    ];

    class Heart {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 15 + 8;
        this.speed = Math.random() * 0.8 + 0.3;
        this.opacity = Math.random() * 0.6 + 0.1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.wobble = Math.random() * 2;
        this.wobbleSpeed = Math.random() * 0.02 + 0.005;
      }

      update() {
        this.y -= this.speed;
        this.wobble += this.wobbleSpeed;
        this.x += Math.sin(this.wobble) * 0.3;
        if (this.y < -20) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.beginPath();
        
        const d = this.size;
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-d / 2, -d / 2, -d, -d / 6, -d, d / 3);
        ctx.bezierCurveTo(-d, d, -d / 6, d * 1.5, 0, d * 2);
        ctx.bezierCurveTo(d / 6, d, d, d, d, d / 3);
        ctx.bezierCurveTo(d, -d / 6, d / 2, -d / 2, 0, 0);
        
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 40; i++) {
      hearts.push(new Heart());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hearts.forEach((heart) => {
        heart.update();
        heart.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}
