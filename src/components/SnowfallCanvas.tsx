import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  swayAmplitude: number;
  swayFrequency: number;
  phase: number;
  opacity: number;
  depth: number;
}

interface SnowfallCanvasProps {
  active: boolean;
}

export function SnowfallCanvas({ active }: SnowfallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!active || prefersReducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakeCount = Math.min(115, Math.max(55, Math.floor((width * height) / 14500)));

    const createFlake = (initialRandomY = false): Snowflake => {
      const depth = Math.random(); // 0 = far, 1 = close
      const radius = 1 + depth * 2.9;
      return {
        x: Math.random() * width,
        y: initialRandomY ? Math.random() * height : -12 - Math.random() * 40,
        radius,
        speedY: 0.42 + depth * 1.15 + Math.random() * 0.25,
        speedX: -0.15 + Math.random() * 0.3,
        swayAmplitude: 0.35 + depth * 0.9,
        swayFrequency: 0.004 + Math.random() * 0.007,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.22 + depth * 0.58,
        depth,
      };
    };

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => createFlake(true));

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i];
        flake.y += flake.speedY;
        flake.x += flake.speedX + Math.sin(time * flake.swayFrequency + flake.phase) * flake.swayAmplitude * 0.45;

        if (flake.y > height + 16) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (flake.x > width + 20) {
          flake.x = -20;
        } else if (flake.x < -20) {
          flake.x = width + 20;
        }

        if (flake.depth > 0.72) {
          const gradient = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 2.6
          );
          gradient.addColorStop(0, `rgba(255, 250, 240, ${flake.opacity})`);
          gradient.addColorStop(0.45, `rgba(255, 245, 224, ${flake.opacity * 0.42})`);
          gradient.addColorStop(1, 'rgba(255, 245, 224, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(248, 244, 236, ${flake.opacity})`;
          ctx.beginPath();
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
