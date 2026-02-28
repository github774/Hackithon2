import React, { useEffect, useRef } from 'react';

const GalaxyBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 200;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number = 0;
      y: number = 0;
      z: number = 0;
      size: number = 0;
      color: string = '';
      speed: number = 0;
      angle: number = 0;
      distance: number = 0;

      constructor() {
        this.reset();
      }

      reset() {
        this.distance = Math.random() * Math.max(canvas!.width, canvas!.height) * 0.6;
        this.angle = Math.random() * Math.PI * 2;
        this.z = Math.random() * 2 + 1;
        this.size = Math.random() * 2 + 0.5;
        this.speed = (Math.random() * 0.001 + 0.0005) * (this.distance / 100);
        
        const colors = ['#2dd4bf', '#a855f7', '#ec4899', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        this.updatePos();
      }

      updatePos() {
        this.x = canvas!.width / 2 + Math.cos(this.angle) * this.distance;
        this.y = canvas!.height / 2 + Math.sin(this.angle) * this.distance;
      }

      update() {
        this.angle += this.speed;
        this.updatePos();
        
        // Subtle drift
        this.distance -= 0.1;
        if (this.distance < 0) this.reset();
      }

      draw() {
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fillStyle = this.color;
        ctx!.globalAlpha = 0.5 + Math.sin(Date.now() * 0.001 + this.angle) * 0.3;
        ctx!.fill();
        
        if (this.size > 1.5) {
          ctx!.shadowBlur = 10;
          ctx!.shadowColor = this.color;
        } else {
          ctx!.shadowBlur = 0;
        }
      }
    }

    const init = () => {
      resize();
      particles = Array.from({ length: particleCount }, () => new Particle());
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 bg-[#020617]"
      style={{ filter: 'blur(0.5px)' }}
    />
  );
};

export default GalaxyBackground;
