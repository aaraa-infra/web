'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Seasonal activation window (inclusive, local browser calendar).
 * Currently configured for December 1 through January 31.
 */
export const SEASONAL_CONFIG = {
  startMonth: 12, // December (1-12)
  startDay: 1,
  endMonth: 1, // January (1-12)
  endDay: 31,
};

/**
 * Route prefixes where the snowfall overlay is suppressed.
 */
export const EXCLUDED_ROUTE_PREFIXES = ['/careers/admin'];

/**
 * Checks whether snowfall should be active for a given local Date.
 */
export function isSeasonalSnowActive(date = new Date(), config = SEASONAL_CONFIG) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const current = month * 100 + day;
  const start = config.startMonth * 100 + config.startDay;
  const end = config.endMonth * 100 + config.endDay;

  if (start <= end) {
    return current >= start && current <= end;
  }
  // Cross-year window (e.g., Dec 1 -> Jan 31)
  return current >= start || current <= end;
}

/**
 * Checks whether the current pathname is excluded from rendering snowfall.
 */
export function isExcludedRoute(pathname) {
  if (!pathname) return false;
  return EXCLUDED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function getTargetFlakeCount(width) {
  if (width < 768) {
    return Math.min(35, Math.max(25, Math.round(width / 13)));
  }
  return Math.min(80, Math.max(65, Math.round(width / 20)));
}

/**
 * Pre-renders a soft ice-white flake with a subtle slate-blue edge
 * so flakes read gracefully against both dark heroes and white sections.
 */
function createFlakeSprite(sizePx) {
  const spriteScale = 2;
  const pad = 4;
  const logicalDim = Math.ceil((sizePx + pad) * 2);
  const canvas = document.createElement('canvas');
  canvas.width = logicalDim * spriteScale;
  canvas.height = logicalDim * spriteScale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return { canvas, logicalDim };

  ctx.setTransform(spriteScale, 0, 0, spriteScale, 0, 0);

  const cx = logicalDim / 2;
  const cy = logicalDim / 2;

  // Soft outer slate-blue atmospheric halo for contrast on white surfaces
  const halo = ctx.createRadialGradient(cx, cy, sizePx * 0.25, cx, cy, sizePx + pad * 0.75);
  halo.addColorStop(0, 'rgba(248, 252, 255, 0.96)');
  halo.addColorStop(0.55, 'rgba(232, 242, 252, 0.85)');
  halo.addColorStop(0.8, 'rgba(134, 163, 194, 0.34)');
  halo.addColorStop(1, 'rgba(134, 163, 194, 0)');

  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, sizePx + pad * 0.75, 0, Math.PI * 2);
  ctx.fill();

  // Crisp ice-white inner core with delicate slate-blue rim
  ctx.beginPath();
  ctx.arc(cx, cy, sizePx, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(246, 251, 255, 0.94)';
  ctx.fill();
  ctx.lineWidth = 0.75;
  ctx.strokeStyle = 'rgba(122, 152, 186, 0.36)';
  ctx.stroke();

  return { canvas, logicalDim };
}

function createFlake(width, height, startAtTop = false) {
  // Depth factor: 0 (far/small/slow) -> 1 (near/medium/slightly faster)
  const depth = Math.random();
  const radius = 1.3 + depth * 2.1; // ~1.3px to 3.4px
  return {
    x: Math.random() * width,
    y: startAtTop ? -10 - Math.random() * 24 : Math.random() * height,
    radius,
    depth,
    speedY: 18 + depth * 32, // pixels per second (gentle fall)
    driftX: (Math.random() - 0.5) * 8, // gentle prevailing breeze
    swayAmp: 6 + depth * 12,
    swayFreq: 0.45 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    opacity: 0.42 + depth * 0.42, // 0.42 -> 0.84
    spriteIndex: depth < 0.34 ? 0 : depth < 0.72 ? 1 : 2,
  };
}

export default function SeasonalSnowfall() {
  const pathname = usePathname();
  const canvasRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateActive = () => {
      const active =
        isSeasonalSnowActive(new Date()) &&
        !isExcludedRoute(pathname) &&
        !motionQuery.matches;
      setShouldRender(active);
    };

    evaluateActive();

    const handleMotionChange = () => evaluateActive();
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionChange);
    }

    return () => {
      if (typeof motionQuery.removeEventListener === 'function') {
        motionQuery.removeEventListener('change', handleMotionChange);
      } else if (typeof motionQuery.removeListener === 'function') {
        motionQuery.removeListener(handleMotionChange);
      }
    };
  }, [pathname]);

  useEffect(() => {
    if (!shouldRender) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sprites = [
      createFlakeSprite(1.6),
      createFlakeSprite(2.4),
      createFlakeSprite(3.2),
    ];

    let flakes = [];
    let rafId = null;
    let lastTime = null;
    let elapsed = 0;
    let resizeTimer = null;

    const syncCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, false)
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, false));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const drawFrame = (timestamp) => {
      if (document.visibilityState === 'hidden') {
        rafId = null;
        lastTime = null;
        return;
      }

      if (lastTime === null) {
        lastTime = timestamp;
      }
      // Cap dt at 50ms to prevent sudden jumps after tab switches or lag
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        flake.y += flake.speedY * dt;
        const swayVelocity =
          Math.cos(flake.phase + elapsed * flake.swayFreq) *
          flake.swayAmp *
          flake.swayFreq;
        flake.x += (flake.driftX + swayVelocity) * dt;

        if (flake.y > height + 12) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 12) {
          flake.x = -10;
        } else if (flake.x < -12) {
          flake.x = width + 10;
        }

        const sprite = sprites[flake.spriteIndex];
        const drawSize = sprite.logicalDim;
        ctx.globalAlpha = flake.opacity;
        ctx.drawImage(
          sprite.canvas,
          flake.x - drawSize / 2,
          flake.y - drawSize / 2,
          drawSize,
          drawSize
        );
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startLoop = () => {
      if (rafId === null && document.visibilityState !== 'hidden') {
        lastTime = null;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = null;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        syncCanvasSize();
      }, 150);
    };

    syncCanvasSize();
    startLoop();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      stopLoop();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      id="aaraa-seasonal-snowfall"
      aria-hidden="true"
      data-seasonal-snow="active"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9000,
      }}
    />
  );
}
