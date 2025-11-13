import { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let lines = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create glowing particles
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16, 185, 129, ${this.opacity})`;
        ctx.fill();
      }
    }

    // Create diagonal glowing lines
    class GlowLine {
      constructor() {
        this.x1 = Math.random() * canvas.width;
        this.y1 = Math.random() * canvas.height;
        this.length = Math.random() * 200 + 100;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.02 + 0.01;
        this.opacity = Math.random() * 0.2 + 0.05;
        this.width = Math.random() * 2 + 1;
      }

      update() {
        this.x1 += Math.cos(this.angle) * this.speed * 10;
        this.y1 += Math.sin(this.angle) * this.speed * 10;

        if (this.x1 < -100) this.x1 = canvas.width + 100;
        if (this.x1 > canvas.width + 100) this.x1 = -100;
        if (this.y1 < -100) this.y1 = canvas.height + 100;
        if (this.y1 > canvas.height + 100) this.y1 = -100;
      }

      draw() {
        const x2 = this.x1 + Math.cos(this.angle) * this.length;
        const y2 = this.y1 + Math.sin(this.angle) * this.length;

        const gradient = ctx.createLinearGradient(this.x1, this.y1, x2, y2);
        gradient.addColorStop(0, `rgba(16, 185, 129, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(20, 184, 166, ${this.opacity * 1.5})`);
        gradient.addColorStop(1, `rgba(6, 182, 212, ${this.opacity})`);

        ctx.beginPath();
        ctx.moveTo(this.x1, this.y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.width;
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(16, 185, 129, 0.6)';
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
    }

    // Initialize particles and lines
    for (let i = 0; i < 30; i++) {
      particles.push(new Particle());
    }

    for (let i = 0; i < 8; i++) {
      lines.push(new GlowLine());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw glowing lines
      lines.forEach(line => {
        line.update();
        line.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-20 dark:opacity-25"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default AnimatedBackground;

