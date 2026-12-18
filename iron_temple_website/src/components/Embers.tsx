"use client";
/**
 * Forge embers rising through the hero: a single canvas behind the copy, pointer-events none.
 * Particles drift up with a little wobble, flicker and burn out; they lean away from the pointer.
 * Paused when the hero is offscreen or the tab is hidden. Nothing renders under reduced motion.
 */
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; hue: number; ph: number };

export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    if (reduced || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const host = cv.parentElement as HTMLElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let n = 0;
    const ps: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const spawn = (p?: P, anywhere = false): P => {
      const max = 4 + Math.random() * 6;
      const o = p ?? ({} as P);
      o.x = Math.random() * w;
      o.y = anywhere ? Math.random() * h : h + 10;
      o.vx = (Math.random() - 0.5) * 12;
      o.vy = -(22 + Math.random() * 55);
      o.r = 0.6 + Math.random() * 1.8;
      o.life = anywhere ? Math.random() * max : 0;
      o.max = max;
      o.hue = 352 + Math.random() * 30; // blood red → forge orange
      o.ph = Math.random() * 6.28;
      return o;
    };
    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      n = w < 768 ? 28 : 70;
      while (ps.length < n) ps.push(spawn(undefined, true));
      ps.length = n;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.life += dt;
        p.ph += dt * 3;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14400) {
          const f = (1 - d2 / 14400) * 160 * dt;
          const d = Math.sqrt(d2) || 1;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f * 0.5;
        }
        p.vx *= 0.985;
        p.x += (p.vx + Math.sin(p.ph) * 8) * dt;
        p.y += p.vy * dt;
        if (p.life > p.max || p.y < -10 || p.x < -20 || p.x > w + 20) {
          spawn(p);
          continue;
        }
        const k = p.life / p.max;
        const a = (k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85) * (0.55 + 0.45 * Math.sin(p.ph * 2.3));
        const rr = p.r * (1 - k * 0.5);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr * 5);
        g.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${a})`);
        g.addColorStop(0.3, `hsla(${p.hue}, 95%, 50%, ${a * 0.45})`);
        g.addColorStop(1, `hsla(${p.hue}, 90%, 40%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rr * 5, 0, 6.283);
        ctx.fill();
      }
    };
    const play = () => {
      if (raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(host);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => ((mouse.x = -9999), (mouse.y = -9999));
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    play();

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  if (reduced) return null;
  return <canvas ref={ref} className="hero-embers" aria-hidden />;
}
