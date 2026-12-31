import { useEffect, useRef, useState } from 'react';

interface HeartGateProps {
  onUnlock: () => void;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  alpha: number;
  decay: number;
  color: string;
  shape: 'heart' | 'spark';
}

function drawMiniHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(
    -size / 2,
    (size + topCurveHeight) / 2,
    0,
    (size + topCurveHeight) / 1.15,
    0,
    size
  );
  ctx.bezierCurveTo(
    0,
    (size + topCurveHeight) / 1.15,
    size / 2,
    (size + topCurveHeight) / 2,
    size / 2,
    topCurveHeight
  );
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function HeartGate({ onUnlock }: HeartGateProps) {
  const [progress, setProgress] = useState(0); // 0 to 1
  const [isHolding, setIsHolding] = useState(false);
  const [bursting, setBursting] = useState(false);
  const [exiting, setExiting] = useState(false);

  const progressRef = useRef(0);
  const isHoldingRef = useRef(false);
  const burstingRef = useRef(false);
  const lastTapAtRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heartButtonRef = useRef<HTMLButtonElement | null>(null);

  const triggerBurst = () => {
    if (burstingRef.current) return;
    burstingRef.current = true;
    isHoldingRef.current = false;
    setIsHolding(false);
    setProgress(1);
    setBursting(true);

    const canvas = burstCanvasRef.current;
    const button = heartButtonRef.current;

    if (canvas && button) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const rect = button.getBoundingClientRect();
        const originX = rect.left + rect.width / 2;
        const originY = rect.top + rect.height / 2;

        const palette = [
          '#ff4f6e',
          '#e02447',
          '#a81e33',
          '#ffd6df',
          '#f2c97c',
          '#fff6e8',
        ];

        const particles: BurstParticle[] = Array.from({ length: 78 }, (_, idx) => {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2.6 + Math.random() * 10.5;
          const isHeart = idx % 3 !== 0;
          return {
            x: originX + (Math.random() - 0.5) * 18,
            y: originY + (Math.random() - 0.5) * 18,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2.2,
            size: isHeart ? 9 + Math.random() * 16 : 2 + Math.random() * 4,
            rotation: (Math.random() - 0.5) * 0.9,
            vRot: (Math.random() - 0.5) * 0.08,
            alpha: 1,
            decay: 0.0085 + Math.random() * 0.011,
            color: palette[idx % palette.length],
            shape: isHeart ? 'heart' : 'spark',
          };
        });

        let burstRaf = 0;
        const animateBurst = () => {
          ctx.clearRect(0, 0, width, height);
          let alive = 0;

          for (const p of particles) {
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.975;
            p.vy = p.vy * 0.975 + 0.14;
            p.rotation += p.vRot;
            p.alpha -= p.decay;

            if (p.alpha <= 0) continue;
            alive += 1;

            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;
            if (p.shape === 'heart') {
              drawMiniHeart(ctx, p.x, p.y - p.size * 0.5, p.size, p.rotation);
            } else {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          ctx.globalAlpha = 1;
          if (alive > 0) {
            burstRaf = window.requestAnimationFrame(animateBurst);
          } else {
            ctx.clearRect(0, 0, width, height);
          }
        };

        burstRaf = window.requestAnimationFrame(animateBurst);
      }
    }

    window.setTimeout(() => {
      setExiting(true);
    }, 950);

    window.setTimeout(() => {
      onUnlock();
    }, 1500);
  };

  useEffect(() => {
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!burstingRef.current) {
        if (isHoldingRef.current) {
          progressRef.current = Math.min(1, progressRef.current + dt * 0.44);
          setProgress(progressRef.current);
          if (progressRef.current >= 1) {
            triggerBurst();
          }
        } else if (progressRef.current > 0) {
          const sinceTap = now - lastTapAtRef.current;
          if (sinceTap > 260) {
            progressRef.current = Math.max(0, progressRef.current - dt * 0.28);
            setProgress(progressRef.current);
          }
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePressStart = () => {
    if (burstingRef.current) return;
    isHoldingRef.current = true;
    setIsHolding(true);
    lastTapAtRef.current = performance.now();
    // Reward single taps / squeezes with a soft immediate pulse
    progressRef.current = Math.min(1, progressRef.current + 0.08);
    setProgress(progressRef.current);
    if (progressRef.current >= 1) {
      triggerBurst();
    }
  };

  const handlePressEnd = () => {
    if (!isHoldingRef.current) return;
    isHoldingRef.current = false;
    setIsHolding(false);
    lastTapAtRef.current = performance.now();
  };

  const getHintText = () => {
    if (bursting) return 'I knew it 🤍';
    if (progress < 0.03) return 'Press and hold the heart';
    if (progress < 0.3) return 'Keep squeezing…';
    if (progress < 0.58) return 'More than that…';
    if (progress < 0.84) return 'So much more…';
    return 'Almost bursting…';
  };

  const ringRadius = 92;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress);

  // Heart physically compresses as you squeeze, swelling right near burst
  const squeezeScale = bursting
    ? 1.5
    : isHolding
      ? 0.9 + progress * 0.28
      : 1 + progress * 0.09;

  return (
    <section
      aria-label="Love question"
      className={`relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-10 text-center transition-opacity duration-500 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Fullscreen Burst Particle Layer */}
      <canvas
        ref={burstCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 h-full w-full"
      />

      <div className="flex w-full max-w-xl flex-col items-center">
        <h1
          className={`font-editorial text-balance text-[34px] leading-tight font-medium tracking-tight text-[#f8f4ec] transition-all duration-500 sm:text-5xl md:text-6xl ${
            bursting ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          How much do you love me?
        </h1>

        <div className="relative mt-10 flex h-[220px] w-[220px] items-center justify-center sm:mt-12 sm:h-[244px] sm:w-[244px]">
          {/* Ambient glow that blossoms as you squeeze */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full blur-3xl transition-transform duration-150"
            style={{
              background:
                'radial-gradient(circle, rgba(224, 36, 71, 0.58) 0%, rgba(214, 177, 109, 0.28) 45%, transparent 72%)',
              opacity: 0.35 + progress * 0.65,
              transform: `scale(${0.85 + progress * 0.72})`,
            }}
          />

          {/* Shockwave ring on burst */}
          {bursting && (
            <div
              aria-hidden="true"
              className="heart-burst-ring pointer-events-none absolute h-36 w-36 rounded-full border-2 border-[#f2c97c]"
            />
          )}

          {/* Delicate circular progress halo */}
          <svg
            viewBox="0 0 212 212"
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full -rotate-90 transition-opacity duration-300 ${
              bursting ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <circle
              cx="106"
              cy="106"
              r={ringRadius}
              fill="none"
              stroke="rgba(248, 244, 236, 0.14)"
              strokeWidth="1.5"
            />
            <circle
              cx="106"
              cy="106"
              r={ringRadius}
              fill="none"
              stroke="url(#heartRingGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              style={{ transition: 'stroke-dashoffset 60ms linear' }}
            />
            <defs>
              <linearGradient id="heartRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff6b85" />
                <stop offset="100%" stopColor="#f2c97c" />
              </linearGradient>
            </defs>
          </svg>

          {/* Interactive Squeezable Heart Button */}
          <button
            ref={heartButtonRef}
            type="button"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              handlePressStart();
            }}
            onPointerUp={handlePressEnd}
            onPointerCancel={handlePressEnd}
            onKeyDown={(e) => {
              if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                e.preventDefault();
                handlePressStart();
              }
            }}
            onKeyUp={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                handlePressEnd();
              }
            }}
            aria-label="Press and hold the heart to unlock the letter"
            style={{
              WebkitTapHighlightColor: 'transparent',
              touchAction: 'none',
            }}
            className="relative z-10 flex h-36 w-36 cursor-pointer select-none items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#d6b16d] sm:h-40 sm:w-40"
          >
            <div
              className={`transition-all ${
                bursting
                  ? 'scale-150 opacity-0 duration-300'
                  : 'duration-100 ease-out'
              } ${!bursting && progress === 0 && !isHolding ? 'heart-idle' : ''}`}
              style={{
                transform: bursting ? 'scale(1.65)' : `scale(${squeezeScale})`,
              }}
            >
              <div className={progress > 0.52 && isHolding && !bursting ? 'heart-tremble' : ''}>
                <svg
                  viewBox="0 0 120 110"
                  className="h-28 w-32 drop-shadow-[0_14px_34px_rgba(224,36,71,0.58)] sm:h-32 sm:w-36"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="velvetHeart" cx="35%" cy="28%" r="72%">
                      <stop offset="0%" stopColor={progress > 0.65 ? '#ff99aa' : '#ff6b81'} />
                      <stop offset="38%" stopColor="#d92646" />
                      <stop offset="78%" stopColor="#8d1729" />
                      <stop offset="100%" stopColor="#560d18" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M60 100 C60 100 11 69 11 36 C11 19 24 8 39 8 C49 8 56 14 60 22 C64 14 71 8 81 8 C96 8 109 19 109 36 C109 69 60 100 60 100 Z"
                    fill="url(#velvetHeart)"
                    stroke="rgba(255, 224, 185, 0.35)"
                    strokeWidth="1.2"
                  />
                  {/* Soft specular highlight */}
                  <ellipse
                    cx="37"
                    cy="30"
                    rx="10"
                    ry="5.5"
                    transform="rotate(-28 37 30)"
                    fill="rgba(255, 240, 242, 0.32)"
                  />
                </svg>
              </div>
            </div>
          </button>
        </div>

        <p
          className={`font-editorial mt-7 text-xl italic transition-all duration-300 sm:text-2xl ${
            bursting ? 'text-[#f8f4ec] scale-110' : 'text-[#e8dfd0]/90'
          }`}
        >
          {getHintText()}
        </p>
      </div>
    </section>
  );
}
