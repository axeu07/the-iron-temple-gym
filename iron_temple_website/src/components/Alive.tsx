"use client";
/**
 * Small page-wide signs of life, mounted once in layout.tsx (no markup, no layout change):
 *  - spark burst from every red (.btn-blood) button press: one fixed canvas, only drawn while sparks live
 *  - marquee bands react to scroll: they rush with scroll speed and run backwards when you scroll up
 *    (Web Animations playbackRate on the existing CSS animation, eased on GSAP's ticker)
 * All off under reduced motion.
 */
import { useEffect } from "react";
import { gsap } from "@/lib/motion";
import { scrollVelocity } from "@/lib/velocity";

type S = { x: number; y: number; vx: number; vy: number; life: number; max: number; hue: number };

export default function Alive() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // ── click sparks ──
    const cv = document.createElement("canvas");
    cv.className = "fx-sparks";
    cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      cv.width = Math.round(innerWidth * dpr);
      cv.height = Math.round(innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener("resize", size);
    const sparks: S[] = [];
    let running = false;
    const draw = () => {
      const dt = gsap.ticker.deltaRatio() / 60;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.max) {
          sparks.splice(i, 1);
          continue;
        }
        s.vy += 900 * dt;
        s.vx *= 0.96;
        s.vy *= 0.96;
        const px = s.x;
        const py = s.y;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const a = 1 - s.life / s.max;
        ctx.strokeStyle = `hsla(${s.hue}, 100%, ${55 + a * 25}%, ${a})`;
        ctx.lineWidth = 1 + a * 1.6;
        ctx.beginPath();
        ctx.moveTo(px - s.vx * dt * 1.5, py - s.vy * dt * 1.5);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      if (!sparks.length) {
        ctx.clearRect(0, 0, innerWidth, innerHeight);
        gsap.ticker.remove(draw);
        running = false;
      }
    };
    const onDown = (e: PointerEvent) => {
      const btn = (e.target as Element | null)?.closest?.(".btn-blood");
      if (!btn) return;
      for (let i = 0; i < 26; i++) {
        const ang = Math.random() * Math.PI * 2;
        const sp = 220 + Math.random() * 520;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 180, life: 0, max: 0.35 + Math.random() * 0.45, hue: 355 + Math.random() * 35 });
      }
      if (!running) {
        running = true;
        gsap.ticker.add(draw);
      }
    };
    window.addEventListener("pointerdown", onDown, { passive: true });

    // ── scroll-reactive marquee bands ──
    let anims: Animation[] = [];
    let base: number[] = [];
    const collect = () => {
      anims = [];
      base = [];
      document.querySelectorAll<HTMLElement>(".band-track").forEach((el) => {
        const a = el.getAnimations?.()[0];
        if (a) {
          anims.push(a);
          base.push(1);
        }
      });
    };
    collect();
    let rate = 1;
    let dir = 1;
    let lastRate = 1;
    const bandTick = () => {
      if (!anims.length) collect();
      const v = scrollVelocity.v;
      if (Math.abs(v) > 0.4) dir = v < 0 ? -1 : 1;
      const target = dir * (1 + Math.min(Math.abs(v) * 0.35, 6));
      rate += (target - rate) * 0.08;
      if (Math.abs(rate - lastRate) < 0.01) return;
      lastRate = rate;
      for (let i = 0; i < anims.length; i++) anims[i].playbackRate = base[i] * rate;
    };
    gsap.ticker.add(bandTick);

    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", size);
      gsap.ticker.remove(draw);
      gsap.ticker.remove(bandTick);
      anims.forEach((a) => (a.playbackRate = 1));
      cv.remove();
    };
  }, []);

  return null;
}
