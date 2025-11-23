'use client';
import { useEffect, useRef, useState } from 'react';
import { EmotionType } from '../types';

interface AnimatedBackgroundProps {
  type: EmotionType;
}

interface MousePos {
  x: number;
  y: number;
}

// 3D Canvas-based animation components
const Canvas3D = ({ type }: { type: EmotionType }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef<MousePos>({ x: 0, y: 0 });
  const isPressed = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationFrameId: number;
    let time = 0;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = () => {
      isPressed.current = true;
    };

    const handleMouseUp = () => {
      isPressed.current = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      mousePos.current = { x: touch.clientX, y: touch.clientY };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchstart', handleMouseDown);
    window.addEventListener('touchend', handleMouseUp);

    // Frisson: Eerie floating orbs with 3D depth and mouse repulsion
    if (type === 'frisson') {
      const particles: Array<{
        x: number;
        y: number;
        z: number;
        vx: number;
        vy: number;
        vz: number;
        size: number;
      }> = [];

      for (let i = 0; i < 15; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 200 - 100,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          vz: (Math.random() - 0.5) * 0.3,
          size: 20 + Math.random() * 40,
        });
      }

      const animate = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;

          // Mouse interaction - repulsion
          const dx = p.x - mousePos.current.x;
          const dy = p.y - mousePos.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const angle = Math.atan2(dy, dx);
            p.vx += Math.cos(angle) * 0.3;
            p.vy += Math.sin(angle) * 0.3;
          }

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
          if (p.z < -100 || p.z > 100) p.vz *= -1;

          const scale = (p.z + 100) / 200;
          const opacity = 0.1 + scale * 0.15;

          ctx.fillStyle = `rgba(148, 163, 184, ${opacity})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, (p.size * scale) / 2, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(203, 213, 225, ${opacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        time++;
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();
    }
    // Rire: Explosive particles bursting outward with mouse interaction
    else if (type === 'rire') {
      const particles: Array<{
        x: number;
        y: number;
        vx: number;
        vy: number;
        life: number;
        color: string;
        rotation: number;
        rotationSpeed: number;
      }> = [];

      const spawnParticles = (x?: number, y?: number) => {
        const centerX = x ?? canvas.width / 2;
        const centerY = y ?? canvas.height / 2;
        const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF', '#FF8B94', '#FFD3B6', '#95E1D3'];

        for (let i = 0; i < 12; i++) {
          const angle = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
          const speed = 2 + Math.random() * 4;

          particles.push({
            x: centerX,
            y: centerY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.3,
          });
        }
      };

      // Spawn particles automatically and on mouse movement
      let lastSpawn = 0;
      const handleMouseMoveLocal = (e: MouseEvent) => {
        if (time - lastSpawn > 8 && isPressed.current) {
          spawnParticles(e.clientX, e.clientY);
          lastSpawn = time;
        }
      };

      canvas.addEventListener('mousemove', handleMouseMoveLocal);

      const animate = () => {
        ctx.fillStyle = 'rgba(253, 230, 138, 0.01)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (time % 25 === 0) spawnParticles();

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];

          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.08; // gravity
          p.life -= 0.012;
          p.rotation += p.rotationSpeed;

          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.life * 0.8;
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-7, -7, 14, 14);
          ctx.restore();
        }

        time++;
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();
    }
    // Surprise: Expanding rings and energy bursts - click to create waves!
    else if (type === 'surprise') {
      const waves: Array<{ x: number; y: number; r: number; maxR: number }> = [];
      let lastWave = 0;

      const handleClick = (e: MouseEvent) => {
        waves.push({ x: e.clientX, y: e.clientY, r: 0, maxR: 250 });
      };

      canvas.addEventListener('click', handleClick);

      const animate = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.02)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2 + Math.sin(time * 0.02) * 50;
        const centerY = canvas.height / 2 + Math.cos(time * 0.02) * 50;

        if (time - lastWave > 30) {
          waves.push({ x: centerX, y: centerY, r: 0, maxR: 300 });
          lastWave = time;
        }

        waves.forEach((wave, i) => {
          wave.r += 4;

          const opacity = Math.max(0, 1 - wave.r / wave.maxR);
          ctx.strokeStyle = `rgba(236, 72, 153, ${opacity * 0.6})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2);
          ctx.stroke();

          if (wave.r > wave.maxR) {
            waves.splice(i, 1);
          }
        });

        // Add sparkling points
        for (let i = 0; i < 5; i++) {
          const angle = (time * 0.05 + i * (Math.PI * 2 / 5)) % (Math.PI * 2);
          const x = centerX + Math.cos(angle) * 100;
          const y = centerY + Math.sin(angle) * 100;

          ctx.fillStyle = `rgba(255, 215, 0, ${0.5 + Math.sin(time * 0.1 + i) * 0.3})`;
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        }

        time++;
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      // Cleanup function will be added at the end
    }
    // Curiosité: Rotating geometric patterns
    else if (type === 'curiosite') {
      const animate = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.01)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Draw multiple rotating polygons
        for (let layer = 0; layer < 4; layer++) {
          ctx.save();
          ctx.translate(centerX, centerY);
          ctx.rotate((time * 0.005 + layer * Math.PI / 2) * (layer % 2 === 0 ? 1 : -1));

          const sides = 6 + layer;
          const radius = 50 + layer * 60;
          const opacity = 0.2 - layer * 0.03;

          ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
          ctx.lineWidth = 2;
          ctx.beginPath();

          for (let i = 0; i < sides; i++) {
            const angle = (i / sides) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();

          ctx.restore();
        }

        time++;
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();
    }
    // Nostalgie: Floating dust particles with sepia tone
    else if (type === 'nostalgie') {
      const particles: Array<{
        x: number;
        y: number;
        y0: number;
        vx: number;
        size: number;
      }> = [];

      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y0: Math.random() * canvas.height,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 3 + 1,
        });
      }

      const animate = () => {
        ctx.fillStyle = 'rgba(139, 90, 43, 0.02)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          p.x += p.vx;
          p.y = p.y0 + Math.sin((time + p.x) * 0.01) * 50;

          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;

          ctx.fillStyle = `rgba(210, 180, 140, ${0.3 + Math.sin(time * 0.02 + p.x) * 0.2})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });

        time++;
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();
    }
    // Jour: Dynamic gradient shifts with light particles
    else if (type === 'jour') {
      const particles: Array<{
        x: number;
        y: number;
        vx: number;
        vy: number;
        life: number;
      }> = [];

      const spawnParticles = () => {
        for (let i = 0; i < 3; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 1,
            vy: (Math.random() - 0.5) * 1,
            life: 1,
          });
        }
      };

      if (time % 20 === 0) spawnParticles();

      const animate = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.01)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, i) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.01;

          if (p.life <= 0) {
            particles.splice(i, 1);
            return;
          }

          ctx.fillStyle = `rgba(255, 255, 255, ${p.life * 0.3})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3 + p.life * 2, 0, Math.PI * 2);
          ctx.fill();
        });

        time++;
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleMouseDown);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [type]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-auto cursor-grab active:cursor-grabbing"
      style={{ touchAction: 'none' }}
    />
  );
};

export default function AnimatedBackground({ type }: AnimatedBackgroundProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      <Canvas3D type={type} />
    </div>
  );
}
