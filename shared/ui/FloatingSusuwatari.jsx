"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SPRITE_CONFIGS = Object.freeze([
  {
    id: "susu-1",
    xRatio: 0.08,
    yPhase: 0.12,
    size: 20,
    fallSpeed: 28,
    swayAmp: 16,
    swayFreq: 0.85,
    spinSpeed: 24,
    opacity: 0.72,
  },
  {
    id: "susu-2",
    xRatio: 0.24,
    yPhase: 0.64,
    size: 28,
    fallSpeed: 24,
    swayAmp: 20,
    swayFreq: 0.7,
    spinSpeed: -19,
    opacity: 0.78,
  },
  {
    id: "susu-3",
    xRatio: 0.47,
    yPhase: 0.34,
    size: 16,
    fallSpeed: 32,
    swayAmp: 14,
    swayFreq: 0.95,
    spinSpeed: 28,
    opacity: 0.65,
  },
  {
    id: "susu-4",
    xRatio: 0.69,
    yPhase: 0.82,
    size: 24,
    fallSpeed: 26,
    swayAmp: 18,
    swayFreq: 0.78,
    spinSpeed: -22,
    opacity: 0.75,
  },
  {
    id: "susu-5",
    xRatio: 0.84,
    yPhase: 0.46,
    size: 30,
    fallSpeed: 22,
    swayAmp: 22,
    swayFreq: 0.65,
    spinSpeed: 17,
    opacity: 0.78,
  },
  {
    id: "susu-6",
    xRatio: 0.93,
    yPhase: 0.92,
    size: 18,
    fallSpeed: 30,
    swayAmp: 15,
    swayFreq: 0.9,
    spinSpeed: -26,
    opacity: 0.68,
  },
]);

const POINTER_HIT_PADDING = 26;
const BOUNCE_IMPULSE_X = 165;
const BOUNCE_IMPULSE_Y = 95;
const BOUNCE_COOLDOWN_SEC = 0.18;

export function FloatingSusuwatari() {
  const pathname = usePathname();
  const isDisabled = pathname === "/contact";
  const spriteRefs = useRef([]);

  useEffect(() => {
    if (isDisabled || typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const getDocHeight = () =>
      Math.max(document.documentElement.scrollHeight, window.innerHeight);

    const pointer = {
      active: false,
      clientX: -9999,
      clientY: -9999,
    };

    const handlePointerMove = (event) => {
      pointer.active = true;
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });

    const initialHeight = getDocHeight();
    const initialWidth = window.innerWidth;

    const particles = SPRITE_CONFIGS.map((cfg, index) => ({
      ...cfg,
      x: cfg.xRatio * initialWidth,
      y: cfg.yPhase * initialHeight,
      vx: 0,
      vy: cfg.fallSpeed,
      angle: index * 55,
      spinBoost: 0,
      phase: index * 1.7,
      cooldown: 0,
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const docHeight = getDocHeight();
      const viewportWidth = window.innerWidth;
      const pointerDocX = pointer.clientX + window.scrollX;
      const pointerDocY = pointer.clientY + window.scrollY;
      const timeSec = now / 1000;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const el = spriteRefs.current[i];
        if (!el) continue;

        if (p.cooldown > 0) {
          p.cooldown = Math.max(0, p.cooldown - dt);
        }

        // Smoothly settle velocity & spin boost back to calm leaf-fall speed
        p.vx *= Math.pow(0.18, dt);
        p.vy += (p.fallSpeed - p.vy) * Math.min(1, dt * 2.4);
        p.spinBoost *= Math.pow(0.22, dt);

        const swayVelX =
          Math.cos(timeSec * p.swayFreq + p.phase) * p.swayAmp * p.swayFreq;

        p.x += (p.vx + swayVelX) * dt;
        p.y += p.vy * dt;
        p.angle += (p.spinSpeed + p.spinBoost) * dt;

        // Pointer collision & playful bounce
        if (pointer.active && p.cooldown <= 0) {
          const half = p.size * 0.5;
          const dx = p.x + half - pointerDocX;
          const dy = p.y + half - pointerDocY;
          const dist = Math.hypot(dx, dy);
          const hitRadius = half + POINTER_HIT_PADDING;

          if (dist < hitRadius) {
            const nx = dist > 0.001 ? dx / dist : Math.cos(p.phase);
            const ny = dist > 0.001 ? dy / dist : -1;

            // Push slightly outside the cursor radius so it doesn't stick
            const overlap = hitRadius - dist;
            p.x += nx * overlap * 0.65;
            p.y += ny * overlap * 0.65;

            p.vx = nx * BOUNCE_IMPULSE_X + (nx >= 0 ? 35 : -35);
            p.vy = Math.min(ny * BOUNCE_IMPULSE_Y - 35, -30);
            p.spinBoost = (nx >= 0 ? 1 : -1) * 240;
            p.cooldown = BOUNCE_COOLDOWN_SEC;
          }
        }

        // Wrap around horizontally and vertically across full document height
        if (p.x < -p.size) p.x = viewportWidth + p.size * 0.5;
        if (p.x > viewportWidth + p.size) p.x = -p.size * 0.5;

        if (p.y > docHeight + p.size) {
          p.y = -p.size - 16;
          p.x = p.xRatio * viewportWidth;
          p.vx = 0;
          p.vy = p.fallSpeed;
        }

        // Soft fade-in at the top and fade-out at the bottom of the page
        const topFade = Math.max(0, Math.min(1, (p.y + p.size) / 90));
        const bottomFade = Math.max(
          0,
          Math.min(1, (docHeight + p.size - p.y) / 90)
        );
        const computedOpacity = p.opacity * Math.min(topFade, bottomFade);

        el.style.opacity = computedOpacity.toFixed(3);
        el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(
          1
        )}px, 0) rotate(${p.angle.toFixed(1)}deg)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [isDisabled]);

  if (isDisabled) return null;

  return (
    <div
      aria-hidden="true"
      className="susuwatari-layer pointer-events-none absolute inset-0 z-40 overflow-hidden"
    >
      {SPRITE_CONFIGS.map((sprite, index) => (
        <img
          key={sprite.id}
          ref={(node) => {
            spriteRefs.current[index] = node;
          }}
          src="/img/susuwatari.png"
          alt=""
          width={sprite.size}
          height={sprite.size}
          className="absolute left-0 top-0 block select-none object-contain opacity-0 will-change-transform drop-shadow-[0_2px_4px_rgba(31,54,45,0.28)]"
          style={{
            width: `${sprite.size}px`,
            height: `${sprite.size}px`,
          }}
        />
      ))}
    </div>
  );
}
