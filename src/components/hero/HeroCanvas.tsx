import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface ParticleNode {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  isAccent: boolean;
  size: number;
}

/**
 * Subtle warm-cream interactive canvas backdrop matching Nova's soft studio aesthetic.
 */
export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, active: false };

    let nodes: ParticleNode[] = [];

    const initNodes = () => {
      nodes = [];
      const spacing = width < 768 ? 110 : 128;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          nodes.push({
            x,
            y,
            baseX: x,
            baseY: y,
            vx: 0,
            vy: 0,
            isAccent: (r + c) % 6 === 0,
            size: (r + c) % 5 === 0 ? 2 : 1.3,
          });
        }
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect?.width || window.innerWidth;
      height = rect?.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active && !prefersReduced) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        grad.addColorStop(0, 'rgba(185, 139, 110, 0.11)');
        grad.addColorStop(0.5, 'rgba(244, 240, 233, 0.25)');
        grad.addColorStop(1, 'rgba(255, 253, 249, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const influenceRadius = 175;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (pointer.active && !prefersReduced) {
          const dx = n.baseX - pointer.x;
          const dy = n.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius && dist > 0.001) {
            const force = (1 - dist / influenceRadius) * 16;
            n.vx += ((dx / dist) * force - (n.x - n.baseX)) * 0.14;
            n.vy += ((dy / dist) * force - (n.y - n.baseY)) * 0.14;
          } else {
            n.vx += (n.baseX - n.x) * 0.08;
            n.vy += (n.baseY - n.y) * 0.08;
          }
          n.vx *= 0.78;
          n.vy *= 0.78;
          n.x += n.vx;
          n.y += n.vy;
        }

        const nearPointer =
          pointer.active && Math.hypot(n.x - pointer.x, n.y - pointer.y) < influenceRadius;

        ctx.beginPath();
        ctx.arc(n.x, n.y, nearPointer ? n.size * 1.45 : n.size, 0, Math.PI * 2);
        if (n.isAccent || nearPointer) {
          ctx.fillStyle = nearPointer
            ? 'rgba(185, 139, 110, 0.65)'
            : 'rgba(185, 139, 110, 0.26)';
        } else {
          ctx.fillStyle = 'rgba(185, 174, 162, 0.28)';
        }
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
